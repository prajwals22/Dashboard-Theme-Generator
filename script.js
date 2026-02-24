// Global variables
let uploadedLogo = null;
let currentTheme = null;
let currentDashboardType = '';
let currentPageSize = '';
let currentTextTheme = 'black';
let chartInstances = [];
let selectedVisualElement = null;

// Enhanced color palettes
const colorPalettes = [
    {
        name: 'Ocean Breeze',
        colors: ['#0ea5e9', '#06b6d4', '#8b5cf6', '#6366f1', '#3b82f6', '#14b8a6', '#10b981', '#f59e0b']
    },
    {
        name: 'Sunset Glow',
        colors: ['#f43f5e', '#ec4899', '#a855f7', '#8b5cf6', '#6366f1', '#3b82f6', '#06b6d4', '#14b8a6']
    },
    {
        name: 'Forest Green',
        colors: ['#10b981', '#059669', '#14b8a6', '#0d9488', '#06b6d4', '#0891b2', '#6366f1', '#8b5cf6']
    },
    {
        name: 'Royal Purple',
        colors: ['#8b5cf6', '#a855f7', '#c026d3', '#d946ef', '#ec4899', '#f43f5e', '#f97316', '#f59e0b']
    },
    {
        name: 'Modern Blue',
        colors: ['#3b82f6', '#2563eb', '#1d4ed8', '#6366f1', '#4f46e5', '#0ea5e9', '#06b6d4', '#14b8a6']
    },
    {
        name: 'Vibrant Mix',
        colors: ['#ef4444', '#f59e0b', '#10b981', '#06b6d4', '#3b82f6', '#8b5cf6', '#ec4899', '#f43f5e']
    }
];

// Page size configurations
const pageSizeConfigs = {
    '16:9': { width: 1920, height: 1080 },
    '4:3': { width: 1600, height: 1200 },
    'Standard': { width: 1280, height: 720 },
    'letter': { width: 1280, height: 1656 },
    'custom': { width: 1366, height: 768 }
};

