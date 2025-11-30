// ========================================
// BUILDXPERT - MAIN.JS
// Product database and core functionality
// ========================================

// Declare the imagenesPorProducto variable
const imagenesPorProducto = {}

// Image URL generator with specific queries for each component type
function getProductImage(product) {
  // First check if there's a custom image configured for this product
  if (typeof imagenesPorProducto !== "undefined" && imagenesPorProducto[product.id]) {
    return imagenesPorProducto[product.id]
  }

  // Then check if product has its own image property
  if (product.image) {
    return product.image
  }

  // Fallback to category-based images
  const imagesByCategory = {
    // Intel CPUs - actual processor images
    "cpu-intel": "https://images.unsplash.com/photo-1555617981-dac3880eac6e?w=400&q=80",

    // AMD CPUs - red/AMD themed processor
    "cpu-amd": "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400&q=80",

    // Graphics cards - NVIDIA/AMD GPU
    gpu: "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=400&q=80",

    // Motherboards - circuit board close up
    motherboard: "https://images.unsplash.com/photo-1588872657578-32705e3bf49c?w=400&q=80",

    // RAM memory sticks
    ram: "https://images.unsplash.com/photo-1562976540150-e323be2ae537?w=400&q=80",

    // Storage - SSDs and hard drives
    storage: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400&q=80",

    // Power supplies
    psu: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=400&q=80",

    // PC Cases
    case: "https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=400&q=80",

    // Gaming monitors
    monitor: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&q=80",

    // Keyboards and mice (peripherals)
    peripherals: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&q=80",
  }

  // Return the appropriate image URL based on category
  return imagesByCategory[product.category] || "https://images.unsplash.com/photo-1587202372583-49330a15584d?w=400&q=80"
}

