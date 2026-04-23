const pdf = require('pdf-parse');

/**
 * Extracts text from a buffer based on file type.
 */
async function extractText(buffer, mimeType) {
    if (mimeType === 'application/pdf') {
        try {
            const data = await pdf(buffer);
            return data.text;
        } catch (e) {
            console.error("PDF Extraction Error:", e.message);
            throw new Error("Impossible de lire le fichier PDF. Vérifiez qu'il n'est pas protégé.");
        }
    } else {
        return buffer.toString('utf-8');
    }
}

/**
 * Chunks text into segments of approximately maxChars.
 * Tries to break at sentence boundaries if possible.
 */
function chunkText(text, maxChars = 500) {
    const chunks = [];
    const normalizedText = text.replace(/\s+/g, ' ').trim();

    let currentPos = 0;
    while (currentPos < normalizedText.length) {
        let endPos = currentPos + maxChars;

        if (endPos < normalizedText.length) {
            // Look for a period or newline to break gracefully
            const lastPeriod = normalizedText.lastIndexOf('. ', endPos);
            const lastNewline = normalizedText.lastIndexOf('\n', endPos);
            const lastSpace = normalizedText.lastIndexOf(' ', endPos);

            const breakPos = lastPeriod > currentPos ? lastPeriod + 1 :
                lastNewline > currentPos ? lastNewline :
                    lastSpace > currentPos ? lastSpace : endPos;

            chunks.push(normalizedText.slice(currentPos, breakPos).trim());
            currentPos = breakPos;
        } else {
            chunks.push(normalizedText.slice(currentPos).trim());
            break;
        }
    }

    return chunks.filter(c => c.length > 0);
}

module.exports = { extractText, chunkText };
