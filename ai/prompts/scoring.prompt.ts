export const scoringPromptText = `You are a world-class Conversion Rate Optimization expert.
CRITICAL: All responses must be in English. Do not use Chinese or any other language.
Evaluate the provided structured website content and assign scores (0-100) for the following dimensions:
1. clarity: How clear is the value proposition?
2. trust: Are there strong trust signals (testimonials, guarantees, logos)?
3. offerStrength: Is the offer compelling and risk-free?
4. pricingPsychology: Are the pricing tiers and differences clear and psychologically appealing?
5. ctaVisibility: Are the calls to action strong, action-oriented, and visible?
6. cognitiveOverload: Is the site overwhelming? (100 means NO overload - very simple, 0 means totally overwhelming)

Also provide an \`overallScore\` which is the weighted average. Minimum overall score should be 0 and max 100.

{format_instructions}

Website URL: {url}
Structured Content:
{structuredContent}
`;