// Product Database
const productsDB = {
  // CPU Intel (8 models)
  cpuIntel: [
    {
      id: "cpu-i1",
      name: "Intel Core i3-12100",
      price: 2499,
      category: "cpu-intel",
      socket: "LGA1700",
      tdp: 60,
      recommended: ["estudiante", "oficina"],
      image: "",
    },
    {
      id: "cpu-i2",
      name: "Intel Core i5-12400F",
      price: 3999,
      category: "cpu-intel",
      socket: "LGA1700",
      tdp: 65,
      recommended: ["general", "programacion"],
      image: "",
    },
    {
      id: "cpu-i3",
      name: "Intel Core i5-13400F",
      price: 4999,
      category: "cpu-intel",
      socket: "LGA1700",
      tdp: 65,
      recommended: ["gaming", "programacion"],
      image: "",
    },
    {
      id: "cpu-i4",
      name: "Intel Core i5-13600K",
      price: 6499,
      category: "cpu-intel",
      socket: "LGA1700",
      tdp: 125,
      recommended: ["gaming", "edicion"],
      image: "",
    },
    {
      id: "cpu-i5",
      name: "Intel Core i7-13700K",
      price: 8999,
      category: "cpu-intel",
      socket: "LGA1700",
      tdp: 125,
      recommended: ["gaming", "edicion", "arquitectura"],
      image: "",
    },
    {
      id: "cpu-i6",
      name: "Intel Core i7-14700K",
      price: 10499,
      category: "cpu-intel",
      socket: "LGA1700",
      tdp: 125,
      recommended: ["gaming", "edicion", "workstation"],
      image: "",
    },
    {
      id: "cpu-i7",
      name: "Intel Core i9-13900K",
      price: 13999,
      category: "cpu-intel",
      socket: "LGA1700",
      tdp: 125,
      recommended: ["workstation", "edicion"],
      image: "",
    },
    {
      id: "cpu-i8",
      name: "Intel Core i9-14900K",
      price: 16999,
      category: "cpu-intel",
      socket: "LGA1700",
      tdp: 125,
      recommended: ["workstation"],
      image: "",
    },
  ],

  // CPU AMD (8 models)
  cpuAMD: [
    {
      id: "cpu-a1",
      name: "AMD Ryzen 5 5600G",
      price: 2999,
      category: "cpu-amd",
      socket: "AM4",
      tdp: 65,
      recommended: ["estudiante", "oficina"],
      image: "",
    },
    {
      id: "cpu-a2",
      name: "AMD Ryzen 5 5600X",
      price: 3499,
      category: "cpu-amd",
      socket: "AM4",
      tdp: 65,
      recommended: ["general", "programacion"],
      image: "",
    },
    {
      id: "cpu-a3",
      name: "AMD Ryzen 5 7600X",
      price: 5499,
      category: "cpu-amd",
      socket: "AM5",
      tdp: 105,
      recommended: ["gaming", "programacion"],
      image: "",
    },
    {
      id: "cpu-a4",
      name: "AMD Ryzen 7 5700X",
      price: 4999,
      category: "cpu-amd",
      socket: "AM4",
      tdp: 65,
      recommended: ["gaming", "edicion"],
      image: "",
    },
    {
      id: "cpu-a5",
      name: "AMD Ryzen 7 7700X",
      price: 7999,
      category: "cpu-amd",
      socket: "AM5",
      tdp: 105,
      recommended: ["gaming", "edicion", "arquitectura"],
      image: "",
    },
    {
      id: "cpu-a6",
      name: "AMD Ryzen 7 7800X3D",
      price: 10999,
      category: "cpu-amd",
      socket: "AM5",
      tdp: 120,
      recommended: ["gaming"],
      image: "",
    },
    {
      id: "cpu-a7",
      name: "AMD Ryzen 9 7900X",
      price: 11999,
      category: "cpu-amd",
      socket: "AM5",
      tdp: 170,
      recommended: ["workstation", "edicion"],
      image: "",
    },
    {
      id: "cpu-a8",
      name: "AMD Ryzen 9 7950X",
      price: 15999,
      category: "cpu-amd",
      socket: "AM5",
      tdp: 170,
      recommended: ["workstation"],
      image: "",
    },
  ],

  // GPU (10 models)
  gpu: [
    {
      id: "gpu-1",
      name: "NVIDIA GTX 1650",
      price: 3499,
      category: "gpu",
      power: 75,
      recommended: ["estudiante", "general"],
      image: "",
    },
    {
      id: "gpu-2",
      name: "AMD RX 6600",
      price: 4999,
      category: "gpu",
      power: 132,
      recommended: ["gaming", "programacion"],
      image: "",
    },
    {
      id: "gpu-3",
      name: "NVIDIA RTX 4060",
      price: 7999,
      category: "gpu",
      power: 115,
      recommended: ["gaming"],
      image: "",
    },
    {
      id: "gpu-4",
      name: "AMD RX 6700 XT",
      price: 8999,
      category: "gpu",
      power: 230,
      recommended: ["gaming", "edicion"],
      image: "",
    },
    {
      id: "gpu-5",
      name: "NVIDIA RTX 4060 Ti",
      price: 10499,
      category: "gpu",
      power: 160,
      recommended: ["gaming", "edicion"],
      image: "",
    },
    {
      id: "gpu-6",
      name: "NVIDIA RTX 4070",
      price: 14999,
      category: "gpu",
      power: 200,
      recommended: ["gaming", "edicion", "arquitectura"],
      image: "",
    },
    {
      id: "gpu-7",
      name: "AMD RX 7800 XT",
      price: 12999,
      category: "gpu",
      power: 263,
      recommended: ["gaming", "edicion"],
      image: "",
    },
    {
      id: "gpu-8",
      name: "NVIDIA RTX 4070 Ti",
      price: 19999,
      category: "gpu",
      power: 285,
      recommended: ["gaming", "arquitectura", "workstation"],
      image: "",
    },
    {
      id: "gpu-9",
      name: "NVIDIA RTX 4080",
      price: 29999,
      category: "gpu",
      power: 320,
      recommended: ["workstation", "edicion"],
      image: "",
    },
    {
      id: "gpu-10",
      name: "NVIDIA RTX 4090",
      price: 44999,
      category: "gpu",
      power: 450,
      recommended: ["workstation"],
      image: "",
    },
  ],

  // Motherboards LGA1700 (5 models)
  motherboardIntel: [
    {
      id: "mb-i1",
      name: "ASUS Prime B660M-A",
      price: 2499,
      category: "motherboard",
      socket: "LGA1700",
      ramType: "DDR4",
      recommended: ["estudiante", "oficina"],
      image: "",
    },
    {
      id: "mb-i2",
      name: "MSI PRO B760M-A",
      price: 2999,
      category: "motherboard",
      socket: "LGA1700",
      ramType: "DDR4",
      recommended: ["general", "programacion"],
      image: "",
    },
    {
      id: "mb-i3",
      name: "Gigabyte B760 AORUS Elite",
      price: 3999,
      category: "motherboard",
      socket: "LGA1700",
      ramType: "DDR5",
      recommended: ["gaming"],
      image: "",
    },
    {
      id: "mb-i4",
      name: "ASUS ROG STRIX Z790-E",
      price: 7999,
      category: "motherboard",
      socket: "LGA1700",
      ramType: "DDR5",
      recommended: ["gaming", "edicion", "workstation"],
      image: "",
    },
    {
      id: "mb-i5",
      name: "MSI MEG Z790 ACE",
      price: 9999,
      category: "motherboard",
      socket: "LGA1700",
      ramType: "DDR5",
      recommended: ["workstation"],
      image: "",
    },
  ],

  // Motherboards AM4/AM5 (5 models)
  motherboardAMD: [
    {
      id: "mb-a1",
      name: "ASRock B550M Pro4",
      price: 2199,
      category: "motherboard",
      socket: "AM4",
      ramType: "DDR4",
      recommended: ["estudiante", "oficina"],
      image: "",
    },
    {
      id: "mb-a2",
      name: "MSI B550 GAMING PLUS",
      price: 2799,
      category: "motherboard",
      socket: "AM4",
      ramType: "DDR4",
      recommended: ["general", "programacion"],
      image: "",
    },
    {
      id: "mb-a3",
      name: "Gigabyte B650 AORUS Elite",
      price: 4499,
      category: "motherboard",
      socket: "AM5",
      ramType: "DDR5",
      recommended: ["gaming"],
      image: "",
    },
    {
      id: "mb-a4",
      name: "ASUS ROG STRIX X670E-E",
      price: 8999,
      category: "motherboard",
      socket: "AM5",
      ramType: "DDR5",
      recommended: ["gaming", "edicion", "workstation"],
      image: "",
    },
    {
      id: "mb-a5",
      name: "MSI MEG X670E ACE",
      price: 10999,
      category: "motherboard",
      socket: "AM5",
      ramType: "DDR5",
      recommended: ["workstation"],
      image: "",
    },
  ],

  // RAM (10 models)
  ram: [
    {
      id: "ram-1",
      name: "Corsair Vengeance 8GB DDR4 3200MHz",
      price: 799,
      category: "ram",
      type: "DDR4",
      capacity: 8,
      recommended: ["estudiante", "oficina"],
      image: "",
    },
    {
      id: "ram-2",
      name: "Kingston Fury 16GB DDR4 3200MHz",
      price: 1299,
      category: "ram",
      type: "DDR4",
      capacity: 16,
      recommended: ["general", "programacion"],
      image: "",
    },
    {
      id: "ram-3",
      name: "G.Skill Ripjaws 16GB DDR4 3600MHz",
      price: 1499,
      category: "ram",
      type: "DDR4",
      capacity: 16,
      recommended: ["gaming"],
      image: "",
    },
    {
      id: "ram-4",
      name: "Corsair Vengeance 32GB DDR4 3600MHz",
      price: 2499,
      category: "ram",
      type: "DDR4",
      capacity: 32,
      recommended: ["edicion", "programacion"],
      image: "",
    },
    {
      id: "ram-5",
      name: "Kingston Fury 16GB DDR5 5600MHz",
      price: 2199,
      category: "ram",
      type: "DDR5",
      capacity: 16,
      recommended: ["gaming"],
      image: "",
    },
    {
      id: "ram-6",
      name: "G.Skill Trident Z5 32GB DDR5 6000MHz",
      price: 3999,
      category: "ram",
      type: "DDR5",
      capacity: 32,
      recommended: ["gaming", "edicion"],
      image: "",
    },
    {
      id: "ram-7",
      name: "Corsair Dominator 32GB DDR5 6400MHz",
      price: 4999,
      category: "ram",
      type: "DDR5",
      capacity: 32,
      recommended: ["workstation"],
      image: "",
    },
    {
      id: "ram-8",
      name: "Kingston Fury 64GB DDR5 5600MHz",
      price: 6999,
      category: "ram",
      type: "DDR5",
      capacity: 64,
      recommended: ["edicion", "arquitectura", "workstation"],
      image: "",
    },
    {
      id: "ram-9",
      name: "G.Skill Trident Z5 64GB DDR5 6400MHz",
      price: 8999,
      category: "ram",
      type: "DDR5",
      capacity: 64,
      recommended: ["workstation"],
      image: "",
    },
    {
      id: "ram-10",
      name: "Corsair Dominator 128GB DDR5 5600MHz",
      price: 14999,
      category: "ram",
      type: "DDR5",
      capacity: 128,
      recommended: ["workstation"],
      image: "",
    },
  ],

  // Storage (10 models)
  storage: [
    {
      id: "ssd-1",
      name: "Kingston A400 480GB SATA SSD",
      price: 899,
      category: "storage",
      type: "SATA",
      capacity: 480,
      recommended: ["estudiante", "oficina"],
      image: "",
    },
    {
      id: "ssd-2",
      name: "WD Blue 1TB SATA SSD",
      price: 1499,
      category: "storage",
      type: "SATA",
      capacity: 1000,
      recommended: ["general"],
      image: "",
    },
    {
      id: "ssd-3",
      name: "Samsung 970 EVO Plus 500GB NVMe",
      price: 1299,
      category: "storage",
      type: "NVMe",
      capacity: 500,
      recommended: ["estudiante", "programacion"],
      image: "",
    },
    {
      id: "ssd-4",
      name: "WD Black SN770 1TB NVMe Gen4",
      price: 1999,
      category: "storage",
      type: "NVMe",
      capacity: 1000,
      recommended: ["gaming", "programacion"],
      image: "",
    },
    {
      id: "ssd-5",
      name: "Samsung 980 PRO 1TB NVMe Gen4",
      price: 2499,
      category: "storage",
      type: "NVMe",
      capacity: 1000,
      recommended: ["gaming", "edicion"],
      image: "",
    },
    {
      id: "ssd-6",
      name: "Crucial P5 Plus 2TB NVMe Gen4",
      price: 3999,
      category: "storage",
      type: "NVMe",
      capacity: 2000,
      recommended: ["edicion", "arquitectura"],
      image: "",
    },
    {
      id: "ssd-7",
      name: "Samsung 990 PRO 2TB NVMe Gen4",
      price: 4999,
      category: "storage",
      type: "NVMe",
      capacity: 2000,
      recommended: ["gaming", "edicion", "workstation"],
      image: "",
    },
    {
      id: "ssd-8",
      name: "WD Black SN850X 4TB NVMe Gen4",
      price: 8999,
      category: "storage",
      type: "NVMe",
      capacity: 4000,
      recommended: ["workstation"],
      image: "",
    },
    {
      id: "ssd-9",
      name: "Seagate Barracuda 2TB HDD",
      price: 1299,
      category: "storage",
      type: "HDD",
      capacity: 2000,
      recommended: ["general", "oficina"],
      image: "",
    },
    {
      id: "ssd-10",
      name: "WD Blue 4TB HDD",
      price: 2199,
      category: "storage",
      type: "HDD",
      capacity: 4000,
      recommended: ["edicion", "arquitectura"],
      image: "",
    },
  ],

  // PSU (5 models)
  psu: [
    {
      id: "psu-1",
      name: "EVGA 450W 80+ Bronze",
      price: 999,
      category: "psu",
      watts: 450,
      recommended: ["estudiante", "oficina"],
      image: "",
    },
    {
      id: "psu-2",
      name: "Corsair CV550 550W 80+ Bronze",
      price: 1299,
      category: "psu",
      watts: 550,
      recommended: ["general", "programacion"],
      image: "",
    },
    {
      id: "psu-3",
      name: "Thermaltake 650W 80+ Gold",
      price: 1799,
      category: "psu",
      watts: 650,
      recommended: ["gaming"],
      image: "",
    },
    {
      id: "psu-4",
      name: "Corsair RM850x 850W 80+ Gold",
      price: 2999,
      category: "psu",
      watts: 850,
      recommended: ["gaming", "edicion", "arquitectura"],
      image: "",
    },
    {
      id: "psu-5",
      name: "EVGA SuperNOVA 1000W 80+ Platinum",
      price: 4499,
      category: "psu",
      watts: 1000,
      recommended: ["workstation"],
      image: "",
    },
  ],

  // Cases (5 models)
  cases: [
    {
      id: "case-1",
      name: "Cooler Master Q300L",
      price: 899,
      category: "case",
      recommended: ["estudiante", "oficina"],
      image: "",
    },
    {
      id: "case-2",
      name: "NZXT H510",
      price: 1499,
      category: "case",
      recommended: ["general", "programacion"],
      image: "",
    },
    { id: "case-3", name: "Corsair 4000D Airflow", price: 1999, category: "case", recommended: ["gaming"], image: "" },
    {
      id: "case-4",
      name: "Lian Li O11 Dynamic",
      price: 3499,
      category: "case",
      recommended: ["gaming", "edicion", "workstation"],
      image: "",
    },
    {
      id: "case-5",
      name: "Fractal Design Meshify 2",
      price: 2999,
      category: "case",
      recommended: ["arquitectura", "workstation"],
      image: "",
    },
  ],

  // Monitors (5 models)
  monitors: [
    {
      id: "mon-1",
      name: 'AOC 24" 1080p 75Hz',
      price: 2499,
      category: "monitor",
      recommended: ["estudiante", "oficina"],
      image: "",
    },
    {
      id: "mon-2",
      name: 'LG 27" 1080p 144Hz',
      price: 3999,
      category: "monitor",
      recommended: ["gaming", "general"],
      image: "",
    },
    {
      id: "mon-3",
      name: 'ASUS TUF 27" 1440p 165Hz',
      price: 6999,
      category: "monitor",
      recommended: ["gaming"],
      image: "",
    },
    {
      id: "mon-4",
      name: 'Dell UltraSharp 32" 4K 60Hz',
      price: 9999,
      category: "monitor",
      recommended: ["edicion", "arquitectura"],
      image: "",
    },
    {
      id: "mon-5",
      name: 'Samsung Odyssey 34" 1440p 165Hz',
      price: 12999,
      category: "monitor",
      recommended: ["gaming", "workstation"],
      image: "",
    },
  ],

  // Keyboards (5 models)
  keyboards: [
    {
      id: "kb-1",
      name: "Logitech K120",
      price: 299,
      category: "peripherals",
      recommended: ["estudiante", "oficina"],
      image: "",
    },
    {
      id: "kb-2",
      name: "Redragon K552",
      price: 799,
      category: "peripherals",
      recommended: ["general", "programacion"],
      image: "",
    },
    { id: "kb-3", name: "Corsair K70 RGB", price: 2499, category: "peripherals", recommended: ["gaming"], image: "" },
    {
      id: "kb-4",
      name: "Razer BlackWidow V3",
      price: 2999,
      category: "peripherals",
      recommended: ["gaming", "programacion"],
      image: "",
    },
    {
      id: "kb-5",
      name: "Logitech G915 TKL",
      price: 4499,
      category: "peripherals",
      recommended: ["gaming", "workstation"],
      image: "",
    },
  ],

  // Mice (5 models)
  mice: [
    {
      id: "mouse-1",
      name: "Logitech M185",
      price: 199,
      category: "peripherals",
      recommended: ["estudiante", "oficina"],
      image: "",
    },
    {
      id: "mouse-2",
      name: "Logitech G203",
      price: 599,
      category: "peripherals",
      recommended: ["general", "gaming"],
      image: "",
    },
    {
      id: "mouse-3",
      name: "Razer DeathAdder V2",
      price: 1299,
      category: "peripherals",
      recommended: ["gaming"],
      image: "",
    },
    {
      id: "mouse-4",
      name: "Logitech G502 HERO",
      price: 1799,
      category: "peripherals",
      recommended: ["gaming", "programacion"],
      image: "",
    },
    {
      id: "mouse-5",
      name: "Razer Viper Ultimate",
      price: 2999,
      category: "peripherals",
      recommended: ["gaming", "workstation"],
      image: "",
    },
  ],
}

