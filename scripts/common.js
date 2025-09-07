// Common utilities and data storage management
class DataManager {
    constructor() {
        this.storageKey = 'pdfSearchApp';
    }

    // Get data from localStorage
    getData() {
        try {
            const data = localStorage.getItem(this.storageKey);
            return data ? JSON.parse(data) : this.getDefaultData();
        } catch (error) {
            console.error('Error getting data from localStorage:', error);
            return this.getDefaultData();
        }
    }

    // Save data to localStorage
    saveData(data) {
        try {
            localStorage.setItem(this.storageKey, JSON.stringify(data));
            return true;
        } catch (error) {
            console.error('Error saving data to localStorage:', error);
            return false;
        }
    }

    // Get default data structure
    getDefaultData() {
        return {
            pdf1: {
                name: '',
                data: [],
                uploaded: false
            },
            pdf2: {
                name: '',
                data: [],
                uploaded: false
            },
            searchResults: {
                pdf1: [],
                pdf2: []
            },
            lastSearch: {}
        };
    }

    // Save PDF data
    savePDFData(pdfNumber, name, data) {
        const currentData = this.getData();
        currentData[`pdf${pdfNumber}`] = {
            name: name,
            data: data,
            uploaded: true
        };
        return this.saveData(currentData);
    }

    // Get PDF data
    getPDFData(pdfNumber) {
        const data = this.getData();
        return data[`pdf${pdfNumber}`] || { name: '', data: [], uploaded: false };
    }

    // Save search results
    saveSearchResults(results, searchCriteria) {
        const currentData = this.getData();
        currentData.searchResults = results;
        currentData.lastSearch = searchCriteria;
        return this.saveData(currentData);
    }

    // Get search results
    getSearchResults() {
        const data = this.getData();
        return data.searchResults || { pdf1: [], pdf2: [] };
    }

    // Get last search criteria
    getLastSearch() {
        const data = this.getData();
        return data.lastSearch || {};
    }

    // Clear all data
    clearData() {
        try {
            localStorage.removeItem(this.storageKey);
            return true;
        } catch (error) {
            console.error('Error clearing data:', error);
            return false;
        }
    }

    // Check if both PDFs are uploaded
    bothPDFsUploaded() {
        const data = this.getData();
        return data.pdf1.uploaded && data.pdf2.uploaded;
    }

    // Check if any PDF is uploaded
    anyPDFUploaded() {
        const data = this.getData();
        return data.pdf1.uploaded || data.pdf2.uploaded;
    }
}

// Search functionality
class SearchEngine {
    constructor(dataManager) {
        this.dataManager = dataManager;
    }

    // Perform search across PDFs
    search(searchCriteria) {
        const data = this.dataManager.getData();

        // Search in PDF 1
        const pdf1Results = this.searchInData(data.pdf1.data, searchCriteria);

        // Search in PDF 2
        const pdf2Results = this.searchInData(data.pdf2.data, searchCriteria);

        const results = {
            pdf1: pdf1Results,
            pdf2: pdf2Results
        };

        // Save search results
        this.dataManager.saveSearchResults(results, searchCriteria);

        return results;
    }

    // Search in specific data array
    searchInData(dataArray, searchCriteria) {
        if (!dataArray || !Array.isArray(dataArray)) {
            return [];
        }

        return dataArray.filter(item => {
            return (
                (searchCriteria.itemCode && item.itemCode.toLowerCase().includes(searchCriteria.itemCode.toLowerCase())) ||
                (searchCriteria.description && item.description.toLowerCase().includes(searchCriteria.description.toLowerCase())) ||
                (searchCriteria.unit && item.unit.toLowerCase().includes(searchCriteria.unit.toLowerCase())) ||
                (searchCriteria.buyingPrice && item.buyingPrice.toString().includes(searchCriteria.buyingPrice)) ||
                (searchCriteria.stock && item.stock.toString().includes(searchCriteria.stock)) ||
                (searchCriteria.value && item.value.toString().includes(searchCriteria.value))
            );
        });
    }
}

// Navigation utilities
class Navigation {
    // Navigate to a page
    static goTo(page) {
        window.location.href = page;
    }

    // Set active navigation link
    static setActiveNav(currentPage) {
        const navLinks = document.querySelectorAll('.nav-links a');
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === currentPage) {
                link.classList.add('active');
            }
        });
    }

    // Check if user can access a page
    static canAccess(page, dataManager) {
        switch (page) {
            case 'search.html':
                return dataManager.anyPDFUploaded();
            case 'results.html':
                const results = dataManager.getSearchResults();
                return results.pdf1.length > 0 || results.pdf2.length > 0;
            default:
                return true;
        }
    }
}

// Utility functions
class Utils {
    // Format file size
    static formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    // Format currency
    static formatCurrency(amount) {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(amount);
    }

    // Debounce function
    static debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // Show loading spinner
    static showLoading(element) {
        const spinner = document.createElement('div');
        spinner.className = 'spinner';
        spinner.id = 'loading-spinner';
        element.appendChild(spinner);
    }

    // Hide loading spinner
    static hideLoading() {
        const spinner = document.getElementById('loading-spinner');
        if (spinner) {
            spinner.remove();
        }
    }

    // Show notification
    static showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `status-${type}`;
        notification.textContent = message;
        notification.style.position = 'fixed';
        notification.style.top = '20px';
        notification.style.right = '20px';
        notification.style.zIndex = '1000';
        notification.style.maxWidth = '300px';

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.remove();
        }, 5000);
    }
}

// Initialize global instances
window.dataManager = new DataManager();
window.searchEngine = new SearchEngine(window.dataManager);
window.Navigation = Navigation;
window.Utils = Utils;

// DOM ready function
function domReady(fn) {
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', fn);
    } else {
        fn();
    }
}

window.domReady = domReady;