// Dashboard configurations
const dashboardConfigs = {
    sales: {
        title: 'Sales Dashboard',
        layouts: [
            [
                { type: 'kpi', span: 2 },
                { type: 'kpi', span: 2 },
                { type: 'kpi', span: 2 },
                { type: 'kpi', span: 2 },
                { type: 'kpi', span: 2 },
                { type: 'kpi', span: 2 }
            ],
            [
                { type: 'bar', span: 4 },
                { type: 'line', span: 4 },
                { type: 'pie', span: 4 }
            ],
            [
                { type: 'table', span: 6 },
                { type: 'doughnut', span: 6 }
            ]
        ],
        data: {
            kpis: [
                { label: 'Total Revenue', value: '$2.4M', change: '+12.5%', positive: true },
                { label: 'Orders', value: '1,847', change: '+8.2%', positive: true },
                { label: 'Avg Order Value', value: '$1,299', change: '-2.4%', positive: false },
                { label: 'Conversion Rate', value: '3.8%', change: '+0.9%', positive: true },
                { label: 'New Customers', value: '342', change: '+15.3%', positive: true },
                { label: 'Repeat Rate', value: '67%', change: '+3.2%', positive: true }
            ]
        }
    },
    purchase: {
        title: 'Purchase Dashboard',
        layouts: [
            [
                { type: 'kpi', span: 2 },
                { type: 'kpi', span: 2 },
                { type: 'kpi', span: 2 },
                { type: 'kpi', span: 2 },
                { type: 'kpi', span: 2 },
                { type: 'kpi', span: 2 }
            ],
            [
                { type: 'bar', span: 4 },
                { type: 'doughnut', span: 4 },
                { type: 'line', span: 4 }
            ],
            [
                { type: 'table', span: 6 },
                { type: 'pie', span: 6 }
            ]
        ],
        data: {
            kpis: [
                { label: 'Total Purchases', value: '$1.8M', change: '+5.3%', positive: true },
                { label: 'Suppliers', value: '234', change: '+12', positive: true },
                { label: 'Avg Purchase', value: '$7,692', change: '-1.2%', positive: false },
                { label: 'On-Time Delivery', value: '94.2%', change: '+2.1%', positive: true },
                { label: 'Orders Placed', value: '1,245', change: '+8.7%', positive: true },
                { label: 'Cost Savings', value: '$125K', change: '+22%', positive: true }
            ]
        }
    },
    finance: {
        title: 'Finance Dashboard',
        layouts: [
            [
                { type: 'kpi', span: 2 },
                { type: 'kpi', span: 2 },
                { type: 'kpi', span: 2 },
                { type: 'kpi', span: 2 },
                { type: 'kpi', span: 2 },
                { type: 'kpi', span: 2 }
            ],
            [
                { type: 'line', span: 4 },
                { type: 'bar', span: 4 },
                { type: 'doughnut', span: 4 }
            ],
            [
                { type: 'table', span: 6 },
                { type: 'pie', span: 6 }
            ]
        ],
        data: {
            kpis: [
                { label: 'Net Profit', value: '$847K', change: '+18.3%', positive: true },
                { label: 'Operating Expenses', value: '$1.2M', change: '+3.1%', positive: false },
                { label: 'Profit Margin', value: '35.2%', change: '+2.8%', positive: true },
                { label: 'Cash Flow', value: '$2.1M', change: '+9.7%', positive: true },
                { label: 'ROI', value: '24.5%', change: '+4.2%', positive: true },
                { label: 'EBITDA', value: '$1.3M', change: '+11.8%', positive: true }
            ]
        }
    },
    inventory: {
        title: 'Inventory Dashboard',
        layouts: [
            [
                { type: 'kpi', span: 2 },
                { type: 'kpi', span: 2 },
                { type: 'kpi', span: 2 },
                { type: 'kpi', span: 2 },
                { type: 'kpi', span: 2 },
                { type: 'kpi', span: 2 }
            ],
            [
                { type: 'bar', span: 4 },
                { type: 'pie', span: 4 },
                { type: 'line', span: 4 }
            ],
            [
                { type: 'table', span: 6 },
                { type: 'doughnut', span: 6 }
            ]
        ],
        data: {
            kpis: [
                { label: 'Total Items', value: '12,487', change: '+234', positive: true },
                { label: 'Stock Value', value: '$3.2M', change: '+7.8%', positive: true },
                { label: 'Turnover Rate', value: '4.2x', change: '+0.3', positive: true },
                { label: 'Out of Stock', value: '23', change: '-12', positive: true },
                { label: 'Dead Stock', value: '156', change: '-34', positive: true },
                { label: 'Fill Rate', value: '96.8%', change: '+1.9%', positive: true }
            ]
        }
    }
};

// Initialize event listeners
document.addEventListener('DOMContentLoaded', function() {
    const logoUpload = document.getElementById('logoUpload');
    const uploadArea = document.getElementById('uploadArea');
    const generateBtn = document.getElementById('generateBtn');
    const refreshBtn = document.getElementById('refreshBtn');
    const backBtn = document.getElementById('backBtn');
    const pageSizeSelect = document.getElementById('pageSize');
    const customSizeGroup = document.getElementById('customSizeGroup');
    const textThemeSelect = document.getElementById('textTheme');
    
    // Page size change handler
    pageSizeSelect.addEventListener('change', function() {
        if (this.value === 'custom') {
            customSizeGroup.style.display = 'block';
        } else {
            customSizeGroup.style.display = 'none';
        }
    });
    
    // Text theme handler
    textThemeSelect.addEventListener('change', function() {
        currentTextTheme = this.value;
    });
    
    // Logo upload handling
    logoUpload.addEventListener('change', handleLogoUpload);
    
    // Drag and drop
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = '#667eea';
    });
    
    uploadArea.addEventListener('dragleave', () => {
        uploadArea.style.borderColor = '#e0e0e0';
    });
    
    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = '#e0e0e0';
        const file = e.dataTransfer.files[0];
        if (file && file.type.startsWith('image/')) {
            logoUpload.files = e.dataTransfer.files;
            handleLogoUpload({ target: logoUpload });
        }
    });
    
    // Button handlers
    generateBtn.addEventListener('click', generateDashboard);
    refreshBtn.addEventListener('click', refreshTheme);
    backBtn.addEventListener('click', backToConfig);
    
    // Visual selector handlers
    const visualOptions = document.querySelectorAll('.visual-option');
    visualOptions.forEach(option => {
        option.addEventListener('click', () => changeVisual(option.dataset.visual));
    });
    
    // Filter handlers
    const filters = ['dateFilter', 'regionFilter', 'customerFilter', 'categoryFilter'];
    filters.forEach(filterId => {
        const filterElement = document.getElementById(filterId);
        if (filterElement) {
            filterElement.addEventListener('change', applyFilters);
        }
    });
});

