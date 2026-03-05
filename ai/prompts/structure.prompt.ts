export const structurePromptText = `You are an expert CRO consultant. 
Analyze the provided website text (which may include sub-pages like pricing and features) and return the core messaging structure in valid JSON format.

{format_instructions}

Website URL: {url}

Raw Content:
{pageText}
`;
