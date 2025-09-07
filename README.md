# PDF Search Engine - Multi-Page Application

A powerful multi-page web application for searching through PDF documents. Upload two PDF files and search items by code, description, unit, price, stock, and value.

## 🏗️ Project Structure

```
pdf-search-multipage/
├── index.html          # Landing page with overview and status
├── upload.html         # PDF file upload page
├── search.html         # Search interface page
├── results.html        # Search results display page
├── styles/
│   └── main.css        # Main stylesheet with all styling
├── scripts/
│   ├── common.js       # Common utilities and data management
│   └── pdf-utils.js    # PDF processing utilities
└── README.md           # This file
```

## ✨ Features

- **Multi-Page Navigation**: Clean navigation between different application sections
- **Dual PDF Support**: Upload and process two PDF files simultaneously
- **Smart Data Parsing**: Automatic extraction of item codes, descriptions, units, prices, stock, and values
- **Multi-Field Search**: Search across all data fields with partial matching
- **Data Persistence**: Your uploaded data and search results persist across page visits
- **Real-Time Results**: Instant search results with detailed comparison
- **Responsive Design**: Works perfectly on desktop and mobile devices
- **Export Functionality**: Export search results to JSON format
- **No Backend Required**: All processing happens in the browser for privacy

## 🚀 Getting Started

### Prerequisites

- Modern web browser (Chrome, Firefox, Safari, Edge)
- No server setup required - runs entirely in the browser

### Installation

1. Download or clone the project files
2. Extract to a folder on your computer
3. Open `index.html` in your web browser
4. Start using the application!

### Alternative: Serve with a Local Server

For the best experience, you can serve the files using a local web server:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (if you have http-server installed)
npx http-server

# Using PHP
php -S localhost:8000
```

Then navigate to `http://localhost:8000` in your browser.

## 📋 Usage Instructions

### 1. Upload PDF Files

1. Click "Upload" in the navigation or go to `upload.html`
2. Upload your first PDF file by clicking the upload area or dragging and dropping
3. Upload your second PDF file (optional)
4. Wait for the files to be processed and parsed

### 2. Search Items

1. Navigate to the Search page (`search.html`)
2. Enter any combination of search criteria:
   - **Item Code**: Product codes or SKUs
   - **Description**: Product names or descriptions
   - **Unit**: Units of measurement (kg, pcs, ltr, etc.)
   - **Buying Price**: Price values
   - **Stock**: Stock quantities
   - **Value**: Total values
3. Click "Search Items" to perform the search

### 3. View Results

1. Navigate to the Results page (`results.html`) or click "View Detailed Results"
2. Review matching items from both PDFs side by side
3. Export results to JSON format if needed

### 4. Navigation Flow

```
index.html → upload.html → search.html → results.html
     ↑                                        ↓
     ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ←
```

## 🔧 Technical Details

### Data Storage

- Uses browser `localStorage` to persist data between page visits
- Data includes uploaded PDF content, parsed items, and search results
- No data is sent to external servers

### PDF Processing

- Uses PDF.js library for text extraction
- Intelligent parsing attempts to identify structured data
- Falls back to sample data generation if structured parsing fails

### Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 📝 Supported PDF Formats

### Best Results

- Text-based PDFs (not scanned images)
- PDFs with tabular data structure
- Files with clear item codes, descriptions, and prices
- Well-formatted inventory lists or catalogs

### Supported Data Fields

The application looks for and extracts:

- **Item Code**: Product identifiers, SKUs, part numbers
- **Description**: Product names and descriptions
- **Unit**: Units of measurement
- **Buying Price**: Individual item prices
- **Stock**: Quantity in stock
- **Value**: Total value (price × quantity)

## 🎨 Customization

### Styling

All styles are contained in `styles/main.css`. You can customize:

- Color schemes and gradients
- Typography and spacing
- Layout and responsive breakpoints
- Component styling

### PDF Parsing

Modify the parsing logic in `scripts/pdf-utils.js`:

- Adjust regex patterns for your specific PDF format
- Customize data field extraction
- Add new data fields or modify existing ones

### Data Management

Extend the data management in `scripts/common.js`:

- Add new storage methods
- Implement data validation
- Add data transformation functions

## 🐛 Troubleshooting

### PDF Upload Issues

- **File not processing**: Ensure the PDF is text-based, not a scanned image
- **No items found**: Check if your PDF has structured tabular data
- **Large file size**: Keep PDF files under 10MB for best performance

### Search Issues

- **No results**: Try using partial terms or single keywords
- **Slow search**: Large datasets may take a moment to process
- **Missing data**: Verify that your PDFs were successfully processed

### Browser Issues

- **Data not persisting**: Check if localStorage is enabled in your browser
- **Icons not showing**: Ensure internet connection for loading Lucide icons
- **Layout issues**: Try refreshing the page or clearing browser cache

## 🔒 Privacy & Security

- All processing happens locally in your browser
- No data is transmitted to external servers
- PDF content is stored only in your browser's localStorage
- Clear your browser data to remove all stored information

## 📊 Performance Tips

- Keep PDF files under 10MB for optimal performance
- Use structured, well-formatted PDFs for better parsing results
- Clear old data periodically to maintain performance
- Close unused browser tabs when processing large files

## 🤝 Contributing

This is a standalone application. To modify or extend:

1. Edit the appropriate HTML, CSS, or JavaScript files
2. Test changes in multiple browsers
3. Ensure responsive design is maintained
4. Update documentation as needed

## 📄 License

This project is open source and available under the MIT License.

## 🆘 Support

For issues or questions:

1. Check the troubleshooting section above
2. Verify your PDF format is supported
3. Test with a different PDF file
4. Clear browser data and try again

---

**Happy Searching!** 🔍📄✨