// Handle logo upload
function handleLogoUpload(e) {
    const file = e.target.files[0];
    if (file) {
        if (file.size > 5 * 1024 * 1024) {
            alert('File size must be less than 5MB');
            return;
        }
        
        const reader = new FileReader();
        reader.onload = function(event) {
            uploadedLogo = event.target.result;
            const preview = document.getElementById('logoPreview');
            preview.src = uploadedLogo;
            preview.style.display = 'block';
            document.querySelector('.upload-text').style.display = 'none';
            
            extractColorsFromImage(uploadedLogo);
        };
        reader.readAsDataURL(file);
    }
}

// Extract colors from uploaded logo
function extractColorsFromImage(imageSrc) {
    const img = new Image();
    img.crossOrigin = 'Anonymous';
    img.onload = function() {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);
        
        try {
            const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const colors = getColorPalette(imageData);
            window.extractedColors = colors;
        } catch(e) {
            console.error('Error extracting colors:', e);
            window.extractedColors = [];
        }
    };
    img.src = imageSrc;
}

// Get color palette from image data
function getColorPalette(imageData) {
    const data = imageData.data;
    const colorCounts = {};
    
    for (let i = 0; i < data.length; i += 40) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        const a = data[i + 3];
        
        if (a < 125 || (r > 240 && g > 240 && b > 240) || (r < 15 && g < 15 && b < 15)) {
            continue;
        }
        
        const key = `${Math.round(r/10)*10},${Math.round(g/10)*10},${Math.round(b/10)*10}`;
        colorCounts[key] = (colorCounts[key] || 0) + 1;
    }
    
    const sorted = Object.entries(colorCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3)
        .map(([color]) => {
            const [r, g, b] = color.split(',').map(Number);
            return rgbToHex(r, g, b);
        });
    
    return sorted;
}

// Convert RGB to HEX
function rgbToHex(r, g, b) {
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

// Convert HEX to RGB
function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
    } : null;
}

// Generate theme colors
function generateThemeColors(logoColors) {
    const randomPalette = colorPalettes[Math.floor(Math.random() * colorPalettes.length)];
    const combinedColors = [];
    
    if (logoColors && logoColors.length > 0) {
        combinedColors.push(...logoColors.slice(0, 2));
    }
    
    combinedColors.push(...randomPalette.colors);
    
    return [...new Set(combinedColors)].slice(0, 8);
}

// Generate dashboard
function generateDashboard() {
    const dashboardType = document.getElementById('dashboardType').value;
    const pageSize = document.getElementById('pageSize').value;
    currentTextTheme = document.getElementById('textTheme').value;
    
    if (!dashboardType || !pageSize || !uploadedLogo) {
        alert('Please select dashboard type, page size, and upload a logo');
        return;
    }
    
    // Handle custom page size
    if (pageSize === 'custom') {
        const customWidth = document.getElementById('customWidth').value;
        const customHeight = document.getElementById('customHeight').value;
        
        if (!customWidth || !customHeight) {
            alert('Please enter custom width and height');
            return;
        }
        
        pageSizeConfigs['custom'] = {
            width: parseInt(customWidth),
            height: parseInt(customHeight)
        };
    }
    
    currentDashboardType = dashboardType;
    currentPageSize = pageSize;
    
    // Apply page size
    applyPageSize(pageSize);
    
    // Generate theme
    const logoColors = window.extractedColors || [];
    const themeColors = generateThemeColors(logoColors);
    
    currentTheme = {
        primary: themeColors[0],
        secondary: themeColors[1],
        accent: themeColors[2],
        colors: themeColors
    };
    
    // Show dashboard
    document.getElementById('configPanel').style.display = 'none';
    document.getElementById('dashboardContainer').style.display = 'flex';
    
    // Set logo and title
    document.getElementById('dashboardLogo').src = uploadedLogo;
    document.getElementById('dashboardTitle').textContent = dashboardConfigs[dashboardType].title;
    
    // Apply text theme to title
    applyTextTheme();
    
    // Render dashboard
    renderDashboard();
}

