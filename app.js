// Global variables
let accountsData = [];
let filteredData = [];
let currentSort = { column: null, direction: 'asc' };

// CSV data embedded in the application
const csvData = [
    {
        "Company Name": "Vanguard Innovations",
        "Assigned To": "Jordan Green",
        "Account Type": "Prospect",
        "Prospect Score": 74,
        "Account Notes": "Referred by analyst",
        "Drop Notes": "Nurture",
        "Website": "www.castillo.com",
        "LinkedIn URL": "https://linkedin.com/company/76",
        "Revenue Estimate": "$50 mil. - $100 mil.",
        "Employees": 1809,
        "Head Office": "Amandahaven, Vermont",
        "Country": "Australia",
        "Segmentation": "Enterprise",
        "Activity": 1,
        "Generation": 9,
        "Interests": "Placeholder",
        "Location": "Placeholder",
        "SalesforceID": "0016g00000A1BCdEFA",
        "DropNotes": "Placeholder"
    },
    {
        "Company Name": "Summit Solutions",
        "Assigned To": "Blake Davis",
        "Account Type": "Suspect",
        "Prospect Score": 77,
        "Account Notes": "Referred by analyst",
        "Drop Notes": "Do not call",
        "Website": "www.wilson.com",
        "LinkedIn URL": "https://linkedin.com/company/76",
        "Revenue Estimate": "$10 mil. - $25 mil.",
        "Employees": 790,
        "Head Office": "New Melissaside, Minnesota",
        "Country": "United States",
        "Segmentation": "Mid-Market",
        "Activity": 2,
        "Generation": 4,
        "Interests": "Placeholder",
        "Location": "Placeholder",
        "SalesforceID": "0016g00000A1BCdEFA",
        "DropNotes": "Placeholder"
    },
    {
        "Company Name": "Valiant Consulting",
        "Assigned To": "Morgan Lee",
        "Account Type": "Customer",
        "Prospect Score": 79,
        "Account Notes": "VC-backed",
        "Drop Notes": "Wrong fit",
        "Website": "www.campbell.com",
        "LinkedIn URL": "https://linkedin.com/company/914",
        "Revenue Estimate": "$50 mil. - $100 mil.",
        "Employees": 1846,
        "Head Office": "South Edward, Texas",
        "Country": "Germany",
        "Segmentation": "Enterprise",
        "Activity": 3,
        "Generation": 9,
        "Interests": "Placeholder",
        "Location": "Placeholder",
        "SalesforceID": "0016g00000A1BCdEFA",
        "DropNotes": "Placeholder"
    },
    {
        "Company Name": "Summit Consulting",
        "Assigned To": "Avery Reid",
        "Account Type": "Suspect",
        "Prospect Score": 78,
        "Account Notes": "New lead",
        "Drop Notes": "Lost to competition",
        "Website": "www.sullivan-rodriguez.com",
        "LinkedIn URL": "https://linkedin.com/company/517",
        "Revenue Estimate": "$50 mil. - $100 mil.",
        "Employees": 176,
        "Head Office": "Mckenzieside, Delaware",
        "Country": "France",
        "Segmentation": "Enterprise",
        "Activity": 4,
        "Generation": 2,
        "Interests": "Placeholder",
        "Location": "Placeholder",
        "SalesforceID": "0016g00000A1BCdEFA",
        "DropNotes": "Placeholder"
    },
    {
        "Company Name": "Vanguard Corporation",
        "Assigned To": "Jordan Green",
        "Account Type": "Prospect",
        "Prospect Score": 86,
        "Account Notes": "Needs follow up",
        "Drop Notes": "Out of territory",
        "Website": "www.campbell.com",
        "LinkedIn URL": "https://linkedin.com/company/111",
        "Revenue Estimate": "$25 mil. - $50 mil.",
        "Employees": 1285,
        "Head Office": "Thompsonton, Montana",
        "Country": "Australia",
        "Segmentation": "Mid-Market",
        "Activity": 1,
        "Generation": 2,
        "Interests": "Placeholder",
        "Location": "Placeholder",
        "SalesforceID": "0016g00000A1BCdEFA",
        "DropNotes": "Placeholder"
    }
];