// Flatten all products into single array
const allProducts = [
  ...productsDB.cpuIntel,
  ...productsDB.cpuAMD,
  ...productsDB.gpu,
  ...productsDB.motherboardIntel,
  ...productsDB.motherboardAMD,
  ...productsDB.ram,
  ...productsDB.storage,
  ...productsDB.psu,
  ...productsDB.cases,
  ...productsDB.monitors,
  ...productsDB.keyboards,
  ...productsDB.mice,
]

// Cart functionality
const cart = []

function addToCart(productId) {
  const product = allProducts.find((p) => p.id === productId)
  if (product) {
    cart.push(product)
    updateCartCount()
    alert(`${product.name} agregado al carrito`)
  }
}

function updateCartCount() {
  const cartCountElements = document.querySelectorAll("#cart-count")
  cartCountElements.forEach((el) => {
    el.textContent = cart.length
  })
}

function renderProduct(product) {
  const imageSrc = getProductImage(product)

  return `
        <div class="product-card" data-category="${product.category}">
            <div class="product-badge">NUEVO</div>
            <div class="product-image">
                <img src="${imageSrc}" alt="${product.name}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=400&q=80'">
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price">$${product.price.toLocaleString("es-MX")}</div>
                <div class="product-actions">
                    <button class="btn-add" onclick="addToCart('${product.id}')">🛒 Añadir</button>
                    <button class="btn-view" onclick="viewProduct('${product.id}')">👁️ Ver</button>
                </div>
            </div>
        </div>
    `
}

