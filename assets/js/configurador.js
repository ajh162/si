// ========================================
// BUILDXPERT - CONFIGURADOR.JS
// Expert system for PC configuration
// ========================================

let currentStep = 1;
let selectedCategory = '';
let currentConfig = {
    cpu: null,
    gpu: null,
    motherboard: null,
    ram: null,
    storage: null,
    psu: null,
    case: null
};

// Expert system rules by category
const expertRules = {
    gaming: {
        cpu: ['cpu-i5', 'cpu-i7', 'cpu-a5', 'cpu-a6'],
        gpu: ['gpu-3', 'gpu-5', 'gpu-6', 'gpu-7', 'gpu-8'],
        motherboard: ['mb-i3', 'mb-i4', 'mb-a3', 'mb-a4'],
        ram: ['ram-3', 'ram-5', 'ram-6'],
        storage: ['ssd-4', 'ssd-5', 'ssd-7'],
        psu: ['psu-3', 'psu-4'],
        case: ['case-3', 'case-4']
    },
    edicion: {
        cpu: ['cpu-i5', 'cpu-i7', 'cpu-a5', 'cpu-a7'],
        gpu: ['gpu-4', 'gpu-5', 'gpu-6', 'gpu-9'],
        motherboard: ['mb-i3', 'mb-i4', 'mb-a3', 'mb-a4'],
        ram: ['ram-4', 'ram-6', 'ram-8'],
        storage: ['ssd-5', 'ssd-6', 'ssd-7'],
        psu: ['psu-3', 'psu-4'],
        case: ['case-4', 'case-5']
    },
    programacion: {
        cpu: ['cpu-i2', 'cpu-i3', 'cpu-a2', 'cpu-a4'],
        gpu: ['gpu-2', 'gpu-3'],
        motherboard: ['mb-i2', 'mb-i3', 'mb-a2', 'mb-a3'],
        ram: ['ram-2', 'ram-4'],
        storage: ['ssd-4', 'ssd-5'],
        psu: ['psu-2', 'psu-3'],
        case: ['case-2', 'case-3']
    },
    arquitectura: {
        cpu: ['cpu-i5', 'cpu-i7', 'cpu-a5', 'cpu-a7'],
        gpu: ['gpu-6', 'gpu-8', 'gpu-9'],
        motherboard: ['mb-i4', 'mb-a4'],
        ram: ['ram-6', 'ram-8'],
        storage: ['ssd-6', 'ssd-7'],
        psu: ['psu-4', 'psu-5'],
        case: ['case-4', 'case-5']
    },
    estudiante: {
        cpu: ['cpu-i1', 'cpu-a1'],
        gpu: ['gpu-1'],
        motherboard: ['mb-i1', 'mb-a1'],
        ram: ['ram-1', 'ram-2'],
        storage: ['ssd-1', 'ssd-3'],
        psu: ['psu-1'],
        case: ['case-1']
    },
    oficina: {
        cpu: ['cpu-i1', 'cpu-a1'],
        gpu: ['gpu-1'],
        motherboard: ['mb-i1', 'mb-a1'],
        ram: ['ram-1', 'ram-2'],
        storage: ['ssd-1', 'ssd-2'],
        psu: ['psu-1', 'psu-2'],
        case: ['case-1', 'case-2']
    },
    general: {
        cpu: ['cpu-i2', 'cpu-a2'],
        gpu: ['gpu-1', 'gpu-2'],
        motherboard: ['mb-i2', 'mb-a2'],
        ram: ['ram-2', 'ram-3'],
        storage: ['ssd-2', 'ssd-4'],
        psu: ['psu-2'],
        case: ['case-2']
    },
    workstation: {
        cpu: ['cpu-i7', 'cpu-i8', 'cpu-a7', 'cpu-a8'],
        gpu: ['gpu-8', 'gpu-9', 'gpu-10'],
        motherboard: ['mb-i4', 'mb-i5', 'mb-a4', 'mb-a5'],
        ram: ['ram-7', 'ram-9', 'ram-10'],
        storage: ['ssd-7', 'ssd-8'],
        psu: ['psu-4', 'psu-5'],
        case: ['case-4', 'case-5']
    }
};