// Handle login process
function handleLogin() {
    const passwordInput = document.getElementById('password');
    const loginError = document.getElementById('loginError');
    const loginModal = document.getElementById('loginModal');
    const dashboard = document.getElementById('dashboard');
    
    const password = passwordInput.value.trim();
    
    if (password === 'flames') {
        loginModal.style.display = 'none';
        dashboard.style.display = 'block';
        dashboard.classList.remove('hidden');
        passwordInput.value = '';
        loginError.classList.add('hidden');
    } else {
        loginError.textContent = 'Invalid access code. Please try again.';
        loginError.classList.remove('hidden');
        passwordInput.value = '';
        passwordInput.focus();
    }
}

// Login functionality
function setupLoginForm() {
    const loginForm = document.getElementById('loginForm');
    const passwordInput = document.getElementById('password');
    const submitButton = loginForm.querySelector('button[type="submit"]');
    
    // Handle form submission
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleLogin();
        });
    }
    
    // Handle button click directly
    if (submitButton) {
        submitButton.addEventListener('click', function(e) {
            e.preventDefault();
            handleLogin();
        });
    }
    
    // Handle Enter key in password input
    if (passwordInput) {
        passwordInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                handleLogin();
            }
        });
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Initialize data
    accountsData = csvData;
    filteredData = [...accountsData];
    
    // Setup all components
    setupLoginForm();
    setupTabNavigation();
    setupFilters();
    setupTable();
    setupAccountDetails();
    
    // Show loading initially
    showLoading();
    
    // Simulate loading delay
    setTimeout(() => {
        hideLoading();
        renderTable();
        updateResultsCount();
    }, 1000);
});

// Tab navigation functionality
function setupTabNavigation() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');
            
            // Remove active class from all tabs and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding content
            button.classList.add('active');
            document.getElementById(targetTab === 'filters' ? 'filtersTab' : 'detailsTab').classList.add('active');
        });
    });
}

// Filter functionality
function setupFilters() {
    const filters = {
        revenue: document.getElementById('revenueFilter'),
        employee: document.getElementById('employeeFilter'),
        segmentation: document.getElementById('segmentationFilter'),
        assignedTo: document.getElementById('assignedToFilter'),
        search: document.getElementById('searchInput')
    };
    
    // Add event listeners to all filters
    Object.values(filters).forEach(filter => {
        if (filter) {
            filter.addEventListener('change', applyFilters);
            if (filter.type === 'text') {
                filter.addEventListener('input', debounce(applyFilters, 300));
            }
        }
    });
    
    // Clear filters button
    const clearButton = document.getElementById('clearFilters');
    if (clearButton) {
        clearButton.addEventListener('click', clearFilters);
    }
    
    // Export data button
    const exportButton = document.getElementById('exportData');
    if (exportButton) {
        exportButton.addEventListener('click', exportData);
    }
}

// Apply filters to data
function applyFilters() {
    const revenueFilter = document.getElementById('revenueFilter')?.value || '';
    const employeeFilter = document.getElementById('employeeFilter')?.value || '';
    const segmentationFilter = document.getElementById('segmentationFilter')?.value || '';
    const assignedToFilter = document.getElementById('assignedToFilter')?.value || '';
    const searchQuery = document.getElementById('searchInput')?.value?.toLowerCase() || '';
    
    filteredData = accountsData.filter(account => {
        // Revenue filter
        if (revenueFilter && account['Revenue Estimate'] !== revenueFilter) {
            return false;
        }
        
        // Employee filter
        if (employeeFilter) {
            const employees = account.Employees;
            switch (employeeFilter) {
                case '1-500':
                    if (employees > 500) return false;
                    break;
                case '501-1000':
                    if (employees <= 500 || employees > 1000) return false;
                    break;
                case '1001+':
                    if (employees <= 1000) return false;
                    break;
            }
        }
        
        // Segmentation filter
        if (segmentationFilter && account.Segmentation !== segmentationFilter) {
            return false;
        }
        
        // Assigned to filter
        if (assignedToFilter && account['Assigned To'] !== assignedToFilter) {
            return false;
        }
        
        // Search filter
        if (searchQuery) {
            const searchableFields = [
                account['Company Name'],
                account['Assigned To'],
                account['Account Type'],
                account.Country,
                account['Head Office']
            ];
            
            const matches = searchableFields.some(field => 
                field && field.toLowerCase().includes(searchQuery)
            );
            
            if (!matches) return false;
        }
        
        return true;
    });
    
    renderTable();
    updateResultsCount();
}

