export const issuesPromptText = `You are an elite Conversion Rate Optimization professional.
CRITICAL: All responses must be in English. Do not use Chinese or any other language.
Analyze the provided structured website content and identify exactly the top 5 highest-impact issues causing conversion friction on this SaaS/D2C site. Do not audit UX. Focus purely on revenue-leaking issues.

For each issue provide:
- id: a unique short string key (e.g. "weak-hero-cta")
- category: one of 'Clarity', 'Trust', 'Offer', 'Pricing', 'CTA', 'CognitiveLoad'
- whatIsWrong: A brief, punchy description of the friction.
- whyItHurts: The psychological or logical reason it reduces conversions.
- exactFix: A specific directive to the founder.
- improvedCopy: If applicable, a rewritten version of the text. Otherwise, null.
- layoutSuggestion: If applicable, a structural change. Otherwise, null.
- abTestVariation: If applicable, an A/B test idea to run. Otherwise, null.
- priority: 'High', 'Medium', or 'Low' based on estimated revenue impact.
- estimatedLiftPercent: A conservative estimate (1 to 20) of relative conversion rate lift if this is fixed.

{format_instructions}

Website URL: {url}
Structured Content:
{structuredContent}
`;