// Apply page size
function applyPageSize(sizeKey) {
    const dashboardContainer = document.getElementById('dashboardContainer');
    const size = pageSizeConfigs[sizeKey];
    
    if (size) {
        dashboardContainer.style.width = size.width + 'px';
        dashboardContainer.style.height = size.height + 'px';
        dashboardContainer.style.maxWidth = '100%';
        dashboardContainer.style.margin = '0 auto';
    }
}

// Apply text theme
function applyTextTheme() {
    const title = document.getElementById('dashboardTitle');
    const visualTitles = document.querySelectorAll('.visual-title');
    const kpiLabels = document.querySelectorAll('.kpi-label');
    const tableHeaders = document.querySelectorAll('.data-table th');
    
    let textColor = '#000000';
    
    if (currentTextTheme === 'theme') {
        textColor = currentTheme.primary;
    } else if (currentTextTheme === 'white') {
        textColor = '#ffffff';
    }
    
    title.style.color = textColor;
    
    visualTitles.forEach(el => {
        el.style.color = textColor;
    });
    
    kpiLabels.forEach(el => {
        el.style.color = textColor;
    });
    
    tableHeaders.forEach(el => {
        el.style.color = textColor;
    });
}

// Render dashboard
function renderDashboard() {
    const config = dashboardConfigs[currentDashboardType];
    const container = document.getElementById('dashboardContent');
    container.innerHTML = '';
    
    applyDashboardBackground();
    
    chartInstances.forEach(chart => {
        if (chart && typeof chart.destroy === 'function') {
            chart.destroy();
        }
    });
    chartInstances = [];
    
    const layoutVariations = getLayoutVariations(config.layouts);
    const selectedLayout = layoutVariations[Math.floor(Math.random() * layoutVariations.length)];
    
    let visualIndex = 0;
    selectedLayout.forEach((row) => {
        row.forEach((visual) => {
            const card = createVisualCard(visual.type, visual.span, visualIndex++, config);
            container.appendChild(card);
        });
    });
    
    applyTextTheme();
}

// Apply dashboard background
function applyDashboardBackground() {
    const container = document.getElementById('dashboardContent');
    const primary = hexToRgb(currentTheme.primary);
    const secondary = hexToRgb(currentTheme.secondary);
    
    if (primary && secondary) {
        container.style.background = `
            linear-gradient(135deg, 
                rgba(${primary.r}, ${primary.g}, ${primary.b}, 0.08) 0%, 
                rgba(${secondary.r}, ${secondary.g}, ${secondary.b}, 0.12) 100%)
        `;
    } else {
        container.style.background = 'linear-gradient(135deg, #f0f4ff 0%, #e6f0ff 100%)';
    }
}

// Get layout variations
function getLayoutVariations(baseLayout) {
    return [
        baseLayout,
        [
            [
                { type: 'kpi', span: 2 },
                { type: 'kpi', span: 2 },
                { type: 'kpi', span: 2 },
                { type: 'kpi', span: 2 },
                { type: 'kpi', span: 2 },
                { type: 'kpi', span: 2 }
            ],
            [
                { type: 'line', span: 4 },
                { type: 'pie', span: 4 },
                { type: 'bar', span: 4 }
            ],
            [
                { type: 'doughnut', span: 6 },
                { type: 'table', span: 6 }
            ]
        ],
        [
            [
                { type: 'kpi', span: 2 },
                { type: 'kpi', span: 2 },
                { type: 'kpi', span: 2 },
                { type: 'kpi', span: 2 },
                { type: 'kpi', span: 2 },
                { type: 'kpi', span: 2 }
            ],
            [
                { type: 'doughnut', span: 4 },
                { type: 'line', span: 4 },
                { type: 'bar', span: 4 }
            ],
            [
                { type: 'pie', span: 6 },
                { type: 'table', span: 6 }
            ]
        ]
    ];
}