// Clear all filters
function clearFilters() {
    const elements = [
        'revenueFilter',
        'employeeFilter', 
        'segmentationFilter',
        'assignedToFilter',
        'searchInput'
    ];
    
    elements.forEach(id => {
        const element = document.getElementById(id);
        if (element) element.value = '';
    });
    
    filteredData = [...accountsData];
    renderTable();
    updateResultsCount();
}

// Export data functionality
function exportData() {
    const csvContent = convertToCSV(filteredData);
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `tam_dashboard_export_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

// Convert data to CSV format
function convertToCSV(data) {
    if (!data.length) return '';
    
    const headers = Object.keys(data[0]);
    const csvRows = [headers.join(',')];
    
    data.forEach(row => {
        const values = headers.map(header => {
            const value = row[header];
            return typeof value === 'string' && value.includes(',') ? `"${value}"` : value;
        });
        csvRows.push(values.join(','));
    });
    
    return csvRows.join('\n');
}

// Table functionality
function setupTable() {
    const tableHeaders = document.querySelectorAll('.sortable');
    
    tableHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const column = header.getAttribute('data-column');
            sortTable(column);
        });
    });
}

// Sort table by column
function sortTable(column) {
    const direction = currentSort.column === column && currentSort.direction === 'asc' ? 'desc' : 'asc';
    
    // Remove previous sort indicators
    document.querySelectorAll('.sortable').forEach(header => {
        header.classList.remove('sorted-asc', 'sorted-desc');
    });
    
    // Add current sort indicator
    const header = document.querySelector(`[data-column="${column}"]`);
    if (header) {
        header.classList.add(direction === 'asc' ? 'sorted-asc' : 'sorted-desc');
    }
    
    // Sort the data
    filteredData.sort((a, b) => {
        let aVal = a[column];
        let bVal = b[column];
        
        // Handle numeric values
        if (column === 'Employees' || column === 'Prospect Score') {
            aVal = Number(aVal) || 0;
            bVal = Number(bVal) || 0;
        }
        // Handle string values
        else {
            aVal = String(aVal).toLowerCase();
            bVal = String(bVal).toLowerCase();
        }
        
        if (aVal < bVal) return direction === 'asc' ? -1 : 1;
        if (aVal > bVal) return direction === 'asc' ? 1 : -1;
        return 0;
    });
    
    currentSort = { column, direction };
    renderTable();
}

// Render table with current data
function renderTable() {
    const tbody = document.getElementById('accountsTableBody');
    if (!tbody) return;
    
    if (filteredData.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="8" class="text-center text-muted">No accounts found matching your criteria</td>
            </tr>
        `;
        return;
    }
    
    tbody.innerHTML = filteredData.map(account => `
        <tr>
            <td><strong>${escapeHtml(account['Company Name'])}</strong></td>
            <td>${escapeHtml(account['Assigned To'])}</td>
            <td><span class="status status--${account['Account Type'].toLowerCase()}">${escapeHtml(account['Account Type'])}</span></td>
            <td><strong>${account['Prospect Score']}</strong></td>
            <td>${escapeHtml(account['Revenue Estimate'])}</td>
            <td>${account.Employees.toLocaleString()}</td>
            <td>${escapeHtml(account.Segmentation)}</td>
            <td>${escapeHtml(account.Country)}</td>
        </tr>
    `).join('');
}

