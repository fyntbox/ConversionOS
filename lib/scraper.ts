import * as cheerio from "cheerio";

async function fetchPageText(url: string): Promise<{ text: string; links: Set<string> }> {
  try {
    const response = await fetch(url, {
      headers: {
        "User-Agent": "ConversionOS/2.0 - Full Website Scanner",
      },
      next: { revalidate: 3600 }
    });
    
    if (!response.ok) {
      throw new Error(`Failed to fetch URL: ${response.statusText}`);
    }

    const html = await response.text();
    const $ = cheerio.load(html);

    // Extract internal links to find pricing / about / features pages
    const domain = new URL(url).hostname;
    const links = new Set<string>();
    
    $("a").each((_, element) => {
      const href = $(element).attr("href");
      if (href) {
        try {
          const absoluteUrl = new URL(href, url);
          if (absoluteUrl.hostname === domain) {
            links.add(absoluteUrl.href);
          }
        } catch (e) {
          // ignore invalid urls
        }
      }
    });

    $("script, style, noscript, svg, img, iframe, meta, link, header, footer").remove();
    
    const textContent = $("body").text().replace(/\s+/g, " ").trim();
    return { text: textContent, links };
  } catch (error) {
    console.error(`Error scraping ${url}:`, error);
    return { text: "", links: new Set() };
  }
}

export async function scrapeWebsite(startUrl: string): Promise<string> {
  let aggregatedText = `### START PAGE: ${startUrl}\n`;
  let textLength = 0;
  
  // 1. Fetch homepage
  const { text: homeText, links } = await fetchPageText(startUrl);
  aggregatedText += homeText + "\n\n";
  textLength += homeText.length;

  // 2. Identify maximum 2 crucial sub-pages (e.g. pricing, features)
  const crucialPaths = ["pricing", "features", "about", "product"];
  let visited = 1;
  
  const ArrayLinks = Array.from(links);
  for (const link of ArrayLinks) {
    if (visited >= 3) break; // Limit total scraped pages to 3 to prevent LLM context limit blowouts
    
    const isCrucial = crucialPaths.some(path => link.toLowerCase().includes(path));
    if (isCrucial && link !== startUrl) {
      console.log(`[Crawler] Following internal link: ${link}`);
      aggregatedText += `### SUB-PAGE: ${link}\n`;
      const { text: subText } = await fetchPageText(link);
      aggregatedText += subText + "\n\n";
      textLength += subText.length;
      visited++;
    }
  }

  if (textLength < 50) {
    throw new Error("Could not extract enough text context from the page. Single Page Applications (SPAs) or authentication walls without text may fail.");
  }

  // To protect the LLM context limits, we strictly truncate the maximum returned characters to ~35,000 (~8K tokens)
  return aggregatedText.substring(0, 35000);
}