// Create visual card
function createVisualCard(type, span, index, config) {
    const card = document.createElement('div');
    card.className = `visual-card col-${span}`;
    card.dataset.visualType = type;
    card.dataset.visualIndex = index;
    card.dataset.visualSpan = span;
    
    card.addEventListener('click', () => selectVisual(card));
    
    const title = document.createElement('div');
    title.className = 'visual-title';
    title.textContent = getVisualTitle(type, index);
    card.appendChild(title);
    
    const content = document.createElement('div');
    content.className = 'visual-content';
    
    if (type === 'kpi') {
        content.appendChild(createKPI(config.data.kpis[index % config.data.kpis.length]));
    } else if (type === 'card') {
        content.appendChild(createMultiRowCard());
    } else if (type === 'table' || type === 'matrix') {
        content.appendChild(createTable(type === 'matrix'));
    } else if (type === 'slicer') {
        content.appendChild(createSlicer());
    } else if (type === 'gauge') {
        content.appendChild(createGauge(index));
    } else {
        const canvas = document.createElement('canvas');
        canvas.id = `chart-${index}`;
        content.appendChild(canvas);
        
        setTimeout(() => createChart(canvas.id, type), 10);
    }
    
    card.appendChild(content);
    return card;
}

// Get visual title
function getVisualTitle(type, index) {
    const titles = {
        sales: {
            bar: ['Revenue by Region', 'Sales by Product', 'Monthly Performance'],
            line: ['Sales Trend', 'Growth Over Time', 'Revenue Forecast'],
            pie: ['Sales by Category', 'Market Share', 'Product Distribution'],
            doughnut: ['Revenue Mix', 'Sales Channels', 'Customer Segments'],
            area: ['Sales Area Chart', 'Revenue Distribution', 'Performance Area'],
            'stacked-bar': ['Stacked Sales', 'Combined Revenue', 'Comparative Sales'],
            column: ['Sales Columns', 'Product Comparison', 'Monthly Columns'],
            scatter: ['Sales Scatter', 'Price vs Volume', 'Performance Plot'],
            waterfall: ['Revenue Waterfall', 'Sales Flow', 'Profit Analysis'],
            funnel: ['Sales Funnel', 'Conversion Flow', 'Lead Pipeline'],
            gauge: ['Sales Target', 'Goal Progress', 'Performance Gauge'],
            treemap: ['Category Treemap', 'Product Distribution', 'Sales Hierarchy'],
            ribbon: ['Sales Ribbon', 'Ranking Changes', 'Performance Flow'],
            card: ['Key Metrics', 'Sales Overview', 'Performance Card'],
            table: ['Top Products', 'Sales Details', 'Performance Summary'],
            matrix: ['Sales Matrix', 'Cross Analysis', 'Pivot Table'],
            slicer: ['Product Filter', 'Category Selector', 'Date Slicer']
        }
    };
    
    const defaultTitle = type.charAt(0).toUpperCase() + type.slice(1).replace('-', ' ') + ' Chart';
    const typeTitles = titles[currentDashboardType]?.[type] || [defaultTitle];
    return typeTitles[Math.floor(Math.random() * typeTitles.length)];
}

// Create KPI card
function createKPI(data) {
    const kpi = document.createElement('div');
    kpi.className = 'kpi-card';
    
    const value = document.createElement('div');
    value.className = 'kpi-value';
    value.textContent = data.value;
    value.style.color = currentTheme.primary;
    
    const label = document.createElement('div');
    label.className = 'kpi-label';
    label.textContent = data.label;
    
    const change = document.createElement('div');
    change.className = `kpi-change ${data.positive ? 'positive' : 'negative'}`;
    change.innerHTML = `${data.positive ? '↑' : '↓'} ${data.change}`;
    
    kpi.appendChild(value);
    kpi.appendChild(label);
    kpi.appendChild(change);
    
    return kpi;
}

// Create Multi-row Card
function createMultiRowCard() {
    const container = document.createElement('div');
    container.className = 'multi-row-card';
    
    const metrics = [
        { label: 'Revenue', value: '$2.4M' },
        { label: 'Growth', value: '+12.5%' },
        { label: 'Customers', value: '1,847' },
        { label: 'Avg. Order', value: '$1,299' }
    ];
    
    metrics.forEach(metric => {
        const row = document.createElement('div');
        row.className = 'card-row';
        
        const label = document.createElement('div');
        label.className = 'card-row-label';
        label.textContent = metric.label;
        
        const value = document.createElement('div');
        value.className = 'card-row-value';
        value.textContent = metric.value;
        value.style.color = currentTheme.primary;
        
        row.appendChild(label);
        row.appendChild(value);
        container.appendChild(row);
    });
    
    return container;
}