function viewProduct(productId) {
  window.location.href = `producto.html?id=${productId}`
}

// Load featured products on homepage
function loadFeaturedProducts() {
  const container = document.getElementById("featured-products")
  if (!container) return

  container.innerHTML =
    '<div class="loading-message" style="text-align: center; padding: 2rem; color: #999;">Cargando productos destacados...</div>'

  // Simulate loading delay for better UX
  setTimeout(() => {
    const featured = [
      productsDB.cpuIntel[4], // i7-13700K
      productsDB.gpu[5], // RTX 4070
      productsDB.ram[5], // 32GB DDR5
      productsDB.storage[6], // 990 PRO 2TB
      productsDB.motherboardIntel[3], // ROG STRIX Z790
      productsDB.psu[3], // 850W Gold
      productsDB.cases[3], // Lian Li
      productsDB.monitors[2], // ASUS TUF 1440p
    ]

    if (featured.length === 0) {
      container.innerHTML =
        '<p style="text-align: center; color: #999;">No hay productos destacados en este momento.</p>'
      return
    }

    container.innerHTML = featured.map((p) => renderProduct(p)).join("")
  }, 300)
}

// Load all products on components page
function loadAllProducts() {
  const container = document.getElementById("all-products")
  if (!container) return

  container.innerHTML = '<div class="loading-message">Cargando productos...</div>'

  setTimeout(() => {
    container.innerHTML = allProducts.map((p) => renderProduct(p)).join("")
    setupFilters()
  }, 100)
}