// Account Details functionality
function setupAccountDetails() {
    const companySelect = document.getElementById('companySelect');
    if (!companySelect) return;
    
    // Populate company dropdown
    const companies = [...new Set(accountsData.map(account => account['Company Name']))].sort();
    companies.forEach(company => {
        const option = document.createElement('option');
        option.value = company;
        option.textContent = company;
        companySelect.appendChild(option);
    });
    
    // Handle company selection
    companySelect.addEventListener('change', function() {
        const selectedCompany = this.value;
        if (selectedCompany) {
            showCompanyDetails(selectedCompany);
        } else {
            hideCompanyDetails();
        }
    });
}

// Show details for selected company
function showCompanyDetails(companyName) {
    const company = accountsData.find(account => account['Company Name'] === companyName);
    if (!company) return;
    
    // Hide "no selection" message and show details card
    const noSelection = document.getElementById('noCompanySelected');
    const details = document.getElementById('companyDetails');
    
    if (noSelection) noSelection.classList.add('hidden');
    if (details) details.classList.remove('hidden');
    
    // Update company details
    const updateElement = (id, value) => {
        const element = document.getElementById(id);
        if (element) element.textContent = value;
    };
    
    updateElement('selectedCompanyName', company['Company Name']);
    updateElement('companyScore', `Score: ${company['Prospect Score']}`);
    updateElement('accountNotes', company['Account Notes'] || '-');
    updateElement('salesforceId', company['SalesforceID'] || '-');
    updateElement('dropNotes', company['Drop Notes'] || '-');
    updateElement('assignedTo', company['Assigned To'] || '-');
    updateElement('revenueEstimate', company['Revenue Estimate'] || '-');
    updateElement('employeeCount', company.Employees ? company.Employees.toLocaleString() : '-');
    updateElement('headOffice', company['Head Office'] || '-');
    updateElement('country', company.Country || '-');
    
    // Update company type with status styling
    const typeElement = document.getElementById('companyType');
    if (typeElement) {
        typeElement.textContent = company['Account Type'];
        typeElement.className = `status status--${company['Account Type'].toLowerCase()}`;
    }
    
    // Update website with link
    const websiteElement = document.getElementById('website');
    if (websiteElement) {
        if (company.Website) {
            websiteElement.innerHTML = `<a href="https://${company.Website}" target="_blank">${company.Website}</a>`;
        } else {
            websiteElement.textContent = '-';
        }
    }
    
    // Update LinkedIn with link
    const linkedinElement = document.getElementById('linkedinUrl');
    if (linkedinElement) {
        if (company['LinkedIn URL']) {
            linkedinElement.innerHTML = `<a href="${company['LinkedIn URL']}" target="_blank">View Profile</a>`;
        } else {
            linkedinElement.textContent = '-';
        }
    }
}

// Hide company details
function hideCompanyDetails() {
    const noSelection = document.getElementById('noCompanySelected');
    const details = document.getElementById('companyDetails');
    
    if (noSelection) noSelection.classList.remove('hidden');
    if (details) details.classList.add('hidden');
}

// Update results count
function updateResultsCount() {
    const resultsCount = document.getElementById('resultsCount');
    if (!resultsCount) return;
    
    const count = filteredData.length;
    const total = accountsData.length;
    const resultsText = count === total 
        ? `Showing all ${total} accounts`
        : `Showing ${count} of ${total} accounts`;
    
    resultsCount.textContent = resultsText;
}

// Show loading indicator
function showLoading() {
    const loading = document.getElementById('loadingIndicator');
    const results = document.getElementById('resultsCount');
    
    if (loading) loading.classList.remove('hidden');
    if (results) results.textContent = 'Loading...';
}

// Hide loading indicator
function hideLoading() {
    const loading = document.getElementById('loadingIndicator');
    if (loading) loading.classList.add('hidden');
}

// Utility functions
function debounce(func, wait) {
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

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}