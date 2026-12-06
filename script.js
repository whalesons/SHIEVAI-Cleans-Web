(() => {
  'use strict';

  const WHATSAPP_NUMBER = '917507512185';
  const BUSINESS_EMAIL = 'shievai27@gmail.com';

  const CATEGORY_LABELS = {
    all: 'All Departments',
    chemicals: 'Chemicals & Fresheners',
    tools: 'Cleaning Tools & Bins',
    washroom: 'Washroom & Facility',
    stationery: 'Office Stationery',
    pantry: 'Pantry & Serving'
  };

  // Upgraded, vibrant SVG product art with optional color accent overrides
  function getProductArt(type, badge = '', tint = '') {
    const c = tint || 'var(--accent)';
    const templates = {
      'can': `
        <svg viewBox="0 0 160 110" aria-hidden="true">
          <rect x="44" y="22" width="56" height="72" rx="9" fill="var(--bg-card)" stroke="${c}" stroke-width="3"/>
          <path d="M56 22 V13 H78 V22" fill="${c}"/>
          <rect x="88" y="34" width="13" height="24" rx="4" fill="var(--bg-surface-2)" stroke="${c}" stroke-width="2.2"/>
          <rect x="52" y="42" width="32" height="28" rx="4" fill="${c}" fill-opacity="0.16" stroke="${c}" stroke-width="1.8"/>
          ${badge ? `<text x="68" y="61" text-anchor="middle" font-size="12" font-weight="800" fill="${c}">${badge}</text>` : `<circle cx="68" cy="56" r="6" fill="${c}"/>`}
        </svg>`,
      'spray': `
        <svg viewBox="0 0 160 110" aria-hidden="true">
          <rect x="56" y="40" width="42" height="54" rx="8" fill="var(--bg-card)" stroke="${c}" stroke-width="3"/>
          <path d="M67 40 V25 H90 L98 20 H64 V28" fill="${c}"/>
          <rect x="64" y="54" width="26" height="22" rx="4" fill="${c}" fill-opacity="0.18" stroke="${c}" stroke-width="1.6"/>
          ${badge ? `<text x="77" y="69" text-anchor="middle" font-size="11" font-weight="800" fill="${c}">${badge}</text>` : ''}
          <path d="M104 22 L119 15 M104 26 L122 26 M104 30 L119 37" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/>
        </svg>`,
      'toilet-bottle': `
        <svg viewBox="0 0 160 110" aria-hidden="true">
          <path d="M60 36 C60 27, 96 27, 96 36 L103 92 H53 Z" fill="var(--bg-card)" stroke="${c}" stroke-width="3"/>
          <path d="M69 29 L78 13 L90 18 L81 29" fill="${c}"/>
          <rect x="65" y="52" width="26" height="26" rx="4" fill="${c}" fill-opacity="0.18" stroke="${c}" stroke-width="1.8"/>
          ${badge ? `<text x="78" y="69" text-anchor="middle" font-size="11" font-weight="800" fill="${c}">${badge}</text>` : `<path d="M78 58 L84 70 H72 Z" fill="${c}"/>`}
        </svg>`,
      'freshener': `
        <svg viewBox="0 0 160 110" aria-hidden="true">
          <rect x="60" y="30" width="36" height="64" rx="8" fill="var(--bg-card)" stroke="${c}" stroke-width="3"/>
          <rect x="70" y="18" width="16" height="12" rx="2" fill="${c}"/>
          <path d="M102 22 L117 15 M102 27 L120 27 M102 32 L117 39" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/>
          <circle cx="78" cy="62" r="12" fill="${c}" fill-opacity="0.18" stroke="${c}" stroke-width="1.8"/>
          ${badge ? `<text x="78" y="66" text-anchor="middle" font-size="10" font-weight="800" fill="${c}">${badge}</text>` : ''}
        </svg>`,
      'balls': `
        <svg viewBox="0 0 160 110" aria-hidden="true">
          <circle cx="56" cy="68" r="16" fill="var(--bg-card)" stroke="${c}" stroke-width="2.6"/>
          <circle cx="82" cy="48" r="16" fill="var(--bg-card)" stroke="var(--text-secondary)" stroke-width="2.2"/>
          <circle cx="104" cy="70" r="16" fill="${c}" fill-opacity="0.18" stroke="${c}" stroke-width="2.6"/>
        </svg>`,
      'powder': `
        <svg viewBox="0 0 160 110" aria-hidden="true">
          <rect x="46" y="26" width="68" height="68" rx="8" fill="var(--bg-card)" stroke="${c}" stroke-width="3"/>
          <rect x="55" y="39" width="50" height="28" rx="4" fill="${c}" fill-opacity="0.18" stroke="${c}" stroke-width="1.8"/>
          <path d="M56 80 H104" stroke="var(--text-muted)" stroke-width="2.4" stroke-linecap="round"/>
        </svg>`,
      'broom': `
        <svg viewBox="0 0 160 110" aria-hidden="true">
          <line x1="80" y1="12" x2="68" y2="64" stroke="var(--text-primary)" stroke-width="4.5" stroke-linecap="round"/>
          <path d="M54 64 H82 L98 94 H38 Z" fill="${c}"/>
          <line x1="52" y1="77" x2="48" y2="94" stroke="var(--bg-card)" stroke-width="1.8"/>
          <line x1="68" y1="77" x2="68" y2="94" stroke="var(--bg-card)" stroke-width="1.8"/>
          <line x1="84" y1="77" x2="88" y2="94" stroke="var(--bg-card)" stroke-width="1.8"/>
        </svg>`,
      'wiper': `
        <svg viewBox="0 0 160 110" aria-hidden="true">
          <line x1="80" y1="14" x2="80" y2="72" stroke="var(--text-primary)" stroke-width="4.5" stroke-linecap="round"/>
          <rect x="38" y="72" width="84" height="12" rx="4" fill="${c}"/>
          <rect x="38" y="84" width="84" height="6" rx="2" fill="var(--text-primary)"/>
        </svg>`,
      'mop': `
        <svg viewBox="0 0 160 110" aria-hidden="true">
          <line x1="80" y1="12" x2="80" y2="66" stroke="var(--text-primary)" stroke-width="4.5" stroke-linecap="round"/>
          <rect x="42" y="66" width="76" height="11" rx="4" fill="${c}"/>
          <path d="M44 77 H116 L123 92 H37 Z" fill="${c}" fill-opacity="0.2" stroke="${c}" stroke-width="2.4"/>
        </svg>`,
      'dustpan': `
        <svg viewBox="0 0 160 110" aria-hidden="true">
          <path d="M42 90 L55 52 H105 L118 90 Z" fill="${c}" fill-opacity="0.2" stroke="${c}" stroke-width="3"/>
          <line x1="80" y1="52" x2="80" y2="18" stroke="var(--text-primary)" stroke-width="4.5" stroke-linecap="round"/>
        </svg>`,
      'dustbin': `
        <svg viewBox="0 0 160 110" aria-hidden="true">
          <path d="M52 32 H108 L99 92 H61 Z" fill="var(--bg-card)" stroke="${c}" stroke-width="3"/>
          <rect x="48" y="23" width="64" height="9" rx="3" fill="${c}"/>
          <line x1="70" y1="42" x2="72" y2="83" stroke="${c}" stroke-opacity="0.55" stroke-width="2.2"/>
          <line x1="80" y1="42" x2="80" y2="83" stroke="${c}" stroke-opacity="0.55" stroke-width="2.2"/>
          <line x1="90" y1="42" x2="88" y2="83" stroke="${c}" stroke-opacity="0.55" stroke-width="2.2"/>
        </svg>`,
      'bag': `
        <svg viewBox="0 0 160 110" aria-hidden="true">
          <rect x="52" y="30" width="56" height="62" rx="9" fill="#232f3e" stroke="${c}" stroke-width="2.8"/>
          <ellipse cx="80" cy="30" rx="28" ry="8" fill="var(--bg-surface-2)" stroke="${c}" stroke-width="2.2"/>
          <circle cx="80" cy="30" r="5" fill="${c}"/>
        </svg>`,
      'sign': `
        <svg viewBox="0 0 160 110" aria-hidden="true">
          <polygon points="80,16 42,92 118,92" fill="${c}"/>
          <polygon points="80,33 57,82 103,82" fill="#ffffff"/>
          <line x1="80" y1="48" x2="80" y2="66" stroke="#111111" stroke-width="4.5" stroke-linecap="round"/>
          <circle cx="80" cy="74" r="3" fill="#111111"/>
        </svg>`,
      'gloves': `
        <svg viewBox="0 0 160 110" aria-hidden="true">
          <path d="M54 90 V50 C54 39, 63 39, 63 48 V34 C63 27, 72 27, 72 36 V48 C72 25, 81 25, 81 36 V48 C81 27, 90 27, 90 38 V52 C90 41, 101 43, 98 56 L94 90 Z" fill="${c}" fill-opacity="0.22" stroke="${c}" stroke-width="3"/>
        </svg>`,
      'brush': `
        <svg viewBox="0 0 160 110" aria-hidden="true">
          <line x1="80" y1="14" x2="80" y2="60" stroke="var(--text-primary)" stroke-width="4.5" stroke-linecap="round"/>
          <circle cx="80" cy="76" r="18" fill="${c}" fill-opacity="0.22" stroke="${c}" stroke-width="3"/>
          <line x1="66" y1="76" x2="94" y2="76" stroke="${c}" stroke-width="2.4"/>
        </svg>`,
      'sponge': `
        <svg viewBox="0 0 160 110" aria-hidden="true">
          <rect x="44" y="46" width="72" height="36" rx="8" fill="#f5b935"/>
          <rect x="44" y="34" width="72" height="14" rx="5" fill="#15803d"/>
        </svg>`,
      'roll': `
        <svg viewBox="0 0 160 110" aria-hidden="true">
          <rect x="50" y="30" width="60" height="60" rx="9" fill="var(--bg-card)" stroke="${c}" stroke-width="2.8"/>
          <ellipse cx="80" cy="30" rx="30" ry="9" fill="var(--bg-surface-2)" stroke="${c}" stroke-width="2.2"/>
          <ellipse cx="80" cy="30" rx="9" ry="3.5" fill="var(--text-primary)"/>
        </svg>`,
      'dispenser': `
        <svg viewBox="0 0 160 110" aria-hidden="true">
          <rect x="54" y="18" width="52" height="76" rx="9" fill="var(--bg-card)" stroke="${c}" stroke-width="3"/>
          <circle cx="80" cy="45" r="10" fill="${c}"/>
          <rect x="66" y="68" width="28" height="11" rx="3" fill="var(--bg-surface-2)" stroke="var(--text-secondary)" stroke-width="1.8"/>
        </svg>`,
      'towel': `
        <svg viewBox="0 0 160 110" aria-hidden="true">
          <rect x="44" y="28" width="72" height="54" rx="7" fill="var(--bg-card)" stroke="${c}" stroke-width="3"/>
          <line x1="54" y1="68" x2="106" y2="68" stroke="${c}" stroke-width="3.2"/>
          <line x1="54" y1="75" x2="106" y2="75" stroke="var(--text-muted)" stroke-width="2.2"/>
        </svg>`,
      'mirror': `
        <svg viewBox="0 0 160 110" aria-hidden="true">
          <rect x="50" y="18" width="60" height="74" rx="9" fill="#dbeafe" stroke="${c}" stroke-width="3.2"/>
          <line x1="63" y1="36" x2="85" y2="58" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round"/>
          <line x1="74" y1="30" x2="92" y2="48" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/>
        </svg>`,
      'extension': `
        <svg viewBox="0 0 160 110" aria-hidden="true">
          <rect x="30" y="40" width="100" height="34" rx="7" fill="var(--bg-card)" stroke="${c}" stroke-width="3"/>
          <circle cx="49" cy="57" r="5.5" fill="var(--text-primary)"/>
          <circle cx="71" cy="57" r="5.5" fill="var(--text-primary)"/>
          <circle cx="93" cy="57" r="5.5" fill="var(--text-primary)"/>
          <rect x="111" y="50" width="11" height="14" rx="2" fill="#dc2626"/>
        </svg>`,
      'register': `
        <svg viewBox="0 0 160 110" aria-hidden="true">
          <rect x="46" y="18" width="68" height="74" rx="5" fill="var(--bg-card)" stroke="var(--text-primary)" stroke-width="2.8"/>
          <rect x="46" y="18" width="16" height="74" rx="2" fill="${c}"/>
          <line x1="70" y1="36" x2="104" y2="36" stroke="var(--text-muted)" stroke-width="2.4"/>
          <line x1="70" y1="50" x2="104" y2="50" stroke="var(--text-muted)" stroke-width="2.4"/>
          <line x1="70" y1="64" x2="96" y2="64" stroke="var(--text-muted)" stroke-width="2.4"/>
        </svg>`,
      'keytag': `
        <svg viewBox="0 0 160 110" aria-hidden="true">
          <circle cx="56" cy="55" r="15" fill="none" stroke="var(--text-primary)" stroke-width="3.2"/>
          <rect x="71" y="39" width="52" height="32" rx="7" fill="${c}" fill-opacity="0.22" stroke="${c}" stroke-width="3"/>
          <circle cx="82" cy="55" r="3.5" fill="${c}"/>
        </svg>`,
      'bottle': `
        <svg viewBox="0 0 160 110" aria-hidden="true">
          <rect x="62" y="30" width="36" height="64" rx="8" fill="var(--bg-card)" stroke="${c}" stroke-width="3"/>
          <rect x="71" y="16" width="18" height="14" rx="3" fill="${c}"/>
          <line x1="62" y1="56" x2="98" y2="56" stroke="${c}" stroke-width="2.4"/>
        </svg>`,
      'tray': `
        <svg viewBox="0 0 160 110" aria-hidden="true">
          <polygon points="30,70 46,42 114,42 130,70" fill="${c}" fill-opacity="0.2" stroke="${c}" stroke-width="3"/>
          <rect x="30" y="70" width="100" height="9" rx="3" fill="${c}"/>
        </svg>`,
      'glass': `
        <svg viewBox="0 0 160 110" aria-hidden="true">
          <polygon points="60,24 100,24 91,90 69,90" fill="#e0f2fe" stroke="${c}" stroke-width="3"/>
          <line x1="64" y1="46" x2="96" y2="46" stroke="${c}" stroke-width="2.2"/>
        </svg>`,
      'container': `
        <svg viewBox="0 0 160 110" aria-hidden="true">
          <rect x="46" y="32" width="68" height="60" rx="7" fill="var(--bg-card)" stroke="${c}" stroke-width="3"/>
          <rect x="42" y="22" width="76" height="11" rx="4" fill="${c}"/>
        </svg>`,
      'coaster': `
        <svg viewBox="0 0 160 110" aria-hidden="true">
          <circle cx="67" cy="58" r="24" fill="var(--bg-card)" stroke="var(--text-secondary)" stroke-width="2.6"/>
          <circle cx="95" cy="58" r="24" fill="${c}" fill-opacity="0.2" stroke="${c}" stroke-width="3"/>
        </svg>`,
      'cup': `
        <svg viewBox="0 0 160 110" aria-hidden="true">
          <path d="M54 36 H98 L91 72 H61 Z" fill="var(--bg-card)" stroke="${c}" stroke-width="3"/>
          <path d="M98 42 C110 42, 110 60, 96 60" fill="none" stroke="${c}" stroke-width="3"/>
          <ellipse cx="76" cy="79" rx="38" ry="8" fill="${c}"/>
        </svg>`,
      'papercup': `
        <svg viewBox="0 0 160 110" aria-hidden="true">
          <polygon points="56,28 104,28 93,90 67,90" fill="var(--bg-card)" stroke="${c}" stroke-width="3"/>
          <ellipse cx="80" cy="28" rx="24" ry="6" fill="${c}" fill-opacity="0.22" stroke="${c}" stroke-width="2.2"/>
        </svg>`
    };
    return templates[type] || templates['can'];
  }

  function getProductVisual(product) {
    if (product && product.img) {
      return `<img src="${product.img}" alt="${escapeHtml(product.name)}" class="amz-product-photo" loading="lazy" decoding="async" />`;
    }
    return getProductArt(product.art, product.badge, product.tint);
  }

  // Official SHIEVAI Enterprises Product Catalog (45 items)
  const PRODUCTS = [
    // Chemicals & Fresheners
    { id: 'taski-r1', category: 'chemicals', brand: 'Taski', packType: 'cans', img: 'assets/TASKI R1.png', art: 'can', badge: 'R1', tint: '#2563eb', tag: 'Best Seller', rating: 4.9, orders: 340, name: 'Taski R1 - Super Bathroom Cleaner Concentrate', desc: 'Concentrated bathroom surface & fitting cleaner for daily institutional hygiene.', pack: '5 L Can • SKU: 6300531 • Bulk Wholesale' },
    { id: 'taski-r2', category: 'chemicals', brand: 'Taski', packType: 'cans', img: 'assets/TASKI R2.png', art: 'can', badge: 'R2', tint: '#16a34a', tag: '', rating: 4.9, orders: 410, name: 'Taski R2 - General Purpose Hard Surface Cleaner', desc: 'Hygienic all-purpose hard surface cleaner concentrate for floors, walls & desks.', pack: '5 L Can • SKU: 6300549 • Bulk Wholesale' },
    { id: 'taski-r3', category: 'chemicals', brand: 'Taski', packType: 'cans', img: 'assets/TASKI R3.png', art: 'spray', badge: 'R3', tint: '#0891b2', tag: 'Best Seller', rating: 4.8, orders: 290, name: 'Taski R3 - Glass & Mirror Cleaner', desc: 'Concentrated streak-free cleaner for glass windows, partitions & mirrors.', pack: '5 L Can • SKU: 6300557 • Bulk Wholesale' },
    { id: 'taski-r4', category: 'chemicals', brand: 'Taski', packType: 'cans', img: 'assets/TASKI R4.png', art: 'can', badge: 'R4', tint: '#d97706', tag: '', rating: 4.7, orders: 165, name: 'Taski R4 - Furniture Polish', desc: 'Ready-to-use polish & maintainer that restores shine and protects wooden office furniture.', pack: '5 L Can • SKU: 6300567 • Bulk Wholesale' },
    { id: 'taski-r5', category: 'chemicals', brand: 'Taski', packType: 'cans', img: 'assets/TASKI R5.png', art: 'freshener', badge: 'R5', tint: '#db2777', tag: '', rating: 4.8, orders: 275, name: 'Taski R5 - Room Freshener', desc: 'Water-based long-lasting floral air freshener concentrate for offices, lobbies & washrooms.', pack: '5 L Can • SKU: 6300568 • Bulk Wholesale' },
    { id: 'taski-r6', category: 'chemicals', brand: 'Taski', packType: 'cans', img: 'assets/TASKI R6.png', art: 'toilet-bottle', badge: 'R6', tint: '#1d4ed8', tag: 'Best Seller', rating: 4.9, orders: 380, name: 'Taski R6 - Toilet Bowl & Urinal Cleaner', desc: 'Heavy-duty viscous toilet bowl & urinal cleaner that removes tough limescale & stains.', pack: '5 L Can • SKU: 6300565 • Bulk Wholesale' },
    { id: 'harpic', category: 'chemicals', brand: 'Harpic', packType: 'cartons', img: 'assets/Harpic.png', art: 'toilet-bottle', badge: '', tint: '#1e40af', tag: 'Best Seller', rating: 4.9, orders: 520, name: 'Harpic', desc: 'Reckitt Harpic Power Plus 10X better cleaning formula that kills 99.9% of germs.', pack: '500 ml / 1 L • Case Packs' },
    { id: 'naphthalene-balls', category: 'chemicals', brand: '', packType: 'bundles', img: 'assets/Naphthalene Balls.png', art: 'balls', badge: '', tint: '#475569', tag: '', rating: 4.6, orders: 190, name: 'Naphthalene Balls', desc: 'White odor-control & moth-repellent balls for washrooms and storage.', pack: '1kg / 5kg Bulk Packs' },
    { id: 'room-freshener-aqva', category: 'chemicals', brand: '', packType: 'cans', img: 'assets/AQVA Room Freshener.png', art: 'freshener', badge: '', tint: '#0284c7', tag: '', rating: 4.7, orders: 170, name: 'Room Freshener AQVA', desc: 'Refreshing aquatic fragrance spray & refill for workspaces.', pack: 'Spray Can / Refill Pack' },
    { id: 'colin-spray', category: 'chemicals', brand: 'Colin', packType: 'cans', img: 'assets/Colin Glass Cleaner Spray Bottle.png', art: 'spray', badge: '', tint: '#0284c7', tag: 'Best Seller', rating: 4.8, orders: 430, name: 'Colin Glass & Surface Cleaner Liquid Spray', desc: 'Fast-acting shine booster for glass, appliances, and glossy surfaces.', pack: '500ml Spray / 5L Refill' },
    { id: 'floor-cleaner', category: 'chemicals', brand: '', packType: 'cans', img: 'assets/Floor Cleaner.png', art: 'can', badge: '', tint: '#0d9488', tag: 'Bulk Deal', rating: 4.8, orders: 310, name: 'Floor Cleaner', desc: 'Daily-use perfumed disinfectant floor cleaner for all floor types.', pack: '1L / 5L Bulk Cans' },
    { id: 'odonil-packet', category: 'chemicals', brand: 'Odonil', packType: 'cartons', img: 'assets/Odonil Air Freshener Pack.png', art: 'freshener', badge: '', tint: '#9333ea', tag: '', rating: 4.8, orders: 360, name: 'Odonil Air Freshener Packet', desc: 'Long-lasting fragrance blocks for washrooms and cupboards.', pack: 'Dozen / Box Packs' },
    { id: 'bleaching-powder', category: 'chemicals', brand: '', packType: 'bundles', img: 'assets/Bleaching Powder.png', art: 'powder', badge: '', tint: '#0f766e', tag: 'Bulk Deal', rating: 4.6, orders: 155, name: 'Bleaching Powder', desc: 'High-strength sanitizing & whitening powder for drains and outdoor floors.', pack: '1kg / 25kg Bulk Bags' },

    // Cleaning Tools, Bins & Safety
    { id: 'stick-brooms', category: 'tools', brand: '', packType: 'bundles', img: 'assets/Stick Broom.png', art: 'broom', badge: '', tint: '#b45309', tag: '', rating: 4.6, orders: 215, name: 'Stick Brooms', desc: 'Durable coconut/hard stick brooms for courtyards, corridors & rough floors.', pack: 'Bundle of 10 / 25' },
    { id: 'floor-wiper', category: 'tools', brand: '', packType: 'bundles', img: 'assets/Floor Wiper.png', art: 'wiper', badge: '', tint: '#2563eb', tag: 'Best Seller', rating: 4.8, orders: 280, name: 'Floor Wiper', desc: 'Heavy-duty rubber blade floor squeegee wiper with sturdy long handle.', pack: 'Dozen / Wholesale Bundle' },
    { id: 'mops-cleaning', category: 'tools', brand: '', packType: 'cartons', img: 'assets/Cleaning Mop.png', art: 'mop', badge: '', tint: '#0284c7', tag: '', rating: 4.8, orders: 350, name: 'Mops for Cleaning', desc: 'Absorbent cotton & microfiber wet/dry mops for fast floor maintenance.', pack: 'Dozen / Master Carton' },
    { id: 'grass-broom', category: 'tools', brand: '', packType: 'bundles', img: 'assets/Grass Broom.png', art: 'broom', badge: '', tint: '#ca8a04', tag: '', rating: 4.7, orders: 240, name: 'Grass Broom', desc: 'Fine soft phool jhadu grass broom for dust-free indoor sweeping.', pack: 'Bundle of 10 / 25' },
    { id: 'plastic-dustpan', category: 'tools', brand: '', packType: 'bundles', img: 'assets/Plastic Dustpan.png', art: 'dustpan', badge: '', tint: '#ea580c', tag: '', rating: 4.5, orders: 140, name: 'Plastic Dustpan', desc: 'Unbreakable virgin-plastic dustpan with rubber lip for clean pickup.', pack: 'Dozen / Bulk Pack' },
    { id: 'metal-mesh-dustbin', category: 'tools', brand: '', packType: 'cartons', img: 'assets/Metal Mesh Medium Dustbin.png', art: 'dustbin', badge: '', tint: '#334155', tag: '', rating: 4.8, orders: 260, name: 'Metal Mesh Medium Dustbin', desc: 'Powder-coated breathable wire mesh bin ideal for office cabins & desks.', pack: 'Single / Carton of 12' },
    { id: 'open-dustbin-washroom', category: 'tools', brand: '', packType: 'units', img: 'assets/Open Dustbin.png', art: 'dustbin', badge: '', tint: '#0284c7', tag: '', rating: 4.6, orders: 130, name: 'Open Dustbin for Washroom', desc: 'Compact, easy-to-clean open waste bin designed for washroom spaces.', pack: 'Bulk Wholesale Units' },
    { id: 'small-garbage-bags', category: 'tools', brand: '', packType: 'cartons', img: 'assets/Small Garbage Bags.png', art: 'bag', badge: '', tint: '#ff6b00', tag: 'Best Seller', rating: 4.8, orders: 460, name: 'Small Garbage Bags', desc: 'Leak-proof disposable bin liners for desk and washroom dustbins.', pack: 'Rolls of 30 • Carton Packs' },
    { id: 'large-garbage-bags', category: 'tools', brand: '', packType: 'cartons', img: 'assets/Large Garbage Bags.png', art: 'bag', badge: '', tint: '#ff6b00', tag: 'Bulk Deal', rating: 4.9, orders: 495, name: 'Large Garbage Bags', desc: 'Extra-strong large trash bags for pantry, corridor & facility bins.', pack: 'Rolls of 15/30 • Cartons' },
    { id: 'caution-wet-floor', category: 'tools', brand: '', packType: 'cartons', img: 'assets/Wet Floor Caution Sign.png', art: 'sign', badge: '', tint: '#eab308', tag: '', rating: 4.8, orders: 175, name: 'Caution Wet Floor Sign', desc: 'High-visibility foldable yellow A-frame safety stand for mopping zones.', pack: 'Single / Carton of 10' },
    { id: 'hand-gloves', category: 'tools', brand: '', packType: 'cartons', img: 'assets/Disposable Gloves.png', art: 'gloves', badge: '', tint: '#eab308', tag: '', rating: 4.7, orders: 220, name: 'Hand Gloves', desc: 'Protective rubber/latex housekeeping gloves for chemical & washroom tasks.', pack: 'Dozen / Box Packs' },
    { id: 'toilet-brush-round', category: 'tools', brand: '', packType: 'bundles', img: 'assets/Toilet Brush.png', art: 'brush', badge: '', tint: '#0284c7', tag: '', rating: 4.6, orders: 150, name: 'Toilet Brush Round', desc: '360-degree stiff nylon bristle round brush with sturdy grip handle.', pack: 'Dozen / Bulk Pack' },
    { id: 'wc-hockey-brush', category: 'tools', brand: '', packType: 'bundles', img: 'assets/Hockey Style.png', art: 'brush', badge: '', tint: '#2563eb', tag: '', rating: 4.6, orders: 135, name: 'WC Hockey Brush', desc: 'Angled hockey-style rim brush for deep under-rim WC cleaning.', pack: 'Dozen / Bulk Pack' },
    { id: 'mob-blower-duster', category: 'tools', brand: 'Taski', packType: 'units', img: 'assets/Microfiber Mop Duster.png', art: 'mop', badge: '', tint: '#2563eb', tag: '', rating: 4.7, orders: 160, name: 'Taski or Other Mob/Blower Duster', desc: 'Microfiber dry dust mop / blower duster for walls, ceilings & floors.', pack: 'Wholesale Units' },
    { id: 'nylon-sponge-scrub', category: 'tools', brand: '', packType: 'cartons', img: 'assets/Nylon Sponges and Scrub Pads.png', art: 'sponge', badge: '', tint: '#16a34a', tag: 'Bulk Deal', rating: 4.8, orders: 310, name: 'Nylon Sponge & Scrub Pad', desc: 'Dual-sided foam sponge & heavy-duty green nylon scrub pad.', pack: 'Pack of 12 / Master Box' },
    { id: 'green-plastic-dustbin', category: 'tools', brand: '', packType: 'units', img: 'assets/Green Plastic Dustbin.png', art: 'dustbin', badge: '', tint: '#16a34a', tag: '', rating: 4.7, orders: 185, name: 'Green Plastic Dustbin', desc: 'Color-coded heavy-duty green plastic waste bin for wet/dry segregation.', pack: 'Bulk Wholesale Units' },

    // Washroom & Facility Utilities
    { id: 'toilet-rolls', category: 'washroom', brand: '', packType: 'bundles', img: 'assets/Toilet Paper Roll.png', art: 'roll', badge: '', tint: '#0284c7', tag: 'Best Seller', rating: 4.8, orders: 440, name: 'Toilet Rolls', desc: 'Soft 2-ply absorbent tissue rolls for commercial & office washrooms.', pack: 'Pack of 10 / Bale of 100' },
    { id: 'auto-spray-machine', category: 'washroom', brand: '', packType: 'cartons', img: 'assets/Automatic Air Freshener.png', art: 'dispenser', badge: '', tint: '#4f46e5', tag: '', rating: 4.8, orders: 195, name: 'Automatic Spray Machine for Room Freshener', desc: 'Programmable interval aerosol dispenser for continuous room freshness.', pack: 'Single / Carton of 12' },
    { id: 'hand-towels', category: 'washroom', brand: '', packType: 'bundles', img: 'assets/Hand Towels.png', art: 'towel', badge: '', tint: '#0891b2', tag: '', rating: 4.7, orders: 230, name: 'Hand Towels', desc: 'Soft absorbent cotton/paper hand towels for washrooms and pantries.', pack: 'Dozen / Bulk Packs' },
    { id: 'hand-dryer', category: 'washroom', brand: '', packType: 'units', img: 'assets/Hand Dryer.png', art: 'dispenser', badge: '', tint: '#334155', tag: '', rating: 4.8, orders: 110, name: 'Hand Dryer', desc: 'Automatic sensor-operated high-speed warm air hand dryer.', pack: 'Unit / Wholesale Order' },
    { id: 'mirror-pvc-sticking', category: 'washroom', brand: '', packType: 'units', img: 'assets/Mirror PVC Sticking.png', art: 'mirror', badge: '', tint: '#0284c7', tag: '', rating: 4.6, orders: 95, name: 'Mirror PVC Sticking', desc: 'Wall-mounted PVC-framed washroom & utility mirror for easy installation.', pack: 'Unit / Bulk Order' },
    { id: 'electrical-extension-board', category: 'washroom', brand: '', packType: 'cartons', img: 'assets/Electrical Extension Board.png', art: 'extension', badge: '', tint: '#ea580c', tag: '', rating: 4.7, orders: 145, name: 'Electrical Extension Board', desc: 'Multi-socket heavy-duty power strip with surge protection & long cord.', pack: 'Box / Wholesale Order' },

    // Office Stationery
    { id: 'classic-letter-register', category: 'stationery', brand: '', packType: 'bundles', img: 'assets/Classic Letter Register.png', art: 'register', badge: '', tint: '#16a34a', tag: '', rating: 4.8, orders: 275, name: 'Classic Letter Register', desc: 'Durable hardbound ruled official letter register for institutional record-keeping.', pack: 'Bundle of 5 / Dozen' },

    // Pantry, Serving & Storage
    { id: 'water-bottle', category: 'pantry', brand: '', packType: 'cartons', img: 'assets/Water Bottle.png', art: 'bottle', badge: '', tint: '#0284c7', tag: '', rating: 4.7, orders: 210, name: 'Water Bottle', desc: 'Reusable BPA-free & steel water bottles for office desks and meetings.', pack: 'Dozen / Carton Packs' },
    { id: 'serving-tray-long', category: 'pantry', brand: '', packType: 'cartons', img: 'assets/Serving Tray Long.png', art: 'tray', badge: '', tint: '#b45309', tag: '', rating: 4.8, orders: 190, name: 'Serving Tray – Long', desc: 'Extra-long non-slip catering & office hospitality serving tray.', pack: 'Half Dozen / Carton' },
    { id: 'serving-tray-medium', category: 'pantry', brand: '', packType: 'cartons', img: 'assets/Serving Tray Medium.png', art: 'tray', badge: '', tint: '#ea580c', tag: 'Best Seller', rating: 4.8, orders: 245, name: 'Serving Tray – Medium', desc: 'Standard medium-sized serving tray for conference rooms & pantries.', pack: 'Half Dozen / Carton' },
    { id: 'serving-tray-small', category: 'pantry', brand: '', packType: 'cartons', img: 'assets/Serving Tray Small.png', art: 'tray', badge: '', tint: '#d97706', tag: '', rating: 4.7, orders: 175, name: 'Serving Tray – Small', desc: 'Compact 2–4 cup serving tray for quick cabin tea/water service.', pack: 'Dozen / Carton' },
    { id: 'water-long-glass', category: 'pantry', brand: '', packType: 'cartons', img: 'assets/Standard Water Long Glass.png', art: 'glass', badge: '', tint: '#0284c7', tag: '', rating: 4.7, orders: 205, name: 'Standard Water Long Glass', desc: 'Crystal-clear tall drinking glasses for conference tables & guests.', pack: 'Set of 6 / Master Box' },
    { id: 'rice-wheat-container', category: 'pantry', brand: '', packType: 'units', img: 'assets/Transparent Rice Wheat Storage Container.png', art: 'container', badge: '', tint: '#64748b', tag: '', rating: 4.6, orders: 120, name: 'Transparent Rice Wheat Storage Container', desc: 'Airtight food-grade transparent plastic storage container for pantry grains.', pack: 'Unit / Wholesale Order' },
    { id: 'coaster-set', category: 'pantry', brand: '', packType: 'cartons', img: 'assets/Coaster Set for Tea Cup.png', art: 'coaster', badge: '', tint: '#7c3aed', tag: '', rating: 4.6, orders: 140, name: 'Coaster Set for Tea Cup', desc: 'Heat-resistant desk coaster sets to protect conference & office tables.', pack: 'Set of 6 / Bulk Boxes' },
    { id: 'tea-cup-plate', category: 'pantry', brand: '', packType: 'cartons', img: 'assets/Tea Cup & plate.png', art: 'cup', badge: '', tint: '#ea580c', tag: '', rating: 4.8, orders: 255, name: 'Tea Cup & Plate', desc: 'Executive ceramic/bone-china cup & saucer sets for office hospitality.', pack: 'Set of 6 / Master Box' },
    { id: 'tea-paper-cup', category: 'pantry', brand: '', packType: 'cartons', img: 'assets/Plain White Paper Tea Cups.png', art: 'papercup', badge: '', tint: '#16a34a', tag: 'Bulk Deal', rating: 4.9, orders: 510, name: 'Plain White Paper Tea Cups', desc: 'Food-grade disposable plain white hot beverage paper cups for offices & events.', pack: 'Sleeve of 50 / Box of 2000' }
  ];

  // App State
  const state = {
    category: 'all',
    search: '',
    brands: new Set(),
    packTypes: new Set(),
    tags: new Set(),
    minRating: 0,
    sort: 'featured',
    view: 'list'
  };

  let quoteList = JSON.parse(localStorage.getItem('shievai_quote_list') || '[]')
    .filter((item) => PRODUCTS.some((p) => p.id === item.id));
  let toastTimer = null;

  // DOM References
  const htmlEl = document.documentElement;
  const siteFavicon = document.getElementById('siteFavicon');
  const themeButtons = document.querySelectorAll('[data-theme-set]');
  const headerSearchForm = document.getElementById('headerSearchForm');
  const headerCategorySelect = document.getElementById('headerCategorySelect');
  const catalogSearch = document.getElementById('catalogSearch');
  const searchSuggestions = document.getElementById('searchSuggestions');
  const catalogGrid = document.getElementById('catalogGrid');
  const catalogEmpty = document.getElementById('catalogEmpty');
  const resultsSummary = document.getElementById('resultsSummary');
  const activeFiltersBar = document.getElementById('activeFiltersBar');
  const catalogSort = document.getElementById('catalogSort');
  const viewButtons = document.querySelectorAll('.view-btn');
  const filterTabs = document.querySelectorAll('.filter-tab');
  const sidebarDeptButtons = document.querySelectorAll('.dept-filter-btn');
  const subnavLinks = document.querySelectorAll('.subnav-link[data-dept-jump]');
  const brandCheckboxes = document.querySelectorAll('.brand-filter-cb');
  const packCheckboxes = document.querySelectorAll('.pack-filter-cb');
  const tagCheckboxes = document.querySelectorAll('.tag-filter-cb');
  const ratingFilterBtn = document.getElementById('ratingFilterBtn');
  const resetFiltersBtn = document.getElementById('resetFiltersBtn');
  const emptyResetBtn = document.getElementById('emptyResetBtn');

  // Quote Cart Drawer Elements
  const quoteCountEl = document.getElementById('quoteCount');
  const quoteDrawer = document.getElementById('quoteDrawer');
  const quoteDrawerBody = document.getElementById('quoteDrawerBody');
  const quoteSummaryStats = document.getElementById('quoteSummaryStats');
  const openQuoteDrawerBtn = document.getElementById('openQuoteDrawer');
  const closeQuoteDrawerBtn = document.getElementById('closeQuoteDrawer');
  const closeQuoteBackdrop = document.getElementById('closeQuoteBackdrop');
  const quoteWhatsAppBtn = document.getElementById('quoteWhatsAppBtn');
  const quoteEmailBtn = document.getElementById('quoteEmailBtn');
  const copyQuoteBtn = document.getElementById('copyQuoteBtn');
  const clearQuoteBtn = document.getElementById('clearQuoteBtn');

  // Department & Mobile Filter Drawers
  const deptDrawer = document.getElementById('deptDrawer');
  const openDeptDrawerBtn = document.getElementById('openDeptDrawer');
  const closeDeptDrawerBtn = document.getElementById('closeDeptDrawer');
  const closeDeptBackdrop = document.getElementById('closeDeptBackdrop');
  const filterSidebar = document.getElementById('filterSidebar');
  const sidebarBackdrop = document.getElementById('sidebarBackdrop');
  const openMobileFiltersBtn = document.getElementById('openMobileFilters');
  const closeMobileFiltersBtn = document.getElementById('closeMobileFilters');

  // Product Detail Modal
  const productModal = document.getElementById('productModal');
  const productModalBody = document.getElementById('productModalBody');
  const closeProductModalBtn = document.getElementById('closeProductModal');
  const closeModalBackdrop = document.getElementById('closeModalBackdrop');

  // Form & Misc
  const inquiryForm = document.getElementById('inquiryForm');
  const sendEmailBtn = document.getElementById('sendEmailBtn');
  const formStatus = document.getElementById('formStatus');
  const currentYearEl = document.getElementById('currentYear');
  const toastEl = document.getElementById('amzToast');

  if (currentYearEl) {
    currentYearEl.textContent = new Date().getFullYear();
  }

  // Toast helper
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 2400);
  }

  // =========================================================================
  // THEME MANAGEMENT (Always opens in Silver · Gold · Black Dark Theme by default)
  // =========================================================================
  const footerThemeToggle = document.getElementById('footerThemeToggle');
  const footerThemeLogo = document.getElementById('footerThemeLogo');

  function applyTheme(theme) {
    const normalized = theme === 'light' ? 'light' : 'dark';
    htmlEl.setAttribute('data-theme', normalized);
    const faviconPath =
      normalized === 'light'
        ? 'assets/SHIEVAI Icon Light.svg'
        : 'assets/SHIEVAI Icon Dark.svg';
    if (siteFavicon) {
      siteFavicon.href = faviconPath;
    }
    const siteAppleIcon = document.getElementById('siteAppleIcon');
    if (siteAppleIcon) {
      siteAppleIcon.href = faviconPath;
    }
    if (footerThemeLogo) {
      footerThemeLogo.src =
        normalized === 'light' ? 'assets/shievai light logo.png' : 'assets/shievai dark logo.png';
    }
    if (footerThemeToggle) {
      footerThemeToggle.title =
        normalized === 'light' ? 'Click to switch to Dark Theme' : 'Click to switch to Light Theme';
    }
    themeButtons.forEach((btn) => {
      const isActive = btn.dataset.themeSet === normalized;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });
  }

  applyTheme('dark');
  themeButtons.forEach((btn) => {
    btn.addEventListener('click', () => applyTheme(btn.dataset.themeSet));
  });

  if (footerThemeToggle) {
    footerThemeToggle.addEventListener('click', () => {
      const current = htmlEl.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      showToast(
        next === 'light'
          ? 'Switched to Light Theme (Orange · Black · White)'
          : 'Switched to Dark Theme (Silver · Gold · Black)'
      );
    });
  }

  // =========================================================================
  // HERO BANNER CAROUSEL (TRUE SWIPABLE TRACK: MOBILE TOUCH + LAPTOP TOUCHPAD + DRAG)
  // =========================================================================
  const heroSlides = document.querySelectorAll('.amz-hero-slide');
  const heroSlidesTrack = document.getElementById('heroSlides');
  const heroDots = document.querySelectorAll('.hero-dot');
  const heroPrev = document.getElementById('heroPrev');
  const heroNext = document.getElementById('heroNext');
  const heroCarousel = document.getElementById('heroCarousel');
  let activeSlide = 0;
  let slideInterval = null;

  function applyTrackOffset(dragPx = 0) {
    if (!heroSlidesTrack) return;
    heroSlidesTrack.style.transform =
      dragPx === 0
        ? `translate3d(-${activeSlide * 100}%, 0, 0)`
        : `translate3d(calc(-${activeSlide * 100}% + ${dragPx}px), 0, 0)`;
  }

  function showSlide(index) {
    activeSlide = (index + heroSlides.length) % heroSlides.length;
    heroSlides.forEach((s, i) => {
      const isActive = i === activeSlide;
      s.classList.toggle('active', isActive);
      s.setAttribute('aria-hidden', String(!isActive));
    });
    heroDots.forEach((d, i) => d.classList.toggle('active', i === activeSlide));
    applyTrackOffset(0);
  }

  function startCarousel() {
    stopCarousel();
    slideInterval = setInterval(() => showSlide(activeSlide + 1), 5500);
  }

  function stopCarousel() {
    if (slideInterval) clearInterval(slideInterval);
  }

  showSlide(0);

  if (heroPrev) heroPrev.addEventListener('click', () => { showSlide(activeSlide - 1); startCarousel(); });
  if (heroNext) heroNext.addEventListener('click', () => { showSlide(activeSlide + 1); startCarousel(); });
  heroDots.forEach((dot) => {
    dot.addEventListener('click', () => {
      showSlide(Number(dot.dataset.slideTo));
      startCarousel();
    });
  });

  if (heroCarousel) {
    let heroVisible = true;
    heroCarousel.addEventListener('mouseenter', stopCarousel);
    heroCarousel.addEventListener('mouseleave', () => {
      if (heroVisible) startCarousel();
    });

    // 1. Mobile Finger Swipe (1:1 live horizontal slide tracking)
    let touchStartX = 0;
    let touchStartY = 0;
    let touchDeltaX = 0;
    let touchStartTime = 0;
    let swipeAxis = null; // 'x' | 'y' | null

    heroCarousel.addEventListener(
      'touchstart',
      (e) => {
        if (e.touches.length !== 1) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        touchDeltaX = 0;
        touchStartTime = Date.now();
        swipeAxis = null;
        stopCarousel();
      },
      { passive: true }
    );

    heroCarousel.addEventListener(
      'touchmove',
      (e) => {
        if (e.touches.length !== 1) return;
        const dx = e.touches[0].clientX - touchStartX;
        const dy = e.touches[0].clientY - touchStartY;

        if (!swipeAxis) {
          if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
          swipeAxis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
        }

        if (swipeAxis === 'x') {
          touchDeltaX = dx;
          // Gentle edge resistance on first/last slide while still allowing wrap swipe
          const atEdge =
            (activeSlide === 0 && dx > 0) ||
            (activeSlide === heroSlides.length - 1 && dx < 0);
          const visualDx = atEdge ? dx * 0.35 : dx;
          if (heroSlidesTrack) {
            heroSlidesTrack.classList.add('is-dragging');
            applyTrackOffset(visualDx);
          }
        }
      },
      { passive: true }
    );

    function finishHeroSwipe() {
      if (heroSlidesTrack) {
        heroSlidesTrack.classList.remove('is-dragging');
      }
      if (swipeAxis === 'x') {
        const elapsed = Date.now() - touchStartTime;
        const width = heroCarousel.clientWidth || 360;
        const passedDistance = Math.abs(touchDeltaX) >= Math.min(70, width * 0.16);
        const passedFlick = Math.abs(touchDeltaX) >= 24 && elapsed < 280;
        if (passedDistance || passedFlick) {
          if (touchDeltaX < 0) showSlide(activeSlide + 1);
          else showSlide(activeSlide - 1);
        } else {
          applyTrackOffset(0);
        }
      }
      swipeAxis = null;
      touchDeltaX = 0;
      if (heroVisible) startCarousel();
    }

    heroCarousel.addEventListener('touchend', finishHeroSwipe, { passive: true });
    heroCarousel.addEventListener('touchcancel', finishHeroSwipe, { passive: true });

    // 2. Laptop Touchpad Two-Finger Horizontal Swipe Support
    let padDeltaX = 0;
    let padResetTimer = null;
    let padLocked = false;
    let padUnlockTimer = null;

    heroCarousel.addEventListener(
      'wheel',
      (e) => {
        // Only intercept clearly horizontal touchpad swipes; never block vertical scrolling
        if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 3) return;
        e.preventDefault();

        clearTimeout(padResetTimer);
        padResetTimer = setTimeout(() => {
          padDeltaX = 0;
        }, 160);

        if (padLocked) return;

        padDeltaX += e.deltaX;
        if (Math.abs(padDeltaX) >= 36) {
          stopCarousel();
          if (padDeltaX > 0) showSlide(activeSlide + 1);
          else showSlide(activeSlide - 1);
          padDeltaX = 0;
          padLocked = true;
          clearTimeout(padUnlockTimer);
          padUnlockTimer = setTimeout(() => {
            padLocked = false;
            if (heroVisible) startCarousel();
          }, 600);
        }
      },
      { passive: false }
    );

    // 3. Desktop Mouse Click-and-Drag Support
    let mouseDown = false;
    let mouseStartX = 0;
    let mouseDeltaX = 0;
    let mouseMoved = false;

    heroCarousel.addEventListener('mousedown', (e) => {
      if (e.button !== 0) return;
      if (e.target.closest('button, a')) return;
      mouseDown = true;
      mouseStartX = e.clientX;
      mouseDeltaX = 0;
      mouseMoved = false;
      stopCarousel();
      heroCarousel.classList.add('is-grabbing');
      if (heroSlidesTrack) heroSlidesTrack.classList.add('is-dragging');
    });

    window.addEventListener('mousemove', (e) => {
      if (!mouseDown) return;
      const dx = e.clientX - mouseStartX;
      if (Math.abs(dx) > 5) mouseMoved = true;
      mouseDeltaX = dx;
      const atEdge =
        (activeSlide === 0 && dx > 0) ||
        (activeSlide === heroSlides.length - 1 && dx < 0);
      applyTrackOffset(atEdge ? dx * 0.35 : dx);
    });

    function finishMouseDrag() {
      if (!mouseDown) return;
      mouseDown = false;
      heroCarousel.classList.remove('is-grabbing');
      if (heroSlidesTrack) heroSlidesTrack.classList.remove('is-dragging');
      if (mouseMoved && Math.abs(mouseDeltaX) >= 55) {
        if (mouseDeltaX < 0) showSlide(activeSlide + 1);
        else showSlide(activeSlide - 1);
      } else {
        applyTrackOffset(0);
      }
      mouseDeltaX = 0;
      if (heroVisible) startCarousel();
    }

    window.addEventListener('mouseup', finishMouseDrag);

    if ('IntersectionObserver' in window) {
      const heroObs = new IntersectionObserver(
        (entries) => {
          heroVisible = entries[0].isIntersecting;
          if (heroVisible) startCarousel();
          else stopCarousel();
        },
        { threshold: 0.1 }
      );
      heroObs.observe(heroCarousel);
    } else {
      startCarousel();
    }
  }

  // =========================================================================
  // RENDER QUAD SHOWCASE CARDS & HORIZONTAL PRODUCT SHELVES
  // =========================================================================
  function renderQuadGroup(containerId, productIds) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = productIds
      .map((id) => {
        const p = PRODUCTS.find((item) => item.id === id);
        if (!p) return '';
        return `
          <button type="button" class="amz-quad-tile" data-open-pdp="${p.id}">
            <div class="amz-quad-tile-img ${p.img ? 'has-photo' : ''}">${getProductVisual(p)}</div>
            <span>${p.name}</span>
          </button>
        `;
      })
      .join('');
  }

  function renderShelf(containerId, products) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = products
      .map((p) => {
        const inQuote = quoteList.find((q) => q.id === p.id);
        return `
          <article class="amz-shelf-card">
            <div>
              <div class="amz-shelf-thumb ${p.img ? 'has-photo' : ''}" data-open-pdp="${p.id}">
                ${getBadgeHtml(p.tag)}
                ${getProductVisual(p)}
              </div>
              <div class="amz-shelf-title" data-open-pdp="${p.id}">${p.name}</div>
              <div class="amz-rating-row">
                <span class="amz-stars">${renderStars(p.rating)}</span>
                <span class="amz-orders-count">${p.orders}+</span>
              </div>
              <div class="amz-shelf-pack">${p.pack}</div>
            </div>
            <div class="amz-action-slot" data-action-slot="${p.id}">
              ${renderActionControl(p.id, inQuote)}
            </div>
          </article>
        `;
      })
      .join('');
  }

  function renderShelves() {
    const officePantry = PRODUCTS.filter(
      (p) => p.category === 'stationery' || p.category === 'pantry'
    );
    renderShelf('pantryShelfTrack', officePantry);
  }

  // Shelf Scroll Buttons
  document.querySelectorAll('.shelf-scroll-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.shelfTarget);
      if (!target) return;
      const dir = Number(btn.dataset.dir) || 1;
      target.scrollBy({ left: dir * 480, behavior: 'smooth' });
    });
  });

  // =========================================================================
  // HELPER RENDERERS (STARS, BADGES, INLINE STEPPER)
  // =========================================================================
  function renderStars(rating) {
    const full = Math.floor(rating);
    const empty = 5 - full;
    return '&#9733;'.repeat(full) + '&#9734;'.repeat(empty);
  }

  function getBadgeHtml(tag) {
    if (!tag) return '';
    if (tag === 'Bulk Deal') {
      return '<span class="amz-badge-ribbon badge-deal">Bulk Deal</span>';
    }
    return '';
  }

  function renderActionControl(productId, inQuote) {
    if (inQuote) {
      return `
        <div class="amz-inline-stepper">
          <button type="button" class="amz-stepper-btn" data-qty-action="dec" data-id="${productId}" aria-label="Decrease quantity">&minus;</button>
          <span class="amz-stepper-val">${inQuote.qty} in Quote</span>
          <button type="button" class="amz-stepper-btn" data-qty-action="inc" data-id="${productId}" aria-label="Increase quantity">+</button>
        </div>
      `;
    }
    return `
      <button type="button" class="amz-add-btn" data-add-id="${productId}">
        + Add to Quote Cart
      </button>
    `;
  }

  // =========================================================================
  // FILTERING, SORTING & MAIN PRODUCT CATALOG RENDER
  // =========================================================================
  function getFilteredProducts() {
    const query = state.search.trim().toLowerCase();

    const filtered = PRODUCTS.filter((p) => {
      if (state.category !== 'all' && p.category !== state.category) return false;

      if (query) {
        const hay = `${p.name} ${p.desc} ${p.pack} ${p.brand} ${CATEGORY_LABELS[p.category]}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }

      if (state.brands.size > 0 && !state.brands.has(p.brand)) return false;
      if (state.packTypes.size > 0 && !state.packTypes.has(p.packType)) return false;
      if (state.tags.size > 0 && !state.tags.has(p.tag)) return false;
      if (state.minRating > 0 && p.rating < state.minRating) return false;

      return true;
    });

    // Sorting
    if (state.sort === 'popular') {
      filtered.sort((a, b) => b.orders - a.orders);
    } else if (state.sort === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating || b.orders - a.orders);
    } else if (state.sort === 'name-asc') {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    } else if (state.sort === 'name-desc') {
      filtered.sort((a, b) => b.name.localeCompare(a.name));
    }

    return filtered;
  }

  function renderActiveFilterChips() {
    const chips = [];
    if (state.category !== 'all') {
      chips.push({ label: `Department: ${CATEGORY_LABELS[state.category]}`, clear: () => setCategory('all') });
    }
    if (state.search.trim()) {
      chips.push({ label: `Search: "${state.search.trim()}"`, clear: () => { state.search = ''; catalogSearch.value = ''; renderCatalog(); } });
    }
    state.tags.forEach((t) => {
      chips.push({ label: `Badge: ${t}`, clear: () => { state.tags.delete(t); syncFilterInputs(); renderCatalog(); } });
    });
    state.brands.forEach((b) => {
      chips.push({ label: `Brand: ${b}`, clear: () => { state.brands.delete(b); syncFilterInputs(); renderCatalog(); } });
    });
    state.packTypes.forEach((pt) => {
      const labels = { cans: '5L Cans & Refills', cartons: 'Cartons & Boxes', bundles: 'Dozen & Bundles', units: 'Institutional Units' };
      chips.push({ label: `Pack: ${labels[pt] || pt}`, clear: () => { state.packTypes.delete(pt); syncFilterInputs(); renderCatalog(); } });
    });
    if (state.minRating > 0) {
      chips.push({ label: 'Rating: 4.7★ & Up', clear: () => { state.minRating = 0; syncFilterInputs(); renderCatalog(); } });
    }

    if (chips.length === 0) {
      activeFiltersBar.hidden = true;
      activeFiltersBar.innerHTML = '';
      return;
    }

    activeFiltersBar.hidden = false;
    activeFiltersBar.innerHTML = '';
    chips.forEach((chip) => {
      const span = document.createElement('span');
      span.className = 'amz-filter-chip';
      span.innerHTML = `${chip.label} <button type="button" aria-label="Remove filter">&times;</button>`;
      span.querySelector('button').addEventListener('click', () => {
        chip.clear();
        scrollToCatalogStart();
      });
      activeFiltersBar.appendChild(span);
    });
  }

  function renderCatalog() {
    const filtered = getFilteredProducts();
    const catLabel = CATEGORY_LABELS[state.category] || 'All Departments';

    if (resultsSummary) {
      const searchPart = state.search.trim() ? ` for <strong>"${escapeHtml(state.search.trim())}"</strong>` : '';
      resultsSummary.innerHTML = `Showing wholesale products in <strong>${catLabel}</strong>${searchPart}`;
    }

    renderActiveFilterChips();
    catalogGrid.classList.toggle('list-view', state.view === 'list');

    if (filtered.length === 0) {
      catalogGrid.innerHTML = '';
      catalogEmpty.hidden = false;
      return;
    }

    catalogEmpty.hidden = true;
    catalogGrid.innerHTML = filtered
      .map((product) => {
        const inQuote = quoteList.find((item) => item.id === product.id);
        const visual = getProductVisual(product);
        const deptName = CATEGORY_LABELS[product.category] || product.category;
        const waDirectText = encodeURIComponent(
          `Hello SHIEVAI Enterprises, please share bulk wholesale pricing for: ${product.name} (${product.pack}).`
        );

        return `
          <article class="amz-product-card">
            ${getBadgeHtml(product.tag)}
            <div class="amz-card-stage ${product.img ? 'has-photo' : ''}" data-open-pdp="${product.id}">
              ${visual}
              <button type="button" class="amz-quick-view-pill" data-open-pdp="${product.id}">Quick View</button>
            </div>
            <div class="amz-card-body">
              <div class="amz-card-info">
                <div class="amz-card-brand-row">
                  ${product.brand ? `<span class="amz-card-brand">${product.brand}</span>` : ''}
                  <span class="amz-card-cat-mini">${deptName}</span>
                </div>
                <h3 class="amz-card-title" data-open-pdp="${product.id}">${product.name}</h3>
                <div class="amz-rating-row">
                  <span class="amz-stars">${renderStars(product.rating)}</span>
                  <span class="amz-rating-num">${product.rating.toFixed(1)}</span>
                  <span class="amz-orders-count">(${product.orders}+ bulk orders)</span>
                </div>
                <p class="amz-card-desc">${product.desc}</p>
                <div class="amz-price-block">
                  <div class="amz-pack-info">Pack: <strong>${product.pack}</strong></div>
                </div>
              </div>
              <div class="amz-card-actions">
                <div class="amz-action-slot" data-action-slot="${product.id}">
                  ${renderActionControl(product.id, inQuote)}
                </div>
                <div class="amz-card-sub-actions">
                  <button type="button" class="amz-text-action" data-open-pdp="${product.id}">View Details</button>
                  <a href="https://wa.me/${WHATSAPP_NUMBER}?text=${waDirectText}" target="_blank" rel="noopener" class="amz-text-action">WhatsApp Quote &rarr;</a>
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  // =========================================================================
  // DEPARTMENT & FILTER SYNCING
  // =========================================================================
  function setCategory(cat, scrollToCatalog = false) {
    state.category = cat || 'all';
    if (headerCategorySelect) headerCategorySelect.value = state.category;

    filterTabs.forEach((tab) => {
      const isActive = tab.dataset.category === state.category;
      tab.classList.toggle('active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
    });

    sidebarDeptButtons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.category === state.category);
    });

    subnavLinks.forEach((link) => {
      link.classList.toggle('active', link.dataset.deptJump === state.category);
    });

    renderCatalog();
    if (scrollToCatalog) {
      scrollToCatalogStart();
    }
  }

  function getCatalogTopY() {
    const catalogEl = document.getElementById('catalog');
    if (!catalogEl) return 0;
    const headerEl = document.getElementById('siteHeader');
    const headerOffset = headerEl ? headerEl.getBoundingClientRect().height + 14 : 112;
    return Math.max(0, catalogEl.getBoundingClientRect().top + window.scrollY - headerOffset);
  }

  function scrollToCatalogStart() {
    const catalogTop = getCatalogTopY();
    if (window.scrollY > catalogTop + 16) {
      // Already scrolled down inside catalog: jump cleanly to product #1 with zero footer flash
      window.scrollTo({ top: catalogTop, behavior: 'instant' });
    } else if (window.scrollY < catalogTop - 16) {
      // Above catalog (hero/subnav): glide smoothly down to product #1
      requestAnimationFrame(() => {
        scrollToAnchorTarget('#catalog');
      });
    }
  }

  function syncFilterInputs() {
    brandCheckboxes.forEach((cb) => (cb.checked = state.brands.has(cb.value)));
    packCheckboxes.forEach((cb) => (cb.checked = state.packTypes.has(cb.value)));
    tagCheckboxes.forEach((cb) => (cb.checked = state.tags.has(cb.value)));
    if (ratingFilterBtn) {
      ratingFilterBtn.classList.toggle('active', state.minRating > 0);
    }
  }

  function resetAllFilters() {
    state.category = 'all';
    state.search = '';
    state.brands.clear();
    state.packTypes.clear();
    state.tags.clear();
    state.minRating = 0;
    state.sort = 'featured';
    if (catalogSearch) catalogSearch.value = '';
    if (headerCategorySelect) headerCategorySelect.value = 'all';
    if (catalogSort) catalogSort.value = 'featured';
    syncFilterInputs();
    setCategory('all', true);
  }

  // Bind Department Triggers Everywhere
  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => setCategory(tab.dataset.category, true));
  });

  sidebarDeptButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      setCategory(btn.dataset.category, true);
      closeMobileFilters();
    });
  });

  document.querySelectorAll('[data-dept-jump]').forEach((el) => {
    el.addEventListener('click', () => {
      setCategory(el.dataset.deptJump, true);
      toggleDeptDrawer(false);
    });
  });

  const bestSellersJump = document.getElementById('bestSellersJump');
  if (bestSellersJump) {
    bestSellersJump.addEventListener('click', () => {
      state.tags.clear();
      state.tags.add('Best Seller');
      syncFilterInputs();
      setCategory('all', true);
    });
  }

  // Checkbox & Rating Filters
  brandCheckboxes.forEach((cb) => {
    cb.addEventListener('change', () => {
      if (cb.checked) state.brands.add(cb.value);
      else state.brands.delete(cb.value);
      renderCatalog();
      scrollToCatalogStart();
    });
  });

  packCheckboxes.forEach((cb) => {
    cb.addEventListener('change', () => {
      if (cb.checked) state.packTypes.add(cb.value);
      else state.packTypes.delete(cb.value);
      renderCatalog();
      scrollToCatalogStart();
    });
  });

  tagCheckboxes.forEach((cb) => {
    cb.addEventListener('change', () => {
      if (cb.checked) state.tags.add(cb.value);
      else state.tags.delete(cb.value);
      renderCatalog();
      scrollToCatalogStart();
    });
  });

  if (ratingFilterBtn) {
    ratingFilterBtn.addEventListener('click', () => {
      state.minRating = state.minRating > 0 ? 0 : 4.7;
      syncFilterInputs();
      renderCatalog();
      scrollToCatalogStart();
    });
  }

  if (resetFiltersBtn) resetFiltersBtn.addEventListener('click', resetAllFilters);
  if (emptyResetBtn) emptyResetBtn.addEventListener('click', resetAllFilters);

  // Sort & View Switcher
  if (catalogSort) {
    catalogSort.addEventListener('change', (e) => {
      state.sort = e.target.value;
      renderCatalog();
      scrollToCatalogStart();
    });
  }

  viewButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.view = btn.dataset.view;
      viewButtons.forEach((b) => b.classList.toggle('active', b === btn));
      renderCatalog();
      scrollToCatalogStart();
    });
  });

  // =========================================================================
  // AMAZON-STYLE SEARCH BAR WITH LIVE SUGGESTIONS
  // =========================================================================
  function renderSearchSuggestions(query) {
    const q = query.trim().toLowerCase();
    if (!q) {
      searchSuggestions.hidden = true;
      searchSuggestions.innerHTML = '';
      return;
    }

    const matches = PRODUCTS.filter(
      (p) =>
        (state.category === 'all' || p.category === state.category) &&
        (p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.desc.toLowerCase().includes(q))
    ).slice(0, 8);

    if (matches.length === 0) {
      searchSuggestions.hidden = true;
      return;
    }

    searchSuggestions.innerHTML = matches
      .map(
        (p) => `
        <button type="button" class="amz-suggestion-item" data-suggest-id="${p.id}">
          <span><strong>${p.name}</strong></span>
          <span class="amz-suggestion-cat">${CATEGORY_LABELS[p.category]}</span>
        </button>
      `
      )
      .join('');
    searchSuggestions.hidden = false;
  }

  if (catalogSearch) {
    let searchCatalogTimer = null;
    let searchSuggestTimer = null;
    catalogSearch.addEventListener('input', (e) => {
      state.search = e.target.value;
      clearTimeout(searchSuggestTimer);
      clearTimeout(searchCatalogTimer);
      searchSuggestTimer = setTimeout(() => renderSearchSuggestions(state.search), 70);
      searchCatalogTimer = setTimeout(() => renderCatalog(), 120);
    });

    catalogSearch.addEventListener('focus', () => {
      if (state.search.trim()) renderSearchSuggestions(state.search);
    });
  }

  if (searchSuggestions) {
    searchSuggestions.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-suggest-id]');
      if (!btn) return;
      searchSuggestions.hidden = true;
      openProductModal(btn.dataset.suggestId);
    });
  }

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.amz-search-form') && searchSuggestions) {
      searchSuggestions.hidden = true;
    }
  });

  if (headerCategorySelect) {
    headerCategorySelect.addEventListener('change', (e) => {
      setCategory(e.target.value, true);
    });
  }

  if (headerSearchForm) {
    headerSearchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (searchSuggestions) searchSuggestions.hidden = true;
      state.search = catalogSearch.value;
      renderCatalog();
      scrollToCatalogStart();
    });
  }

  // =========================================================================
  // PRODUCT DETAIL QUICK-VIEW MODAL (AMAZON BUY BOX EXPERIENCE)
  // =========================================================================
  function openProductModal(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    const deptLabel = CATEGORY_LABELS[product.category] || product.category;
    const related = PRODUCTS.filter(
      (p) => p.category === product.category && p.id !== product.id
    ).slice(0, 4);

    const buildSingleWaUrl = (qty) =>
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        `Hello SHIEVAI Enterprises,\n\nI would like a wholesale quote for:\n• ${product.name}\n• Pack: ${product.pack}\n• Quantity: ${qty} pack(s)/carton(s)\n\nPlease share your best B2B rate.`
      )}`;

    productModalBody.innerHTML = `
      <div class="amz-pdp-grid">
        <div class="amz-pdp-stage ${product.img ? 'has-photo' : ''}">
          ${getBadgeHtml(product.tag)}
          ${getProductVisual(product)}
        </div>

        <div class="amz-pdp-info">
          ${product.brand ? `<span class="amz-pdp-brand-link">Brand: ${product.brand}</span>` : ''}
          <h2 class="amz-pdp-title" id="modalProductTitle">${product.name}</h2>
          <div class="amz-rating-row">
            <span class="amz-stars">${renderStars(product.rating)}</span>
            <span class="amz-rating-num">${product.rating.toFixed(1)} out of 5</span>
            <span class="amz-orders-count">${product.orders}+ verified B2B orders</span>
          </div>

          <div class="amz-pdp-divider"></div>

          <dl class="amz-pdp-specs">
            <dt>Department</dt><dd>${deptLabel}</dd>
            <dt>Wholesale Pack</dt><dd>${product.pack}</dd>
            <dt>Supply Grade</dt><dd>Commercial / Institutional Bulk Stock</dd>
            <dt>Dispatch Hub</dt><dd>Mahuli Jahagir, Amravati (444901)</dd>
            <dt>Supplier</dt><dd>SHIEVAI Enterprises (Pushpak Lawhale)</dd>
          </dl>

          <div class="amz-pdp-about">
            <h4>About this wholesale item</h4>
            <ul>
              <li>${product.desc}</li>
              <li>Available in wholesale cartons, bundles, and monthly institutional supply contracts.</li>
              <li>Direct B2B pricing with GST billing and reliable regional delivery from Amravati.</li>
              <li>Add to your Quote Cart to combine with other housekeeping &amp; stationery supplies in one inquiry.</li>
            </ul>
          </div>
        </div>

        <div class="amz-buy-box">
          <div class="amz-buy-meta">
            Pack: <strong>${product.pack}</strong><br/>
            Ships from: <strong>SHIEVAI Enterprises, Amravati</strong><br/>
            Direct Desk: <strong>+91 7507512185</strong>
          </div>

          <div class="amz-buy-qty-row">
            <label for="modalQtySelect">Bulk Quantity:</label>
            <select id="modalQtySelect">
              <option value="1">1 Pack / Carton</option>
              <option value="2">2 Packs / Cartons</option>
              <option value="5" selected>5 Packs / Cartons</option>
              <option value="10">10 Packs / Cartons</option>
              <option value="20">20 Packs / Cartons</option>
              <option value="50">50+ Institutional Bulk</option>
            </select>
          </div>

          <button type="button" class="amz-btn amz-btn-primary amz-btn-full" id="modalAddCartBtn" data-id="${product.id}">
            Add to Quote Cart
          </button>

          <a href="${buildSingleWaUrl(5)}" id="modalWaQuoteLink" target="_blank" rel="noopener" class="amz-btn amz-btn-orange amz-btn-full">
            Instant WhatsApp Quote
          </a>

          <a href="tel:+917507512185" class="amz-btn amz-btn-secondary amz-btn-full">
            Call for Rate Card
          </a>
        </div>
      </div>

      ${
        related.length > 0
          ? `
        <div class="amz-pdp-related">
          <h4>Related Wholesale Products in ${deptLabel}</h4>
          <div class="amz-related-grid">
            ${related
              .map(
                (rel) => `
              <button type="button" class="amz-related-mini" data-open-pdp="${rel.id}">
                <div class="amz-related-mini-thumb ${rel.img ? 'has-photo' : ''}">${getProductVisual(rel)}</div>
                <strong>${rel.name}</strong>
              </button>
            `
              )
              .join('')}
          </div>
        </div>
      `
          : ''
      }
    `;

    const modalAddBtn = document.getElementById('modalAddCartBtn');
    const modalQtySelect = document.getElementById('modalQtySelect');
    const modalWaQuoteLink = document.getElementById('modalWaQuoteLink');
    if (modalQtySelect && modalWaQuoteLink) {
      modalQtySelect.addEventListener('change', () => {
        modalWaQuoteLink.href = buildSingleWaUrl(Number(modalQtySelect.value) || 1);
      });
    }
    if (modalAddBtn && modalQtySelect) {
      modalAddBtn.addEventListener('click', () => {
        const qty = Number(modalQtySelect.value) || 1;
        addToQuote(product.id, qty);
        closeProductModal();
        showToast(`Added ${qty} × ${product.name} to Quote Cart`);
      });
    }

    productModal.classList.add('open');
    productModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeProductModal() {
    productModal.classList.remove('open');
    productModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (closeProductModalBtn) closeProductModalBtn.addEventListener('click', closeProductModal);
  if (closeModalBackdrop) closeModalBackdrop.addEventListener('click', closeProductModal);

  // =========================================================================
  // QUOTE CART LOGIC
  // =========================================================================
  function saveQuoteList() {
    localStorage.setItem('shievai_quote_list', JSON.stringify(quoteList));
  }

  function addToQuote(productId, qtyToAdd = 1) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    const existing = quoteList.find((item) => item.id === productId);
    if (existing) {
      existing.qty += qtyToAdd;
    } else {
      quoteList.push({
        id: product.id,
        name: product.name,
        pack: product.pack,
        qty: qtyToAdd
      });
    }
    saveQuoteList();
    updateQuoteUI();
  }

  function adjustQuoteQty(productId, delta) {
    const idx = quoteList.findIndex((i) => i.id === productId);
    if (idx === -1) return;
    quoteList[idx].qty += delta;
    if (quoteList[idx].qty <= 0) {
      quoteList.splice(idx, 1);
    }
    saveQuoteList();
    updateQuoteUI();
  }

  function removeFromQuote(productId) {
    quoteList = quoteList.filter((i) => i.id !== productId);
    saveQuoteList();
    updateQuoteUI();
  }

  function syncActionControls() {
    const quoteMap = new Map(quoteList.map((item) => [item.id, item]));
    document.querySelectorAll('[data-action-slot]').forEach((slot) => {
      const id = slot.dataset.actionSlot;
      slot.innerHTML = renderActionControl(id, quoteMap.get(id));
    });
  }

  function updateQuoteUI(fullRender = false) {
    const totalPacks = quoteList.reduce((sum, item) => sum + item.qty, 0);
    if (quoteCountEl) quoteCountEl.textContent = String(totalPacks);
    if (quoteSummaryStats) {
      quoteSummaryStats.textContent = `${quoteList.length} product${quoteList.length === 1 ? '' : 's'} • ${totalPacks} pack${totalPacks === 1 ? '' : 's'}`;
    }

    if (quoteList.length === 0) {
      quoteDrawerBody.innerHTML =
        '<div class="quote-empty">Your bulk quote cart is currently empty.<br/><br/>Click <strong>+ Add to Quote Cart</strong> on any product to build your wholesale inquiry.</div>';
    } else {
      quoteDrawerBody.innerHTML = quoteList
        .map((item) => {
          const prod = PRODUCTS.find((p) => p.id === item.id);
          const thumb = prod ? getProductVisual(prod) : '';
          return `
            <div class="quote-item">
              <div class="quote-item-thumb ${prod && prod.img ? 'has-photo' : ''}">${thumb}</div>
              <div class="quote-item-info">
                <h4>${item.name}</h4>
                <span class="quote-item-pack">${item.pack}</span>
                <div class="quote-item-controls">
                  <div class="quote-qty">
                    <button type="button" class="qty-btn" data-qty-action="dec" data-id="${item.id}" aria-label="Decrease quantity">&minus;</button>
                    <span><strong>${item.qty}</strong></span>
                    <button type="button" class="qty-btn" data-qty-action="inc" data-id="${item.id}" aria-label="Increase quantity">+</button>
                  </div>
                  <button type="button" class="quote-delete-btn" data-delete-id="${item.id}">Delete</button>
                </div>
              </div>
            </div>
          `;
        })
        .join('');
    }

    if (fullRender) {
      renderCatalog();
      renderShelves();
    } else {
      syncActionControls();
    }
  }

  // Global Delegated Clicks for Add-to-Cart, Inline Steppers, and Quick View Modal
  document.addEventListener('click', (e) => {
    const addBtn = e.target.closest('[data-add-id]');
    if (addBtn) {
      const id = addBtn.dataset.addId;
      const prod = PRODUCTS.find((p) => p.id === id);
      addToQuote(id, 1);
      if (prod) showToast(`Added "${prod.name}" to Quote Cart`);
      return;
    }

    const stepBtn = e.target.closest('[data-qty-action]');
    if (stepBtn) {
      const { id, qtyAction } = stepBtn.dataset;
      adjustQuoteQty(id, qtyAction === 'inc' ? 1 : -1);
      return;
    }

    const delBtn = e.target.closest('[data-delete-id]');
    if (delBtn) {
      removeFromQuote(delBtn.dataset.deleteId);
      showToast('Item removed from Quote Cart');
      return;
    }

    const pdpTrigger = e.target.closest('[data-open-pdp]');
    if (pdpTrigger) {
      openProductModal(pdpTrigger.dataset.openPdp);
    }
  });

  // Drawers Open/Close Helpers
  function toggleQuoteDrawer(open) {
    quoteDrawer.classList.toggle('open', open);
    quoteDrawer.setAttribute('aria-hidden', String(!open));
  }

  function toggleDeptDrawer(open) {
    deptDrawer.classList.toggle('open', open);
    deptDrawer.setAttribute('aria-hidden', String(!open));
  }

  function openMobileFilters() {
    filterSidebar.classList.add('mobile-open');
    sidebarBackdrop.classList.add('open');
  }

  function closeMobileFilters() {
    filterSidebar.classList.remove('mobile-open');
    sidebarBackdrop.classList.remove('open');
  }

  if (openQuoteDrawerBtn) openQuoteDrawerBtn.addEventListener('click', () => toggleQuoteDrawer(true));
  if (closeQuoteDrawerBtn) closeQuoteDrawerBtn.addEventListener('click', () => toggleQuoteDrawer(false));
  if (closeQuoteBackdrop) closeQuoteBackdrop.addEventListener('click', () => toggleQuoteDrawer(false));

  if (openDeptDrawerBtn) openDeptDrawerBtn.addEventListener('click', () => toggleDeptDrawer(true));
  if (closeDeptDrawerBtn) closeDeptDrawerBtn.addEventListener('click', () => toggleDeptDrawer(false));
  if (closeDeptBackdrop) closeDeptBackdrop.addEventListener('click', () => toggleDeptDrawer(false));
  const deptContactLink = document.getElementById('deptContactLink');
  if (deptContactLink) deptContactLink.addEventListener('click', () => toggleDeptDrawer(false));

  if (openMobileFiltersBtn) openMobileFiltersBtn.addEventListener('click', openMobileFilters);
  if (closeMobileFiltersBtn) closeMobileFiltersBtn.addEventListener('click', closeMobileFilters);
  if (sidebarBackdrop) sidebarBackdrop.addEventListener('click', closeMobileFilters);

  // Why Institutions Choose Us Modal
  const whyUsModal = document.getElementById('whyUsModal');
  const openWhyUsTriggers = document.querySelectorAll('[data-open-whyus]');
  const closeWhyUsModalBtn = document.getElementById('closeWhyUsModal');
  const closeWhyUsBackdrop = document.getElementById('closeWhyUsBackdrop');

  function toggleWhyUsModal(open) {
    if (!whyUsModal) return;
    whyUsModal.classList.toggle('open', open);
    whyUsModal.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  openWhyUsTriggers.forEach((btn) => {
    btn.addEventListener('click', () => toggleWhyUsModal(true));
  });
  if (closeWhyUsModalBtn) closeWhyUsModalBtn.addEventListener('click', () => toggleWhyUsModal(false));
  if (closeWhyUsBackdrop) closeWhyUsBackdrop.addEventListener('click', () => toggleWhyUsModal(false));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProductModal();
      toggleWhyUsModal(false);
      toggleQuoteDrawer(false);
      toggleDeptDrawer(false);
      closeMobileFilters();
    }
  });

  // Quote Cart Submission & Copy
  function buildQuoteSummaryText() {
    if (quoteList.length === 0) {
      return 'Hello SHIEVAI Enterprises, I would like to request your wholesale catalog and bulk price list.';
    }
    const lines = quoteList.map(
      (item, idx) => `${idx + 1}. ${item.name} (${item.pack}) — Qty: ${item.qty} pack/carton`
    );
    return `Hello SHIEVAI Enterprises,\n\nPlease share wholesale pricing for the following items:\n\n${lines.join('\n')}\n\nThank you!`;
  }

  if (quoteWhatsAppBtn) {
    quoteWhatsAppBtn.addEventListener('click', () => {
      const text = encodeURIComponent(buildQuoteSummaryText());
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank', 'noopener');
    });
  }

  if (quoteEmailBtn) {
    quoteEmailBtn.addEventListener('click', () => {
      const subject = encodeURIComponent('Wholesale Quote Request — SHIEVAI Enterprises');
      const body = encodeURIComponent(buildQuoteSummaryText());
      window.location.href = `mailto:${BUSINESS_EMAIL}?subject=${subject}&body=${body}`;
    });
  }

  if (copyQuoteBtn) {
    copyQuoteBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(buildQuoteSummaryText());
        showToast('Quote list copied to clipboard!');
      } catch {
        showToast('Unable to copy automatically — please use WhatsApp or Email.');
      }
    });
  }

  if (clearQuoteBtn) {
    clearQuoteBtn.addEventListener('click', () => {
      quoteList = [];
      saveQuoteList();
      updateQuoteUI();
      showToast('Quote Cart cleared');
    });
  }

  // =========================================================================
  // CONTACT FORM SUBMISSION
  // =========================================================================
  function getFormMessage() {
    const name = document.getElementById('buyerName').value.trim();
    const business = document.getElementById('businessName').value.trim();
    const phone = document.getElementById('buyerPhone').value.trim();
    const category = document.getElementById('buyerCategory').value;
    const message = document.getElementById('buyerMessage').value.trim();

    if (!name || !phone || !message) {
      formStatus.textContent = 'Please fill in your name, phone number, and product requirement.';
      return null;
    }

    formStatus.textContent = '';
    return (
      `Hello SHIEVAI Enterprises,\n\n` +
      `Name: ${name}\n` +
      (business ? `Business/Org: ${business}\n` : '') +
      `Phone: ${phone}\n` +
      `Category: ${category}\n\n` +
      `Requirement:\n${message}`
    );
  }

  if (inquiryForm) {
    inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = getFormMessage();
      if (!text) return;
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
      formStatus.textContent = 'Opening WhatsApp with your wholesale inquiry...';
    });
  }

  if (sendEmailBtn) {
    sendEmailBtn.addEventListener('click', () => {
      const text = getFormMessage();
      if (!text) return;
      const subject = encodeURIComponent('Wholesale Inquiry — www.shievai.com');
      window.location.href = `mailto:${BUSINESS_EMAIL}?subject=${subject}&body=${encodeURIComponent(text)}`;
      formStatus.textContent = 'Opening your email app with your wholesale inquiry...';
    });
  }

  // =========================================================================
  // NATIVE HARDWARE-ACCELERATED SCROLLING & RELIABLE IN-PAGE ANCHOR JUMPS
  // =========================================================================
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function scrollToAnchorTarget(hash) {
    if (!hash || hash === '#top') {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      return;
    }
    const targetEl = document.getElementById(hash.slice(1));
    if (!targetEl) return;

    const headerEl = document.getElementById('siteHeader');
    const headerOffset = headerEl ? headerEl.getBoundingClientRect().height + 16 : 112;
    const destY = Math.max(0, targetEl.getBoundingClientRect().top + window.scrollY - headerOffset);
    window.scrollTo({ top: destY, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      if (href === '#top' || document.getElementById(href.slice(1))) {
        e.preventDefault();
        scrollToAnchorTarget(href);
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, '', href);
        }
      }
    });
  });

  // =========================================================================
  // INITIALIZE MARKETPLACE
  // =========================================================================
  renderQuadGroup('quadChemicals', ['taski-r1', 'taski-r2', 'harpic', 'colin-spray']);
  renderQuadGroup('quadTools', ['mops-cleaning', 'metal-mesh-dustbin', 'large-garbage-bags', 'caution-wet-floor']);
  renderQuadGroup('quadOffice', ['classic-letter-register', 'water-bottle', 'serving-tray-medium', 'tea-cup-plate']);
  updateQuoteUI(true);
})();
