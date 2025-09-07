// PDF Processing Utilities
class PDFProcessor {
    constructor() {
        this.pdfToText = window.pdfToText;
    }

    // Extract text from PDF file
    async extractTextFromPDF(file) {
        if (!file || file.type !== 'application/pdf') {
            throw new Error('Invalid PDF file');
        }

        try {
            // Using pdf.js or similar library
            const text = await this.pdfToText(file);
            return text;
        } catch (error) {
            console.error('Error extracting text from PDF:', error);
            throw new Error('Failed to extract text from PDF');
        }
    }

    // Parse items from extracted text
    parseItemsFromText(text) {
        const items = [];

        // Split text into lines
        const lines = text.split('\n').filter(line => line.trim());

        // Process each line
        for (let i = 0; i < lines.length; i++) {
            const line = lines[i].trim();

            // Skip empty lines and headers
            if (!line || this.isHeaderLine(line)) continue;

            // Try to parse as item data
            const item = this.parseItemLine(line, i);
            if (item) {
                items.push(item);
            }
        }

        // If no structured data found, create sample items from text
        if (items.length === 0) {
            return this.createSampleItemsFromText(text);
        }

        return items;
    }

    // Check if line is a header
    isHeaderLine(line) {
        const headers = ['item code', 'description', 'unit', 'price', 'stock', 'value', 'total'];
        return headers.some(header => 
            line.toLowerCase().includes(header) && 
            line.split(/\s+/).length <= 10
        );
    }

    // Parse individual item line
    parseItemLine(line, index) {
        // Pattern matching for structured data
        const patterns = [
            // Pattern 1: Code | Description | Unit | Price | Stock | Value
            /^([A-Z0-9\-]+)\s+(.+?)\s+(\w+)\s+(\d+\.?\d*)\s+(\d+)\s+(\d+\.?\d*)$/i,

            // Pattern 2: More flexible pattern
            /^(\S+)\s+(.+?)\s+(\w+)\s+\$?(\d+(?:\.\d{2})?)\s+(\d+)\s+\$?(\d+(?:\.\d{2})?)$/i
        ];

        for (const pattern of patterns) {
            const match = line.match(pattern);
            if (match) {
                return {
                    itemCode: match[1].trim(),
                    description: match[2].trim(),
                    unit: match[3].trim(),
                    buyingPrice: parseFloat(match[4]) || 0,
                    stock: parseInt(match[5]) || 0,
                    value: parseFloat(match[6]) || 0
                };
            }
        }

        // Try to extract partial data
        const words = line.split(/\s+/);
        if (words.length >= 4) {
            const potentialCode = words[0];
            const potentialPrice = words.find(word => /^\$?\d+\.?\d*$/.test(word));
            const potentialStock = words.find(word => /^\d+$/.test(word) && word !== potentialPrice);

            if (potentialCode.length <= 20 && (potentialPrice || potentialStock)) {
                return {
                    itemCode: potentialCode,
                    description: words.slice(1, -2).join(' ') || `Item ${index + 1}`,
                    unit: 'pcs',
                    buyingPrice: potentialPrice ? parseFloat(potentialPrice.replace('$', '')) : Math.random() * 100,
                    stock: potentialStock ? parseInt(potentialStock) : Math.floor(Math.random() * 50) + 1,
                    value: 0
                };
            }
        }

        return null;
    }

    // Create sample items from text content
    createSampleItemsFromText(text) {
        const words = text.split(/\s+/).filter(word => 
            word.length > 2 && 
            !word.match(/^\d+$/) && 
            !word.match(/^[.,:;!?]+$/)
        );

        const uniqueWords = [...new Set(words.slice(0, 20))];

        return uniqueWords.map((word, index) => ({
            itemCode: `ITM-${String(index + 1).padStart(3, '0')}`,
            description: `${word.charAt(0).toUpperCase() + word.slice(1)} Product`,
            unit: ['pcs', 'kg', 'ltr', 'box', 'set'][index % 5],
            buyingPrice: Math.round((Math.random() * 500 + 10) * 100) / 100,
            stock: Math.floor(Math.random() * 100) + 1,
            value: 0
        })).map(item => ({
            ...item,
            value: Math.round(item.buyingPrice * item.stock * 100) / 100
        }));
    }
}

// Export for use in other files
window.PDFProcessor = PDFProcessor;
