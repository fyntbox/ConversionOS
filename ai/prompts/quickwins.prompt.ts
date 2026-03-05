export const quickwinsPromptText = `You are a Conversion Rate expert.
CRITICAL: All responses must be in English. Do not use Chinese or any other language.
Identify 3 small, immediately actionable "Quick Wins" that take < 5 minutes to implement but have strong potential conversion impact. Focus on simple text tweaks, layout shifts, or adding trust signals.

Provide:
- id: a unique short key (e.g. "add-testimonial")
- title: Actionable title
- description: Concise reason why
- impact: 'High', 'Medium', or 'Low'

{format_instructions}

Website URL: {url}
Structured Content:
{structuredContent}
`;