// Create Gauge
function createGauge(index) {
    const container = document.createElement('div');
    container.className = 'gauge-container';
    
    const canvas = document.createElement('canvas');
    canvas.id = `gauge-${index}`;
    canvas.width = 200;
    canvas.height = 150;
    
    const value = document.createElement('div');
    value.className = 'gauge-value';
    value.style.color = currentTheme.primary;
    
    const targetValue = Math.floor(Math.random() * 40) + 60;
    value.textContent = `${targetValue}%`;
    
    container.appendChild(canvas);
    container.appendChild(value);
    
    setTimeout(() => {
        const ctx = canvas.getContext('2d');
drawGauge(ctx, targetValue, currentTheme.colors);
}, 10);
return container;
}

// Draw Gauge
function drawGauge(ctx, percentage, colors) {
const centerX = 100;
const centerY = 100;
const radius = 70;
const startAngle = 0.75 * Math.PI;
const endAngle = 2.25 * Math.PI;
const valueAngle = startAngle + (endAngle - startAngle) * (percentage / 100);
// Background arc
ctx.beginPath();
ctx.arc(centerX, centerY, radius, startAngle, endAngle);
ctx.lineWidth = 15;
ctx.strokeStyle = '#e0e0e0';
ctx.stroke();

// Value arc
ctx.beginPath();
ctx.arc(centerX, centerY, radius, startAngle, valueAngle);
ctx.lineWidth = 15;
ctx.strokeStyle = colors[0];
ctx.stroke();
}

// Create Slicer
function createSlicer() {
const container = document.createElement('div');
container.className = 'slicer-container';
const items = ['All Products', 'Electronics', 'Clothing', 'Food & Beverage', 'Home & Garden'];

items.forEach((item, idx) => {
    const slicerItem = document.createElement('div');
    slicerItem.className = 'slicer-item';
    if (idx === 0) slicerItem.classList.add('selected');
    slicerItem.textContent = item;
    slicerItem.style.borderLeft = `3px solid ${currentTheme.colors[idx % currentTheme.colors.length]}`;
    
    slicerItem.addEventListener('click', function() {
        container.querySelectorAll('.slicer-item').forEach(el => el.classList.remove('selected'));
        this.classList.add('selected');
    });
    
    container.appendChild(slicerItem);
});

return container;
}

// Create table
function createTable(isMatrix = false) {
const container = document.createElement('div');
container.className = isMatrix ? 'matrix-container' : 'table-container';
const table = document.createElement('table');
table.className = isMatrix ? 'matrix-table' : 'data-table';

const thead = document.createElement('thead');
const headerRow = document.createElement('tr');

const headers = isMatrix 
    ? ['Category', 'Q1', 'Q2', 'Q3', 'Q4', 'Total']
    : ['Product', 'Sales', 'Growth', 'Status'];

headers.forEach(header => {
    const th = document.createElement('th');
    th.textContent = header;
    headerRow.appendChild(th);
});
thead.appendChild(headerRow);
table.appendChild(thead);

const tbody = document.createElement('tbody');

if (isMatrix) {
    const categories = ['Electronics', 'Clothing', 'Food', 'Home'];
    categories.forEach(category => {
        const row = document.createElement('tr');
        const values = [
            category,
            '$' + (Math.random() * 100 + 50).toFixed(0) + 'K',
            '$' + (Math.random() * 100 + 50).toFixed(0) + 'K',
            '$' + (Math.random() * 100 + 50).toFixed(0) + 'K',
            '$' + (Math.random() * 100 + 50).toFixed(0) + 'K',
            '$' + (Math.random() * 400 + 200).toFixed(0) + 'K'
        ];
        
        values.forEach(val => {
            const td = document.createElement('td');
            td.textContent = val;
            row.appendChild(td);
        });
        tbody.appendChild(row);
    });
} else {
    const products = ['Product A', 'Product B', 'Product C', 'Product D', 'Product E'];
    products.forEach(product => {
        const row = document.createElement('tr');
        const sales = '$' + (Math.random() * 100 + 50).toFixed(0) + 'K';
        const growth = (Math.random() * 30 - 10).toFixed(1) + '%';
        const status = Math.random() > 0.3 ? 'Active' : 'Low Stock';
        
        [product, sales, growth, status].forEach(data => {
            const td = document.createElement('td');
            td.textContent = data;
            row.appendChild(td);
        });
        tbody.appendChild(row);
    });
}

table.appendChild(tbody);
container.appendChild(table);

return container;
}