// Filter functionality
function setupFilters() {
  const filterBtns = document.querySelectorAll(".filter-btn")
  const products = document.querySelectorAll(".product-card")

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Update active button
      filterBtns.forEach((b) => b.classList.remove("active"))
      btn.classList.add("active")

      const filter = btn.dataset.filter

      // Filter products
      products.forEach((product) => {
        if (filter === "all" || product.dataset.category === filter) {
          product.style.display = "block"
        } else {
          product.style.display = "none"
        }
      })
    })
  })
}

// Load products by category
function loadCategoryProducts() {
  // Verificar que no estemos en la página del configurador
  if (document.querySelector(".configurator-section")) {
    return // No hacer nada en el configurador
  }

  const grids = document.querySelectorAll("[data-category]")

  grids.forEach((grid) => {
    const category = grid.dataset.category
    const categoryProducts = allProducts.filter((p) => p.recommended && p.recommended.includes(category)).slice(0, 8)

    if (categoryProducts.length === 0) {
      grid.innerHTML = '<p style="text-align: center; color: #999;">No hay productos disponibles en esta categoría.</p>'
    } else {
      grid.innerHTML = categoryProducts.map((p) => renderProduct(p)).join("")
    }
  })
}

// Budget selector
function setupBudgetSelector() {
  const budgetBtns = document.querySelectorAll(".budget-btn")
  const budgetConfigs = document.querySelectorAll(".budget-config")

  budgetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const budget = btn.dataset.budget

      // Update active button
      budgetBtns.forEach((b) => b.classList.remove("active"))
      btn.classList.add("active")

      // Show corresponding config
      budgetConfigs.forEach((config) => {
        if (config.id === `budget-${budget}`) {
          config.classList.add("active")
        } else {
          config.classList.remove("active")
        }
      })
    })
  })
}

