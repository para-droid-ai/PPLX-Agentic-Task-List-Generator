
// Extract task content and format properly
export function extractTaskContent(text: string): string {
    // Remove markdown code block fences and any surrounding task tags
    let cleaned = text.replace(/```(markdown|bash|json|text)?/g, '').replace(/```/g, '').replace(/<\/?TASK>/gi, '').trim();
    
    // Check if the text already has a numbered list format (e.g., "1.", "1)")
    const hasNumberedList = /^\s*\d+[\.\)]\s/m.test(cleaned);

    if (hasNumberedList) {
        return cleaned;
    }

    // If not, convert lines (potentially with bullets) to a numbered list
    const lines = cleaned.split('\n').filter(line => line.trim().length > 0);
    
    // If there is only one line and it does not start with a list-like character, just return it.
    if (lines.length === 1 && !/^\s*[-*]\s/.test(lines[0])) {
        return `1. ${lines[0]}`;
    }

    return lines.map((line, index) => {
        // Remove existing bullet points like '-', '*', etc.
        const lineWithoutBullet = line.replace(/^\s*[-*]\s*/, '').trim();
        return `${index + 1}. ${lineWithoutBullet}`;
    }).join('\n');
}