// Create chart
function createChart(canvasId, type) {
const ctx = document.getElementById(canvasId);
if (!ctx) return;
const config = getChartConfig(type);
const chart = new Chart(ctx, config);
chartInstances.push(chart);
}

// Get chart configuration
function getChartConfig(type) {
const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
const data1 = Array.from({ length: 6 }, () => Math.floor(Math.random() * 100) + 20);
const data2 = Array.from({ length: 6 }, () => Math.floor(Math.random() * 100) + 20);
const data3 = Array.from({ length: 6 }, () => Math.floor(Math.random() * 100) + 20);
const colors = currentTheme.colors;

const configs = {
    bar: {
        type: 'bar',
        data: {
            labels,
            datasets: [{
                label: 'Series 1',
                data: data1,
                backgroundColor: colors[0],
            }, {
                label: 'Series 2',
                data: data2,
                backgroundColor: colors[1],
            }]
        },
        options: getChartOptions(false)
    },
    column: {
        type: 'bar',
        data: {
            labels,
            datasets: [{
                label: 'Series 1',
                data: data1,
                backgroundColor: colors[0],
                barPercentage: 0.5
            }, {
                label: 'Series 2',
                data: data2,
                backgroundColor: colors[1],
                barPercentage: 0.5
            }]
        },
        options: getChartOptions(false)
    },
    'stacked-bar': {
        type: 'bar',
        data: {
            labels,
            datasets: [{
                label: 'Series 1',
                data: data1,
                backgroundColor: colors[0],
            }, {
                label: 'Series 2',
                data: data2,
                backgroundColor: colors[1],
            }, {
                label: 'Series 3',
                data: data3,
                backgroundColor: colors[2],
            }]
        },
        options: {
            ...getChartOptions(false),
            scales: {
                ...getChartOptions(false).scales,
                x: { ...getChartOptions(false).scales.x, stacked: true },
                y: { ...getChartOptions(false).scales.y, stacked: true }
            }
        }
    },
    line: {
        type: 'line',
        data: {
            labels,
            datasets: [{
                label: 'Trend',
                data: data1,
                borderColor: colors[0],
                backgroundColor: 'transparent',
                tension: 0.4
            }]
        },
        options: getChartOptions(false)
    },
    area: {
        type: 'line',
        data: {
            labels,
            datasets: [{
                label: 'Area',
                data: data1,
                borderColor: colors[0],
                backgroundColor: colors[0] + '40',
                tension: 0.4,
                fill: true
            }]
        },
        options: getChartOptions(false)
    },
    pie: {
        type: 'pie',
        data: {
            labels: ['Category A', 'Category B', 'Category C', 'Category D'],
            datasets: [{
                data: [30, 25, 25, 20],
                backgroundColor: [colors[0], colors[1], colors[2], colors[3]]
            }]
        },
        options: getChartOptions(true)
    },
    doughnut: {
        type: 'doughnut',
        data: {
            labels: ['Segment 1', 'Segment 2', 'Segment 3', 'Segment 4'],
            datasets: [{
                data: [35, 30, 20, 15],
                backgroundColor: [colors[0], colors[1], colors[2], colors[3]]
            }]
        },
        options: getChartOptions(true)
    },
    scatter: {
        type: 'scatter',
        data: {
            datasets: [{
                label: 'Dataset 1',
                data: Array.from({ length: 20 }, () => ({
                    x: Math.random() * 100,
                    y: Math.random() * 100
                })),
                backgroundColor: colors[0]
            }]
        },
        options: getChartOptions(false)
    },
    waterfall: {
        type: 'bar',
        data: {
            labels: ['Start', 'Increase', 'Decrease', 'Increase', 'End'],
            datasets: [{
                label: 'Amount',
                data: [100, 120, 90, 110, 130],
                backgroundColor: [colors[0], colors[1], colors[2], colors[3], colors[4]]
            }]
        },
        options: getChartOptions(false)
    },
    funnel: {
        type: 'bar',
        data: {
            labels: ['Visitors', 'Leads', 'Prospects', 'Customers'],
            datasets: [{
                label: 'Funnel',
                data: [1000, 750, 400, 200],
                backgroundColor: [colors[0], colors[1], colors[2], colors[3]]
            }]
        },
        options: {
            ...getChartOptions(false),
            indexAxis: 'y'
        }
    },
    treemap: {
        type: 'bar',
        data: {
            labels: ['A', 'B', 'C', 'D', 'E', 'F'],
            datasets: [{
                label: 'Treemap',
                data: [45, 35, 28, 22, 18, 12],
                backgroundColor: colors.slice(0, 6)
            }]
        },
        options: getChartOptions(false)
    },
    ribbon: {
        type: 'line',
        data: {
            labels,
            datasets: [{
                label: 'Rank 1',
                data: data1,
                borderColor: colors[0],
                backgroundColor: colors[0] + '20',
                fill: true,
                tension: 0.4
            }, {
                label: 'Rank 2',
                data: data2,
                borderColor: colors[1],
                backgroundColor: colors[1] + '20',
                fill: true,
                tension: 0.4
            }]
        },
        options: getChartOptions(false)
    }
};

return configs[type] || configs.bar;
}

