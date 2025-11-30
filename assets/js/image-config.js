// ========================================
// BUILDXPERT - IMAGE-CONFIG.JS
// Individual image configuration for each component
// ========================================
// INSTRUCCIONES: Aquí puedes asignar imágenes individuales a cada componente
// Opciones:
// 1. URL remota: "https://ejemplo.com/imagen.jpg"
// 2. Archivo local: "/images/mi-imagen.jpg" (coloca las imágenes en /public/images/)
// 3. Dejar vacío: "" (usará la imagen por categoría por defecto)

// CPU INTEL
const imagenesCPUIntel = {
    'cpu-i1': '', // Intel Core i3-12100
    'cpu-i2': '', // Intel Core i5-12400F
    'cpu-i3': '', // Intel Core i5-13400F
    'cpu-i4': '', // Intel Core i5-13600K
    'cpu-i5': '', // Intel Core i7-13700K
    'cpu-i6': '', // Intel Core i7-14700K
    'cpu-i7': '', // Intel Core i9-13900K
    'cpu-i8': '', // Intel Core i9-14900K
};

// CPU AMD
const imagenesCPUAMD = {
    'cpu-a1': '', // AMD Ryzen 5 5600G
    'cpu-a2': '', // AMD Ryzen 5 5600X
    'cpu-a3': '', // AMD Ryzen 5 7600X
    'cpu-a4': '', // AMD Ryzen 7 5700X
    'cpu-a5': '', // AMD Ryzen 7 7700X
    'cpu-a6': '', // AMD Ryzen 7 7800X3D
    'cpu-a7': '', // AMD Ryzen 9 7900X
    'cpu-a8': '', // AMD Ryzen 9 7950X
};

// GPU
const imagenesGPU = {
    'gpu-1': '', // NVIDIA GTX 1650
    'gpu-2': '', // AMD RX 6600
    'gpu-3': '', // NVIDIA RTX 4060
    'gpu-4': '', // AMD RX 6700 XT
    'gpu-5': '', // NVIDIA RTX 4060 Ti
    'gpu-6': '', // NVIDIA RTX 4070
    'gpu-7': '', // AMD RX 7800 XT
    'gpu-8': '', // NVIDIA RTX 4070 Ti
    'gpu-9': '', // NVIDIA RTX 4080
    'gpu-10': '', // NVIDIA RTX 4090
};

// MOTHERBOARD INTEL
const imagenesMBIntel = {
    'mb-i1': '', // ASUS Prime B660M-A
    'mb-i2': '', // MSI PRO B760M-A
    'mb-i3': '', // Gigabyte B760 AORUS Elite
    'mb-i4': '', // ASUS ROG STRIX Z790-E
    'mb-i5': '', // MSI MEG Z790 ACE
};

// MOTHERBOARD AMD
const imagenesMBAMD = {
    'mb-a1': '', // ASRock B550M Pro4
    'mb-a2': '', // MSI B550 GAMING PLUS
    'mb-a3': '', // Gigabyte B650 AORUS Elite
    'mb-a4': '', // ASUS ROG STRIX X670E-E
    'mb-a5': '', // MSI MEG X670E ACE
};

// RAM
const imagenesRAM = {
    'ram-1': '', // Corsair Vengeance 8GB DDR4 3200MHz
    'ram-2': '', // Kingston Fury 16GB DDR4 3200MHz
    'ram-3': '', // G.Skill Ripjaws 16GB DDR4 3600MHz
    'ram-4': '', // Corsair Vengeance 32GB DDR4 3600MHz
    'ram-5': '', // Kingston Fury 16GB DDR5 5600MHz
    'ram-6': '', // G.Skill Trident Z5 32GB DDR5 6000MHz
    'ram-7': '', // Corsair Dominator 32GB DDR5 6400MHz
    'ram-8': '', // Kingston Fury 64GB DDR5 5600MHz
    'ram-9': '', // G.Skill Trident Z5 64GB DDR5 6400MHz
    'ram-10': '', // Corsair Dominator 128GB DDR5 5600MHz
};

// STORAGE
const imagenesStorage = {
    'ssd-1': '', // Kingston A400 480GB SATA SSD
    'ssd-2': '', // WD Blue 1TB SATA SSD
    'ssd-3': '', // Samsung 970 EVO Plus 500GB NVMe
    'ssd-4': '', // WD Black SN770 1TB NVMe Gen4
    'ssd-5': '', // Samsung 980 PRO 1TB NVMe Gen4
    'ssd-6': '', // Crucial P5 Plus 2TB NVMe Gen4
    'ssd-7': '', // Samsung 990 PRO 2TB NVMe Gen4
    'ssd-8': '', // WD Black SN850X 4TB NVMe Gen4
    'ssd-9': '', // Seagate Barracuda 2TB HDD
    'ssd-10': '', // WD Blue 4TB HDD
};

// PSU
const imagenesPSU = {
    'psu-1': '', // EVGA 450W 80+ Bronze
    'psu-2': '', // Corsair CV550 550W 80+ Bronze
    'psu-3': '', // Thermaltake 650W 80+ Gold
    'psu-4': '', // Corsair RM850x 850W 80+ Gold
    'psu-5': '', // EVGA SuperNOVA 1000W 80+ Platinum
};

// CASES
const imagenesCase = {
    'case-1': '', // Cooler Master Q300L
    'case-2': '', // NZXT H510
    'case-3': '', // Corsair 4000D Airflow
    'case-4': '', // Lian Li O11 Dynamic
    'case-5': '', // Fractal Design Meshify 2
};

// MONITORS
const imagenesMonitor = {
    'mon-1': '', // AOC 24" 1080p 75Hz
    'mon-2': '', // LG 27" 1080p 144Hz
    'mon-3': '', // ASUS TUF 27" 1440p 165Hz
    'mon-4': '', // Dell UltraSharp 32" 4K 60Hz
    'mon-5': '', // Samsung Odyssey 34" 1440p 165Hz
};

// KEYBOARDS
const imagenesKeyboard = {
    'kb-1': '', // Logitech K120
    'kb-2': '', // Redragon K552
    'kb-3': '', // Corsair K70 RGB
    'kb-4': '', // Razer BlackWidow V3
    'kb-5': '', // Logitech G915 TKL
};

// MICE
const imagenesMouse = {
    'mouse-1': '', // Logitech M185
    'mouse-2': '', // Logitech G203
    'mouse-3': '', // Razer DeathAdder V2
    'mouse-4': '', // Logitech G502 HERO
    'mouse-5': '', // Razer Viper Ultimate
};

// Consolidar todas las imágenes en un objeto único
const imagenesPorProducto = {
    ...imagenesCPUIntel,
    ...imagenesCPUAMD,
    ...imagenesGPU,
    ...imagenesMBIntel,
    ...imagenesMBAMD,
    ...imagenesRAM,
    ...imagenesStorage,
    ...imagenesPSU,
    ...imagenesCase,
    ...imagenesMonitor,
    ...imagenesKeyboard,
    ...imagenesMouse
};

// Función para obtener la imagen de un producto
function getProductImageUrl(productId) {
    return imagenesPorProducto[productId] || '';
}