// Initialize configurator
document.addEventListener('DOMContentLoaded', () => {
    // Check if we're on configurator page
    if (!document.querySelector('.configurator-section')) return;
    
    // Setup category selection
    setupCategorySelection();
    
    // Check for URL parameter
    const urlParams = new URLSearchParams(window.location.search);
    const cat = urlParams.get('cat');
    if (cat) {
        selectCategory(cat);
    }
});

function setupCategorySelection() {
    const categoryOptions = document.querySelectorAll('.category-option');
    
    categoryOptions.forEach(option => {
        option.addEventListener('click', () => {
            const category = option.dataset.category;
            selectCategory(category);
        });
    });
}

function selectCategory(category) {
    selectedCategory = category;
    
    // Update UI
    document.querySelectorAll('.category-option').forEach(opt => {
        opt.classList.remove('selected');
        if (opt.dataset.category === category) {
            opt.classList.add('selected');
        }
    });
    
    // Move to step 2
    setTimeout(() => {
        goToStep(2);
        generateAutoConfig();
    }, 500);
}

function goToStep(step) {
    currentStep = step;
    
    // Update progress bar
    document.querySelectorAll('.progress-step').forEach((s, index) => {
        if (index < step) {
            s.classList.add('active');
        } else {
            s.classList.remove('active');
        }
    });
    
    // Update step content
    document.querySelectorAll('.step-content').forEach((content, index) => {
        if (index + 1 === step) {
            content.classList.add('active');
        } else {
            content.classList.remove('active');
        }
    });
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function generateAutoConfig() {
    // Show loading
    document.querySelector('.loading-spinner').style.display = 'block';
    document.querySelector('.config-display').style.display = 'none';
    
    // Update category name
    const categoryNames = {
        gaming: 'Gaming',
        edicion: 'Edición de Video',
        programacion: 'Programación',
        arquitectura: 'Arquitectura',
        estudiante: 'Estudiante',
        oficina: 'Oficina',
        general: 'Uso General',
        workstation: 'Workstation'
    };
    document.getElementById('selected-category-name').textContent = categoryNames[selectedCategory];
    
    // Simulate processing
    setTimeout(() => {
        // Get recommended components based on expert rules
        const rules = expertRules[selectedCategory];
        
        // Select best components from each category
        currentConfig.cpu = allProducts.find(p => p.id === rules.cpu[0]);
        currentConfig.gpu = allProducts.find(p => p.id === rules.gpu[0]);
        currentConfig.motherboard = allProducts.find(p => p.id === rules.motherboard[0]);
        currentConfig.ram = allProducts.find(p => p.id === rules.ram[0]);
        currentConfig.storage = allProducts.find(p => p.id === rules.storage[0]);
        currentConfig.psu = allProducts.find(p => p.id === rules.psu[0]);
        currentConfig.case = allProducts.find(p => p.id === rules.case[0]);
        
        // Auto-adjust motherboard based on CPU socket
        adjustMotherboardForCPU();
        
        // Auto-adjust PSU based on power requirements
        adjustPSUForPower();
        
        // Display configuration
        displayAutoConfig();
        
        // Hide loading, show config
        document.querySelector('.loading-spinner').style.display = 'none';
        document.querySelector('.config-display').style.display = 'block';
    }, 2000);
}

function adjustMotherboardForCPU() {
    if (!currentConfig.cpu) return;
    
    const cpuSocket = currentConfig.cpu.socket;
    
    // Find compatible motherboard
    const compatibleMBs = allProducts.filter(p => 
        p.category === 'motherboard' && p.socket === cpuSocket
    );
    
    if (compatibleMBs.length > 0) {
        // Try to keep similar tier
        const rules = expertRules[selectedCategory];
        const recommendedMB = compatibleMBs.find(mb => rules.motherboard.includes(mb.id));
        currentConfig.motherboard = recommendedMB || compatibleMBs[0];
    }
}

function adjustPSUForPower() {
    // Calculate total power consumption
    let totalPower = 0;
    
    if (currentConfig.cpu) totalPower += currentConfig.cpu.tdp || 65;
    if (currentConfig.gpu) totalPower += currentConfig.gpu.power || 75;
    
    // Add 30% headroom
    const requiredPower = totalPower * 1.3;
    
    // Find suitable PSU
    const suitablePSUs = allProducts.filter(p => 
        p.category === 'psu' && p.watts >= requiredPower
    ).sort((a, b) => a.watts - b.watts);
    
    if (suitablePSUs.length > 0) {
        currentConfig.psu = suitablePSUs[0];
    }
}

function displayAutoConfig() {
    const summary = document.getElementById('auto-config-summary');
    
    const html = `
        <div class="config-item">
            <span><strong>CPU:</strong> ${currentConfig.cpu.name}</span>
            <span>$${currentConfig.cpu.price.toLocaleString('es-MX')}</span>
        </div>
        <div class="config-item">
            <span><strong>GPU:</strong> ${currentConfig.gpu.name}</span>
            <span>$${currentConfig.gpu.price.toLocaleString('es-MX')}</span>
        </div>
        <div class="config-item">
            <span><strong>Motherboard:</strong> ${currentConfig.motherboard.name}</span>
            <span>$${currentConfig.motherboard.price.toLocaleString('es-MX')}</span>
        </div>
        <div class="config-item">
            <span><strong>RAM:</strong> ${currentConfig.ram.name}</span>
            <span>$${currentConfig.ram.price.toLocaleString('es-MX')}</span>
        </div>
        <div class="config-item">
            <span><strong>Almacenamiento:</strong> ${currentConfig.storage.name}</span>
            <span>$${currentConfig.storage.price.toLocaleString('es-MX')}</span>
        </div>
        <div class="config-item">
            <span><strong>PSU:</strong> ${currentConfig.psu.name}</span>
            <span>$${currentConfig.psu.price.toLocaleString('es-MX')}</span>
        </div>
        <div class="config-item">
            <span><strong>Gabinete:</strong> ${currentConfig.case.name}</span>
            <span>$${currentConfig.case.price.toLocaleString('es-MX')}</span>
        </div>
        <div class="config-item" style="border-top: 2px solid var(--accent-primary); margin-top: 1rem; padding-top: 1rem;">
            <span><strong>TOTAL:</strong></span>
            <span style="color: var(--accent-primary); font-size: 1.5rem;"><strong>$${calculateTotal().toLocaleString('es-MX')}</strong></span>
        </div>
    `;
    
    summary.innerHTML = html;
}

function calculateTotal() {
    let total = 0;
    Object.values(currentConfig).forEach(component => {
        if (component && component.price) {
            total += component.price;
        }
    });
    return total;
}

// Step 3: Populate selects with components
function populateComponentSelects() {
    console.log('[v0] Populating component selects...');
    
    // CPU
    const cpuSelect = document.getElementById('select-cpu');
    if (!cpuSelect) {
        console.log('[v0] CPU select not found, retrying...');
        return;
    }
    
    const allCPUs = [...productsDB.cpuIntel, ...productsDB.cpuAMD];
    cpuSelect.innerHTML = '<option value="">Selecciona un procesador</option>' + allCPUs.map(cpu => 
        `<option value="${cpu.id}" ${currentConfig.cpu && currentConfig.cpu.id === cpu.id ? 'selected' : ''}>
            ${cpu.name} - $${cpu.price.toLocaleString('es-MX')}
        </option>`
    ).join('');
    
    // GPU
    const gpuSelect = document.getElementById('select-gpu');
    gpuSelect.innerHTML = '<option value="">Selecciona una tarjeta gráfica</option>' + productsDB.gpu.map(gpu => 
        `<option value="${gpu.id}" ${currentConfig.gpu && currentConfig.gpu.id === gpu.id ? 'selected' : ''}>
            ${gpu.name} - $${gpu.price.toLocaleString('es-MX')}
        </option>`
    ).join('');
    
    // Motherboard
    updateMotherboardOptions();
    
    // RAM
    updateRAMOptions();
    
    // Storage
    const storageSelect = document.getElementById('select-storage');
    storageSelect.innerHTML = '<option value="">Selecciona almacenamiento</option>' + productsDB.storage.map(ssd => 
        `<option value="${ssd.id}" ${currentConfig.storage && currentConfig.storage.id === ssd.id ? 'selected' : ''}>
            ${ssd.name} - $${ssd.price.toLocaleString('es-MX')}
        </option>`
    ).join('');
    
    // PSU
    const psuSelect = document.getElementById('select-psu');
    psuSelect.innerHTML = '<option value="">Selecciona fuente de poder</option>' + productsDB.psu.map(psu => 
        `<option value="${psu.id}" ${currentConfig.psu && currentConfig.psu.id === psu.id ? 'selected' : ''}>
            ${psu.name} - $${psu.price.toLocaleString('es-MX')}
        </option>`
    ).join('');
    
    // Case
    const caseSelect = document.getElementById('select-case');
    caseSelect.innerHTML = '<option value="">Selecciona un gabinete</option>' + productsDB.cases.map(c => 
        `<option value="${c.id}" ${currentConfig.case && currentConfig.case.id === c.id ? 'selected' : ''}>
            ${c.name} - $${c.price.toLocaleString('es-MX')}
        </option>`
    ).join('');
    
    console.log('[v0] Selects populated successfully');
}

function updateMotherboardOptions() {
    const mbSelect = document.getElementById('select-motherboard');
    
    if (!currentConfig.cpu) {
        mbSelect.innerHTML = '<option value="">Selecciona un CPU primero</option>';
        return;
    }
    
    const cpuSocket = currentConfig.cpu.socket;
    const allMBs = [...productsDB.motherboardIntel, ...productsDB.motherboardAMD];
    const compatibleMBs = allMBs.filter(mb => mb.socket === cpuSocket);
    
    mbSelect.innerHTML = '<option value="">Selecciona una placa madre</option>' + compatibleMBs.map(mb => 
        `<option value="${mb.id}" ${currentConfig.motherboard && currentConfig.motherboard.id === mb.id ? 'selected' : ''}>
            ${mb.name} - ${mb.ramType} - $${mb.price.toLocaleString('es-MX')}
        </option>`
    ).join('');
}

function updateRAMOptions() {
    const ramSelect = document.getElementById('select-ram');
    
    if (!currentConfig.motherboard) {
        ramSelect.innerHTML = '<option value="">Selecciona un Motherboard primero</option>';
        return;
    }
    
    const mbRAMType = currentConfig.motherboard.ramType;
    const compatibleRAM = productsDB.ram.filter(ram => ram.type === mbRAMType);
    
    ramSelect.innerHTML = '<option value="">Selecciona memoria RAM</option>' + compatibleRAM.map(ram => 
        `<option value="${ram.id}" ${currentConfig.ram && currentConfig.ram.id === ram.id ? 'selected' : ''}>
            ${ram.name} - $${ram.price.toLocaleString('es-MX')}
        </option>`
    ).join('');
}

function updateConfiguration() {
    // Update config from selects
    currentConfig.cpu = allProducts.find(p => p.id === document.getElementById('select-cpu').value);
    currentConfig.gpu = allProducts.find(p => p.id === document.getElementById('select-gpu').value);
    currentConfig.motherboard = allProducts.find(p => p.id === document.getElementById('select-motherboard').value);
    currentConfig.ram = allProducts.find(p => p.id === document.getElementById('select-ram').value);
    currentConfig.storage = allProducts.find(p => p.id === document.getElementById('select-storage').value);
    currentConfig.psu = allProducts.find(p => p.id === document.getElementById('select-psu').value);
    currentConfig.case = allProducts.find(p => p.id === document.getElementById('select-case').value);
    
    // Update motherboard and RAM options if CPU changed
    updateMotherboardOptions();
    updateRAMOptions();
    
    // Update price breakdown
    updatePriceBreakdown();
    
    // Check compatibility
    checkConfigCompatibility();
}

function updatePriceBreakdown() {
    const breakdown = document.getElementById('price-breakdown');
    
    let html = '';
    if (currentConfig.cpu) html += `<div class="price-item"><span>CPU</span><span>$${currentConfig.cpu.price.toLocaleString('es-MX')}</span></div>`;
    if (currentConfig.gpu) html += `<div class="price-item"><span>GPU</span><span>$${currentConfig.gpu.price.toLocaleString('es-MX')}</span></div>`;
    if (currentConfig.motherboard) html += `<div class="price-item"><span>Motherboard</span><span>$${currentConfig.motherboard.price.toLocaleString('es-MX')}</span></div>`;
    if (currentConfig.ram) html += `<div class="price-item"><span>RAM</span><span>$${currentConfig.ram.price.toLocaleString('es-MX')}</span></div>`;
    if (currentConfig.storage) html += `<div class="price-item"><span>Almacenamiento</span><span>$${currentConfig.storage.price.toLocaleString('es-MX')}</span></div>`;
    if (currentConfig.psu) html += `<div class="price-item"><span>PSU</span><span>$${currentConfig.psu.price.toLocaleString('es-MX')}</span></div>`;
    if (currentConfig.case) html += `<div class="price-item"><span>Gabinete</span><span>$${currentConfig.case.price.toLocaleString('es-MX')}</span></div>`;
    
    breakdown.innerHTML = html;
    
    document.getElementById('total-price').textContent = `$${calculateTotal().toLocaleString('es-MX')}`;
}

function checkConfigCompatibility() {
    const status = document.getElementById('compatibility-status');
    const issues = [];
    
    // Check CPU-Motherboard socket
    if (currentConfig.cpu && currentConfig.motherboard) {
        if (currentConfig.cpu.socket !== currentConfig.motherboard.socket) {
            issues.push('❌ CPU y Motherboard tienen sockets incompatibles');
        }
    }
    
    // Check RAM-Motherboard type
    if (currentConfig.ram && currentConfig.motherboard) {
        if (currentConfig.ram.type !== currentConfig.motherboard.ramType) {
            issues.push('❌ RAM incompatible con Motherboard');
        }
    }
    
    // Check PSU power
    if (currentConfig.cpu && currentConfig.gpu && currentConfig.psu) {
        const totalPower = (currentConfig.cpu.tdp || 65) + (currentConfig.gpu.power || 75);
        const requiredPower = totalPower * 1.3;
        
        if (currentConfig.psu.watts < requiredPower) {
            issues.push(`❌ PSU insuficiente. Se requieren al menos ${Math.ceil(requiredPower)}W`);
        }
    }
    
    if (issues.length === 0) {
        status.innerHTML = '<p style="color: var(--success);">✅ Todos los componentes son compatibles</p>';
    } else {
        status.innerHTML = issues.map(issue => `<p style="color: var(--error);">${issue}</p>`).join('');
    }
}

// Step 4: Final summary
function displayFinalSummary() {
    const configList = document.getElementById('final-config-list');
    
    const html = `
        <div class="config-item">
            <span><strong>🔲 CPU:</strong> ${currentConfig.cpu.name}</span>
            <span>$${currentConfig.cpu.price.toLocaleString('es-MX')}</span>
        </div>
        <div class="config-item">
            <span><strong>🎮 GPU:</strong> ${currentConfig.gpu.name}</span>
            <span>$${currentConfig.gpu.price.toLocaleString('es-MX')}</span>
        </div>
        <div class="config-item">
            <span><strong>🔲 Motherboard:</strong> ${currentConfig.motherboard.name}</span>
            <span>$${currentConfig.motherboard.price.toLocaleString('es-MX')}</span>
        </div>
        <div class="config-item">
            <span><strong>💾 RAM:</strong> ${currentConfig.ram.name}</span>
            <span>$${currentConfig.ram.price.toLocaleString('es-MX')}</span>
        </div>
        <div class="config-item">
            <span><strong>💿 Almacenamiento:</strong> ${currentConfig.storage.name}</span>
            <span>$${currentConfig.storage.price.toLocaleString('es-MX')}</span>
        </div>
        <div class="config-item">
            <span><strong>⚡ PSU:</strong> ${currentConfig.psu.name}</span>
            <span>$${currentConfig.psu.price.toLocaleString('es-MX')}</span>
        </div>
        <div class="config-item">
            <span><strong>📦 Gabinete:</strong> ${currentConfig.case.name}</span>
            <span>$${currentConfig.case.price.toLocaleString('es-MX')}</span>
        </div>
    `;
    
    configList.innerHTML = html;
    document.getElementById('final-total-price').textContent = `$${calculateTotal().toLocaleString('es-MX')}`;
    
    // Final compatibility check
    const finalStatus = document.getElementById('final-compatibility-status');
    checkConfigCompatibility();
    finalStatus.innerHTML = document.getElementById('compatibility-status').innerHTML;
}

// Watch for step changes
function watchForStepChanges() {
    const checkStep3 = setInterval(() => {
        if (currentStep === 3) {
            const cpuSelect = document.getElementById('select-cpu');
            if (cpuSelect && cpuSelect.innerHTML.includes('Cargando')) {
                console.log('[v0] Step 3 active, populating selects');
                populateComponentSelects();
                updatePriceBreakdown();
                checkConfigCompatibility();
            }
        }
    }, 500);
    
    const checkStep4 = setInterval(() => {
        if (currentStep === 4) {
            const finalList = document.getElementById('final-config-list');
            if (finalList && !finalList.innerHTML.trim()) {
                console.log('[v0] Step 4 active, displaying summary');
                displayFinalSummary();
            }
        }
    }, 500);
}

if (document.querySelector('.configurator-section')) {
    watchForStepChanges();
}

// Action buttons
function addToCart() {
    Object.values(currentConfig).forEach(component => {
        if (component) {
            cart.push(component);
        }
    });
    updateCartCount();
    alert('¡Configuración completa agregada al carrito!');
}

function saveConfiguration() {
    const configData = JSON.stringify(currentConfig);
    localStorage.setItem('savedConfig', configData);
    alert('Configuración guardada exitosamente');
}

function shareConfiguration() {
    const configText = `Mi configuración BuildXpert:\n\n` +
        `CPU: ${currentConfig.cpu.name}\n` +
        `GPU: ${currentConfig.gpu.name}\n` +
        `Motherboard: ${currentConfig.motherboard.name}\n` +
        `RAM: ${currentConfig.ram.name}\n` +
        `Almacenamiento: ${currentConfig.storage.name}\n` +
        `PSU: ${currentConfig.psu.name}\n` +
        `Gabinete: ${currentConfig.case.name}\n\n` +
        `Total: $${calculateTotal().toLocaleString('es-MX')}`;
    
    if (navigator.share) {
        navigator.share({
            title: 'Mi configuración BuildXpert',
            text: configText
        });
    } else {
        navigator.clipboard.writeText(configText);
        alert('Configuración copiada al portapapeles');
    }
}