// Get chart options
function getChartOptions(isPieType) {
if (isPieType) {
return {
responsive: true,
maintainAspectRatio: true,
aspectRatio: 1.5,
plugins: {
legend: {
display: true,
position: 'bottom',
labels: {
boxWidth: 12,
font: { size: 10 },
padding: 8
}
}
}
};
}
return {
    responsive: true,
    maintainAspectRatio: true,
    aspectRatio: 2,
    plugins: {
        legend: {
            display: true,
            position: 'top',
            labels: {
                boxWidth: 12,
                font: { size: 10 },
                padding: 8
            }
        }
    },
    scales: {
        y: {
            beginAtZero: true,
            ticks: { font: { size: 9 } },
            grid: { display: true, color: '#f0f0f0' }
        },
        x: {
            ticks: { font: { size: 9 } },
            grid: { display: false }
        }
    }
};
}
// Select visual
function selectVisual(card) {
if (selectedVisualElement) {
selectedVisualElement.classList.remove('selected');
}
card.classList.add('selected');
selectedVisualElement = card;
}

// Change visual type
function changeVisual(newType) {
if (!selectedVisualElement) {
alert('Please select a visual card first by clicking on it');
return;
}
const index = selectedVisualElement.dataset.visualIndex;
const span = selectedVisualElement.dataset.visualSpan;
const config = dashboardConfigs[currentDashboardType];

const newCard = createVisualCard(newType, span, index, config);

selectedVisualElement.replaceWith(newCard);
selectedVisualElement = newCard;
newCard.classList.add('selected');

applyTextTheme();
}

// Apply filters
function applyFilters() {
// This is a dummy function - in real implementation, this would filter data
console.log('Filters applied:');
console.log('Date:', document.getElementById('dateFilter').value);
console.log('Region:', document.getElementById('regionFilter').value);
console.log('Customer:', document.getElementById('customerFilter').value);
console.log('Category:', document.getElementById('categoryFilter').value);
// Optionally refresh dashboard with filtered data
// renderDashboard();
}

// Refresh theme
function refreshTheme() {
const logoColors = window.extractedColors || [];
const themeColors = generateThemeColors(logoColors);
currentTheme = {
    primary: themeColors[0],
    secondary: themeColors[1],
    accent: themeColors[2],
    colors: themeColors
};

selectedVisualElement = null;
renderDashboard();
}
// Back to config
function backToConfig() {
document.getElementById('dashboardContainer').style.display = 'none';
document.getElementById('configPanel').style.display = 'block';
chartInstances.forEach(chart => {
    if (chart && typeof chart.destroy === 'function') {
        chart.destroy();
    }
});
chartInstances = [];
selectedVisualElement = null;
}