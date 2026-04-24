export type Locale = 'es' | 'en';

export const translations = {
  es: {
    // Header
    nav: {
      cart: 'Carrito',
    },

    // Tabs
    tabs: {
      products: 'Productos',
      about: 'Quiénes Somos',
      contact: 'Contacto',
    },

    // Hero
    hero: {
      badge: 'Tienda artesanal',
      title: 'Quesos artesanales seleccionados para tu mesa.',
      subtitle:
        'Seleccionamos los mejores quesos de Europa y América para traerlos directamente a tu puerta, con cadena de frío garantizada.',
      whatIsReady: 'Lo que ofrecemos',
      features: [
        'Quesos de origen controlado',
        'Página de detalle por producto',
        'Carrito y proceso de pago',
        'Redirige al checkout de Shopify',
        'Estructura limpia y escalable',
      ],
      cta: { primary: 'Ver Productos', secondary: 'Nuestra Historia' },
      stats: [
        { value: '50+', label: 'Variedades' },
        { value: '100%', label: 'Artesanal' },
        { value: '24h', label: 'Entrega' },
        { value: '2018', label: 'Fundados' },
      ],
    },

    // Products
    products: {
      title: 'Productos destacados',
      demoLabel: 'Datos de demostración',
      shopifyLabel: 'Conectado a Shopify',
      demoBanner:
        '⚠️ Modo demo — Mostrando productos de ejemplo. Conecta tu tienda Shopify en .env.local para ver tu inventario real.',
      viewProduct: 'Ver producto',
      noImage: 'Sin imagen',
    },

    // Filters
    filters: {
      all: 'Todos',
      milkLabel: 'Tipo de leche',
      agingLabel: 'Añejamiento',
      intensityLabel: 'Intensidad',
      results: 'resultados',
      noResults: 'No hay quesos con estos filtros.',
      milkTypes: { cow: '🐄 Vaca', sheep: '🐑 Oveja', goat: '🐐 Cabra', blue: '🔵 Azul' },
      aging: { fresh: 'Fresco', semi: 'Semi-curado', cured: 'Curado', extra: 'Extra curado' },
      intensity: { 1: 'Suave', 2: 'Medio', 3: 'Intenso' },
    },

    // Product detail
    detail: {
      from: 'Desde',
      origin: 'Procedencia',
      milkType: 'Tipo de leche',
      aging: 'Añejamiento',
      intensity: 'Intensidad',
      pairings: 'Maridaje sugerido',
      wines: '🍷 Vinos',
      fruits: '🍐 Frutas & Dulces',
      others: '🫙 Acompañamientos',
      addToCart: 'Agregar al carrito',
      milkNames: { cow: 'Vaca', sheep: 'Oveja', goat: 'Cabra', mixed: 'Mixto' },
      agingNames: { fresh: 'Fresco', semi: 'Semi-curado', cured: 'Curado', extra: 'Extra curado' },
      intensityNames: { 1: 'Suave', 2: 'Medio', 3: 'Intenso' },
    },

    // Cart drawer
    cartDrawer: {
      title: 'Tu Selección',
      empty: 'Tu carrito está vacío',
      emptyHint: 'Explora nuestra selección de quesos artesanales',
      continueShopping: 'Seguir explorando',
      checkout: 'Ir al Checkout →',
      subtotal: 'Subtotal',
      remove: 'Eliminar',
      loading: 'Cargando...',
    },

    // About
    about: {
      title: 'Quiénes Somos',
      subtitle: 'Selección desde la cueva hasta tu mesa',
      story: `En Tapia Cheese Co. creemos que cada queso tiene una historia. Desde 2018, nuestro maestro quesero recorre cuevas centenarias en España, Francia e Italia para seleccionar a mano piezas de denominación de origen que jamás encontrarás en un supermercado. Nuestra cadena de frío garantiza que cada queso llega a tu mesa exactamente como fue creado: con toda su complejidad, aroma y carácter intactos.`,
      mission: {
        title: 'Nuestra Misión',
        text: 'Conectar artesanos queseros de Europa con las mesas de Latinoamérica, garantizando autenticidad, trazabilidad y la experiencia sensorial completa.',
      },
      vision: {
        title: 'Nuestra Visión',
        text: 'Ser la referencia premium en distribución de quesos artesanales en Centroamérica, construyendo puentes entre la tradición europea y el paladar local.',
      },
      values: {
        title: 'Nuestros Valores',
        list: ['Selección a mano por expertos', 'Cadena de frío sin interrupciones', 'Trazabilidad desde el origen', 'Cero compromiso en calidad'],
      },
      team: {
        title: 'Nuestro Equipo',
        members: [
          { name: 'Carlos Tapia', role: 'Fundador & Maestro Seleccionador', emoji: '👨‍🍳' },
          { name: 'Ana Tapia', role: 'Directora de Operaciones', emoji: '👩‍💼' },
          { name: 'Luis Méndez', role: 'Sommelier de Quesos Certificado', emoji: '🧀' },
        ],
      },
    },

    // Contact
    contact: {
      title: 'Contacto',
      subtitle: 'Estamos aquí para ayudarte',
      address: {
        label: 'Dirección',
        value: 'Calle Principal #45, Colonia Las Palmas\nManagua, Nicaragua',
      },
      phone: {
        label: 'Teléfono',
        value: '+505 2222-3333',
      },
      email: {
        label: 'Correo electrónico',
        value: 'hola@tapiacheese.com',
      },
      hours: {
        label: 'Horario de atención',
        value: 'Lunes a Viernes: 8:00 am – 6:00 pm\nSábado: 9:00 am – 2:00 pm',
      },
      form: {
        title: 'Envíanos un mensaje',
        name: 'Tu nombre',
        email: 'Tu correo electrónico',
        message: 'Tu mensaje',
        send: 'Enviar mensaje',
        sent: '¡Mensaje enviado! Te contactaremos pronto.',
      },
    },
  },

  en: {
    // Header
    nav: {
      cart: 'Cart',
    },

    // Tabs
    tabs: {
      products: 'Products',
      about: 'About Us',
      contact: 'Contact',
    },

    // Hero
    hero: {
      badge: 'Artisan storefront',
      title: 'Handpicked artisan cheeses for your table.',
      subtitle:
        'We source the finest cheeses from Europe and the Americas, delivered straight to your door with guaranteed cold-chain integrity.',
      whatIsReady: 'What we offer',
      features: [
        'Origin-controlled cheeses',
        'Product detail page per item',
        'Cart and checkout flow',
        'Redirects to Shopify checkout',
        'Clean, scalable architecture',
      ],
      cta: { primary: 'Shop Now', secondary: 'Our Story' },
      stats: [
        { value: '50+', label: 'Varieties' },
        { value: '100%', label: 'Artisan' },
        { value: '24h', label: 'Delivery' },
        { value: '2018', label: 'Founded' },
      ],
    },

    // Products
    products: {
      title: 'Featured products',
      demoLabel: 'Demo data',
      shopifyLabel: 'Connected to Shopify',
      demoBanner:
        '⚠️ Demo mode — Showing sample products. Connect your Shopify store in .env.local to see your real inventory.',
      viewProduct: 'View product',
      noImage: 'No image',
    },

    // Filters
    filters: {
      all: 'All',
      milkLabel: 'Milk type',
      agingLabel: 'Aging',
      intensityLabel: 'Intensity',
      results: 'results',
      noResults: 'No cheeses match these filters.',
      milkTypes: { cow: '🐄 Cow', sheep: '🐑 Sheep', goat: '🐐 Goat', blue: '🔵 Blue' },
      aging: { fresh: 'Fresh', semi: 'Semi-aged', cured: 'Cured', extra: 'Extra aged' },
      intensity: { 1: 'Mild', 2: 'Medium', 3: 'Bold' },
    },

    // Product detail
    detail: {
      from: 'From',
      origin: 'Origin',
      milkType: 'Milk type',
      aging: 'Aging',
      intensity: 'Intensity',
      pairings: 'Pairing suggestions',
      wines: '🍷 Wines',
      fruits: '🍐 Fruits & Sweets',
      others: '🫙 Accompaniments',
      addToCart: 'Add to cart',
      milkNames: { cow: 'Cow', sheep: 'Sheep', goat: 'Goat', mixed: 'Mixed' },
      agingNames: { fresh: 'Fresh', semi: 'Semi-aged', cured: 'Cured', extra: 'Extra aged' },
      intensityNames: { 1: 'Mild', 2: 'Medium', 3: 'Bold' },
    },

    // Cart drawer
    cartDrawer: {
      title: 'Your Selection',
      empty: 'Your cart is empty',
      emptyHint: 'Explore our curated artisan cheese selection',
      continueShopping: 'Continue exploring',
      checkout: 'Go to Checkout →',
      subtotal: 'Subtotal',
      remove: 'Remove',
      loading: 'Loading...',
    },

    // About
    about: {
      title: 'About Us',
      subtitle: 'A story of passion for artisan cheese',
      story: `Tapia Cheese Co. was founded in 2018 in the heart of Nicaragua with a clear mission: 
        to bring the world's finest artisan cheeses to Latin American tables. 
        Founded by the Tapia family, with decades of experience in the dairy industry, 
        our company selects and distributes PDO-certified cheeses from Spain, France, 
        Italy, and the United Kingdom.`,
      mission: {
        title: 'Our Mission',
        text: 'To democratize access to premium artisan cheeses, guaranteeing cold-chain integrity and the authenticity of every piece that reaches our customers.',
      },
      vision: {
        title: 'Our Vision',
        text: 'To become the top reference for artisan cheese distribution in Central America, building bridges between European producers and local consumers.',
      },
      values: {
        title: 'Our Values',
        list: ['Uncompromising quality', 'Full traceability', 'Passion for the product', 'Close-knit service'],
      },
      team: {
        title: 'Our Team',
        members: [
          { name: 'Carlos Tapia', role: 'Founder & CEO', emoji: '👨‍💼' },
          { name: 'Ana Tapia', role: 'Director of Operations', emoji: '👩‍💼' },
          { name: 'Luis Méndez', role: 'Cheese Sommelier', emoji: '🧀' },
        ],
      },
    },

    // Contact
    contact: {
      title: 'Contact',
      subtitle: 'We are here to help',
      address: {
        label: 'Address',
        value: '45 Main Street, Las Palmas District\nManagua, Nicaragua',
      },
      phone: {
        label: 'Phone',
        value: '+505 2222-3333',
      },
      email: {
        label: 'Email',
        value: 'hello@tapiacheese.com',
      },
      hours: {
        label: 'Business hours',
        value: 'Monday to Friday: 8:00 am – 6:00 pm\nSaturday: 9:00 am – 2:00 pm',
      },
      form: {
        title: 'Send us a message',
        name: 'Your name',
        email: 'Your email address',
        message: 'Your message',
        send: 'Send message',
        sent: 'Message sent! We will get back to you soon.',
      },
    },
  },
} as const;

export type Translations = (typeof translations)[Locale];