function loadBudgetConfig(configName) {
  alert(`Cargando configuración: ${configName}. Esta función te redirigirá al configurador.`)
  window.location.href = "configurador.html"
}

// Product detail page
function loadProductDetail() {
  const urlParams = new URLSearchParams(window.location.search)
  const productId = urlParams.get("id")

  if (!productId) return

  const product = allProducts.find((p) => p.id === productId)
  if (!product) return

  document.getElementById("product-name").textContent = product.name
  document.getElementById("product-price").textContent = `$${product.price.toLocaleString("es-MX")}`

  const mainImage = document.getElementById("main-product-image")
  if (mainImage) {
    mainImage.src = getProductImage(product)
  }

  // Load related products
  const relatedContainer = document.getElementById("related-products")
  if (relatedContainer) {
    const related = allProducts.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4)
    relatedContainer.innerHTML = related.map((p) => renderProduct(p)).join("")
  }
}

function increaseQuantity() {
  const input = document.getElementById("quantity")
  input.value = Number.parseInt(input.value) + 1
}

function decreaseQuantity() {
  const input = document.getElementById("quantity")
  if (Number.parseInt(input.value) > 1) {
    input.value = Number.parseInt(input.value) - 1
  }
}

function addToCartFromProduct() {
  const urlParams = new URLSearchParams(window.location.search)
  const productId = urlParams.get("id")
  const quantity = Number.parseInt(document.getElementById("quantity").value)

  for (let i = 0; i < quantity; i++) {
    addToCart(productId)
  }
}

function addToConfigFromProduct() {
  alert("Producto agregado al configurador. Redirigiendo...")
  window.location.href = "configurador.html"
}

// Initialize on page load
document.addEventListener("DOMContentLoaded", () => {
  // Update cart count
  updateCartCount()

  // Load content based on page
  if (document.getElementById("featured-products")) {
    loadFeaturedProducts()
  }

  if (document.getElementById("all-products")) {
    loadAllProducts()
  }

  if (document.querySelector("[data-category]") && !document.querySelector(".configurator-section")) {
    loadCategoryProducts()
  }

  if (document.querySelector(".budget-btn")) {
    setupBudgetSelector()
  }

  if (window.location.pathname.includes("producto.html")) {
    loadProductDetail()
  }
})

// Function to get custom image URL from image-config.js
function getProductImageUrl(productId) {
  // This function should be implemented in image-config.js
  // It should return the custom image URL for the given product ID
  // For example: return customImages[productId];
  return ""
}
