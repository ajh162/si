// ========================================
// BUILDXPERT - COMPATIBILIDAD.JS
// Compatibility verification system
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    if (!document.querySelector('.compatibility-section')) return;
    
    populateCompatibilitySelects();
});

function populateCompatibilitySelects() {
    // CPU
    const cpuSelect = document.getElementById('compat-cpu');
    const allCPUs = [...productsDB.cpuIntel, ...productsDB.cpuAMD];
    cpuSelect.innerHTML = '<option value="">-- Selecciona un CPU --</option>' +
        allCPUs.map(cpu => 
            `<option value="${cpu.id}">${cpu.name} (${cpu.socket})</option>`
        ).join('');
    
    // Motherboard
    const mbSelect = document.getElementById('compat-motherboard');
    const allMBs = [...productsDB.motherboardIntel, ...productsDB.motherboardAMD];
    mbSelect.innerHTML = '<option value="">-- Selecciona un Motherboard --</option>' +
        allMBs.map(mb => 
            `<option value="${mb.id}">${mb.name} (${mb.socket}, ${mb.ramType})</option>`
        ).join('');
    
    // RAM
    const ramSelect = document.getElementById('compat-ram');
    ramSelect.innerHTML = '<option value="">-- Selecciona RAM --</option>' +
        productsDB.ram.map(ram => 
            `<option value="${ram.id}">${ram.name} (${ram.type})</option>`
        ).join('');
    
    // GPU
    const gpuSelect = document.getElementById('compat-gpu');
    gpuSelect.innerHTML = '<option value="">-- Selecciona una GPU --</option>' +
        productsDB.gpu.map(gpu => 
            `<option value="${gpu.id}">${gpu.name} (${gpu.power}W)</option>`
        ).join('');
    
    // PSU
    const psuSelect = document.getElementById('compat-psu');
    psuSelect.innerHTML = '<option value="">-- Selecciona una PSU --</option>' +
        productsDB.psu.map(psu => 
            `<option value="${psu.id}">${psu.name} (${psu.watts}W)</option>`
        ).join('');
}

function checkCompatibility() {
    const cpuId = document.getElementById('compat-cpu').value;
    const mbId = document.getElementById('compat-motherboard').value;
    const ramId = document.getElementById('compat-ram').value;
    const gpuId = document.getElementById('compat-gpu').value;
    const psuId = document.getElementById('compat-psu').value;
    
    if (!cpuId && !mbId && !ramId && !gpuId && !psuId) {
        return;
    }
    
    const cpu = allProducts.find(p => p.id === cpuId);
    const mb = allProducts.find(p => p.id === mbId);
    const ram = allProducts.find(p => p.id === ramId);
    const gpu = allProducts.find(p => p.id === gpuId);
    const psu = allProducts.find(p => p.id === psuId);
    
    const results = [];
    
    // Check CPU-Motherboard compatibility
    if (cpu && mb) {
        if (cpu.socket === mb.socket) {
            results.push({
                compatible: true,
                title: '✅ CPU y Motherboard Compatibles',
                message: `El socket ${cpu.socket} coincide perfectamente.`
            });
        } else {
            results.push({
                compatible: false,
                title: '❌ CPU y Motherboard Incompatibles',
                message: `El CPU usa socket ${cpu.socket} pero el motherboard usa ${mb.socket}.`
            });
        }
    }
    
    // Check RAM-Motherboard compatibility
    if (ram && mb) {
        if (ram.type === mb.ramType) {
            results.push({
                compatible: true,
                title: '✅ RAM y Motherboard Compatibles',
                message: `Ambos usan ${ram.type}.`
            });
        } else {
            results.push({
                compatible: false,
                title: '❌ RAM y Motherboard Incompatibles',
                message: `La RAM es ${ram.type} pero el motherboard requiere ${mb.ramType}.`
            });
        }
    }
    
    // Check PSU power
    if (cpu && gpu && psu) {
        const totalPower = (cpu.tdp || 65) + (gpu.power || 75);
        const recommendedPower = totalPower * 1.3;
        
        if (psu.watts >= recommendedPower) {
            results.push({
                compatible: true,
                title: '✅ PSU Suficiente',
                message: `La PSU de ${psu.watts}W es adecuada para un consumo estimado de ${Math.ceil(totalPower)}W (recomendado: ${Math.ceil(recommendedPower)}W).`
            });
        } else {
            results.push({
                compatible: false,
                title: '❌ PSU Insuficiente',
                message: `La PSU de ${psu.watts}W es insuficiente. Se recomienda al menos ${Math.ceil(recommendedPower)}W para un consumo de ${Math.ceil(totalPower)}W.`
            });
        }
    }
    
    // GPU compatibility (always compatible)
    if (gpu) {
        results.push({
            compatible: true,
            title: '✅ GPU Compatible',
            message: `Las GPUs modernas son compatibles con cualquier motherboard con slot PCIe.`
        });
    }
    
    // Display results
    displayCompatibilityResults(results);
}

function displayCompatibilityResults(results) {
    const container = document.getElementById('compatibility-results');
    
    if (results.length === 0) {
        container.innerHTML = '<div class="empty-state"><p>🔧 Selecciona componentes para verificar su compatibilidad</p></div>';
        return;
    }
    
    const html = results.map(result => `
        <div class="compatibility-result ${result.compatible ? 'compatible' : 'incompatible'}">
            <h4>${result.title}</h4>
            <p>${result.message}</p>
        </div>
    `).join('');
    
    container.innerHTML = html;
}
