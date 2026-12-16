/* ==========================================================================
   K MART Product Catalog, Categories, Testimonials & FAQ Data
   ========================================================================== */

window.KMART_DATA = {
  brand: {
    name: "K MART",
    tagline: "Everything You Need, Delivered Fast",
    address: "Shop No. 32, Ramabai Ambedkar Nagar, Road No. 2, E.E. Highway, Ghatkopar (East), Mumbai - 400075, Maharashtra",
    phone: "+91 81045 51891",
    phoneRaw: "918104551891",
    email: "kpopmart112@gmail.com",
    gstin: "27CEDPR5986R179",
    channels: ["Amazon", "Meesho", "Flipkart", "Own Website"]
  },

  navCategories: [
    { id: "best-sellers", label: "Best Sellers", filterKey: "Best Sellers", highlight: false },
    { id: "new-launches", label: "New Launches", filterKey: "New Launches", highlight: false },
    { id: "apparel", label: "Apparel", filterKey: "Apparel", highlight: false },
    { id: "home-kitchen", label: "Home & Kitchen", filterKey: "Home & Kitchen", highlight: false },
    { id: "stationery", label: "Stationery", filterKey: "Stationery", highlight: false },
    { id: "corporate-gifts", label: "Corporate Gifts", filterKey: "Corporate Gifts", highlight: false },
    { id: "marketing-promo", label: "Marketing & Promo", filterKey: "Marketing & Promo", highlight: false },
    { id: "photo-gifts", label: "Photo Gifts", filterKey: "Photo Gifts", highlight: false },
    { id: "packaging", label: "Packaging", filterKey: "Packaging", highlight: false },
    { id: "same-day", label: "Same Day Delivery", filterKey: "Same Day Delivery", highlight: true }
  ],

  categoryCircles: [
    { name: "T-Shirts", filterKey: "T-Shirts", image: "assets/images/prod-tshirt.svg" },
    { name: "Mugs & Bottles", filterKey: "Mugs & Bottles", image: "assets/images/prod-mug.jpg" },
    { name: "Stationery", filterKey: "Stationery", image: "assets/images/prod-notebook.svg" },
    { name: "Home Essentials", filterKey: "Home & Kitchen", image: "assets/images/prod-homekitchen.svg" },
    { name: "Beauty", filterKey: "Beauty", image: "assets/images/prod-beauty.svg" },
    { name: "Electronics Accessories", filterKey: "Electronics Accessories", image: "assets/images/prod-earbuds.jpg" },
    { name: "Gifts", filterKey: "Corporate Gifts", image: "assets/images/prod-giftset.jpg" },
    { name: "Packaging", filterKey: "Packaging", image: "assets/images/prod-packaging.svg" },
    { name: "Photo Gifts", filterKey: "Photo Gifts", image: "assets/images/prod-photoframe.svg" },
    { name: "Marketing & Promo", filterKey: "Marketing & Promo", image: "assets/images/prod-standee.svg" }
  ],

  products: [
    {
      id: "km-tshirt-classic",
      slug: "classic-combed-cotton-tshirt",
      name: "Classic 100% Cotton Crew-Neck T-Shirt",
      category: "Apparel",
      circleTag: "T-Shirts",
      tags: ["Best Sellers", "Apparel", "T-Shirts", "Same Day Delivery"],
      badge: "Best Seller",
      badgeType: "bestseller",
      rating: 4.7,
      reviewsCount: 342,
      price: 299,
      oldPrice: 499,
      unitLabel: "1 piece",
      sameDay: true,
      variants: {
        label: "Color & Fit",
        options: ["Royal Blue - Regular", "Jet Black - Regular", "Pure White - Regular", "Navy Blue - Oversized"]
      },
      sizes: ["S", "M", "L", "XL", "XXL"],
      customizable: true,
      description: "Crafted from 180 GSM bio-washed combed cotton for breathable all-day Mumbai comfort. Ideal for everyday wear, startup teams, college fests, and bulk custom branding.",
      specs: [
        "Fabric: 100% Bio-Washed Combed Cotton (180 GSM)",
        "Print Ready: Supports DTF, Screen & Embroidery",
        "Dispatch: Same-Day Dispatch in Mumbai before 3 PM",
        "GST Billing: 5% GST Input Credit Available"
      ],
      images: [
        { src: "assets/images/prod-tshirt.svg", label: "Front View" },
        { src: "assets/images/hero-banner.jpg", label: "Studio Combo" },
        { src: "assets/images/prod-hoodie.svg", label: "Apparel Line" },
        { src: "assets/images/prod-packaging.svg", label: "Packed Ready" }
      ],
      tiers: [
        { minQty: 1, label: "1 - 9 pcs", price: 299 },
        { minQty: 10, label: "10 - 49 pcs", price: 249 },
        { minQty: 50, label: "50 - 99 pcs", price: 209 },
        { minQty: 100, label: "100+ pcs", price: 179 }
      ]
    },
    {
      id: "km-mug-accent",
      slug: "ceramic-two-tone-coffee-mug",
      name: "Glossy Ceramic Two-Tone Coffee Mug (330 ml)",
      category: "Photo Gifts",
      circleTag: "Mugs & Bottles",
      tags: ["Best Sellers", "Photo Gifts", "Mugs & Bottles", "Corporate Gifts", "Same Day Delivery"],
      badge: "Best Seller",
      badgeType: "bestseller",
      rating: 4.8,
      reviewsCount: 518,
      price: 249,
      oldPrice: 399,
      unitLabel: "1 piece",
      sameDay: true,
      variants: {
        label: "Inner Rim Accent",
        options: ["Vibrant Orange Rim", "Classic Blue Rim", "All-White Glossy", "Magic Heat-Reveal Black"]
      },
      customizable: true,
      description: "Microwave & dishwasher-safe AAA grade ceramic mug with vibrant edge-to-edge sublimation finish. Popular for birthdays, return gifts, and office desks.",
      specs: [
        "Capacity: 330 ml (11 oz) Heavyweight Ceramic",
        "Finish: High-Gloss Fade-Resistant Coating",
        "Boxed: Individual foam-cushioned gift box included",
        "Dispatch: Same-day pickup available at Ghatkopar (E)"
      ],
      images: [
        { src: "assets/images/prod-mug.jpg", label: "Studio Shot" },
        { src: "assets/images/hero-banner.jpg", label: "Lifestyle Set" },
        { src: "assets/images/prod-giftset.jpg", label: "Gift Option" },
        { src: "assets/images/prod-packaging.svg", label: "Safe Box" }
      ],
      tiers: [
        { minQty: 1, label: "1 - 9 pcs", price: 249 },
        { minQty: 10, label: "10 - 49 pcs", price: 199 },
        { minQty: 50, label: "50 - 99 pcs", price: 165 },
        { minQty: 100, label: "100+ pcs", price: 139 }
      ]
    },
    {
      id: "km-bottle-thermo",
      slug: "matte-stainless-thermo-bottle",
      name: "Vacuum Insulated Steel Bottle (750 ml)",
      category: "Corporate Gifts",
      circleTag: "Mugs & Bottles",
      tags: ["Best Sellers", "Corporate Gifts", "Mugs & Bottles", "Home & Kitchen", "Same Day Delivery"],
      badge: "Same Day",
      badgeType: "sameday",
      rating: 4.6,
      reviewsCount: 289,
      price: 499,
      oldPrice: 799,
      unitLabel: "1 piece",
      sameDay: true,
      variants: {
        label: "Finish Color",
        options: ["Matte Navy Blue", "Charcoal Black", "Brushed Silver", "Coral Orange"]
      },
      customizable: true,
      description: "Double-wall 304 food-grade stainless steel flask keeps beverages hot for 12 hours and cold for 24 hours. Leak-proof brushed steel cap with laser engraving option.",
      specs: [
        "Material: 18/8 Food-Grade 304 Stainless Steel",
        "Insulation: Double-Wall Copper Lined Vacuum",
        "Capacity: 750 ml (Leak-proof Silicone Seal)",
        "Branding: Precision Laser Engraving Ready"
      ],
      images: [
        { src: "assets/images/prod-bottle.jpg", label: "Main View" },
        { src: "assets/images/prod-giftset.jpg", label: "Combo Ready" },
        { src: "assets/images/hero-banner.jpg", label: "Tabletop" },
        { src: "assets/images/prod-packaging.svg", label: "Gift Box" }
      ],
      tiers: [
        { minQty: 1, label: "1 - 9 pcs", price: 499 },
        { minQty: 10, label: "10 - 49 pcs", price: 429 },
        { minQty: 50, label: "50 - 99 pcs", price: 379 },
        { minQty: 100, label: "100+ pcs", price: 339 }
      ]
    },
    {
      id: "km-notebook-pen",
      slug: "executive-a5-notebook-pen-set",
      name: "Executive Hardcover A5 Notebook & Metal Pen",
      category: "Stationery",
      circleTag: "Stationery",
      tags: ["Best Sellers", "Stationery", "Corporate Gifts", "Same Day Delivery"],
      badge: "Best Seller",
      badgeType: "bestseller",
      rating: 4.7,
      reviewsCount: 410,
      price: 299,
      oldPrice: 450,
      unitLabel: "1 piece",
      sameDay: true,
      variants: {
        label: "Cover Shade",
        options: ["Slate Blue + Orange Band", "Midnight Black", "Warm Tan Leatherette", "Steel Grey"]
      },
      customizable: true,
      description: "192 ruled pages of 90 GSM natural ivory paper paired with a balanced metallic ballpoint pen and ribbon bookmark. Ideal for daily meetings and onboarding packs.",
      specs: [
        "Pages: 192 Ruled Ivory Pages (90 GSM)",
        "Binding: Thread-Sewn Lay-Flat Hardcover",
        "Includes: Elastic Closure + Matching Metal Pen",
        "Customization: UV Print or Blind Debossing"
      ],
      images: [
        { src: "assets/images/prod-notebook.svg", label: "Set View" },
        { src: "assets/images/prod-giftset.jpg", label: "Executive Kit" },
        { src: "assets/images/hero-banner.jpg", label: "Workspace" },
        { src: "assets/images/prod-standee.svg", label: "Office Combo" }
      ],
      tiers: [
        { minQty: 1, label: "1 - 9 pcs", price: 299 },
        { minQty: 10, label: "10 - 49 pcs", price: 245 },
        { minQty: 50, label: "50 - 99 pcs", price: 210 },
        { minQty: 100, label: "100+ pcs", price: 185 }
      ]
    },
    {
      id: "km-giftset-welcome",
      slug: "4-in-1-corporate-welcome-gift-kit",
      name: "4-in-1 Corporate Welcome Gift Box Kit",
      category: "Corporate Gifts",
      circleTag: "Gifts",
      tags: ["Best Sellers", "Corporate Gifts", "New Launches", "Same Day Delivery"],
      badge: "Best Seller",
      badgeType: "bestseller",
      rating: 4.9,
      reviewsCount: 196,
      price: 899,
      oldPrice: 1399,
      unitLabel: "1 kit",
      sameDay: true,
      variants: {
        label: "Kit Edition",
        options: ["Classic Black Edition", "Royal Blue Edition", "Eco Kraft Edition"]
      },
      customizable: true,
      description: "Complete employee onboarding & client gifting box featuring an A5 PU diary, vacuum insulated tumbler, metal roller pen, and braided keychain in custom-cut foam.",
      specs: [
        "Contents: Diary + Insulated Tumbler + Pen + Keychain",
        "Box: Magnetic Rigid Box with Die-Cut EVA Foam",
        "Branding: Unified Logo Print on All 4 Items",
        "GST Invoice: Full 18% GST Tax Invoice Provided"
      ],
      images: [
        { src: "assets/images/prod-giftset.jpg", label: "Open Box" },
        { src: "assets/images/prod-bottle.jpg", label: "Drinkware" },
        { src: "assets/images/prod-notebook.svg", label: "Stationery" },
        { src: "assets/images/prod-packaging.svg", label: "Outer Carton" }
      ],
      tiers: [
        { minQty: 1, label: "1 - 9 kits", price: 899 },
        { minQty: 10, label: "10 - 49 kits", price: 799 },
        { minQty: 50, label: "50 - 99 kits", price: 729 },
        { minQty: 100, label: "100+ kits", price: 649 }
      ]
    },
    {
      id: "km-earbuds-pro",
      slug: "wireless-enc-bluetooth-earbuds",
      name: "K MART AirBeat Wireless ENC Earbuds (36H Play)",
      category: "Electronics Accessories",
      circleTag: "Electronics Accessories",
      tags: ["New Launches", "Best Sellers", "Electronics Accessories", "Corporate Gifts"],
      badge: "New Launch",
      badgeType: "new",
      rating: 4.5,
      reviewsCount: 264,
      price: 999,
      oldPrice: 1999,
      unitLabel: "1 piece",
      sameDay: true,
      variants: {
        label: "Case Color",
        options: ["Pearl White & Ice Blue", "Matte Graphite", "Midnight Navy"]
      },
      customizable: false,
      description: "Bluetooth 5.3 earbuds with Environmental Noise Cancellation, 13mm deep-bass drivers, Type-C fast charge (10 mins = 120 mins play), and IPX5 sweat resistance.",
      specs: [
        "Bluetooth: v5.3 Instant Auto-Pairing (10m range)",
        "Battery: Up to 36 Hours Total with Charging Case",
        "Charging: USB-C Fast Charging + Low Latency Mode",
        "Warranty: 6 Months Replacement Warranty by K MART"
      ],
      images: [
        { src: "assets/images/prod-earbuds.jpg", label: "Open Case" },
        { src: "assets/images/prod-powerbank.svg", label: "Tech Pair" },
        { src: "assets/images/hero-banner.jpg", label: "Flat-lay" },
        { src: "assets/images/prod-packaging.svg", label: "Box Pack" }
      ],
      tiers: [
        { minQty: 1, label: "1 - 4 pcs", price: 999 },
        { minQty: 5, label: "5 - 19 pcs", price: 899 },
        { minQty: 20, label: "20+ pcs", price: 799 }
      ]
    },
    {
      id: "km-powerbank-slim",
      slug: "ultra-slim-10000mah-power-bank",
      name: "Ultra-Slim 10000mAh 22.5W Fast Power Bank",
      category: "Electronics Accessories",
      circleTag: "Electronics Accessories",
      tags: ["Best Sellers", "Electronics Accessories", "Corporate Gifts"],
      badge: "Best Seller",
      badgeType: "bestseller",
      rating: 4.6,
      reviewsCount: 173,
      price: 849,
      oldPrice: 1499,
      unitLabel: "1 piece",
      sameDay: true,
      variants: {
        label: "Finish",
        options: ["Slate Grey Metallic", "Jet Black Matte"]
      },
      customizable: true,
      description: "Pocket-friendly 10000mAh lithium-polymer power bank with digital percentage LED display, dual USB-A + PD Type-C fast output, and included braided cable.",
      specs: [
        "Capacity: 10000mAh High-Density Li-Polymer",
        "Output: 22.5W Super Fast Charge + PD Type-C",
        "Display: Smart Digital LED Charge Indicator",
        "Safety: BIS Certified Multi-Layer Surge Protection"
      ],
      images: [
        { src: "assets/images/prod-powerbank.svg", label: "Front LED" },
        { src: "assets/images/prod-earbuds.jpg", label: "Tech Bundle" },
        { src: "assets/images/prod-giftset.jpg", label: "Corporate Pack" },
        { src: "assets/images/prod-packaging.svg", label: "Boxed" }
      ],
      tiers: [
        { minQty: 1, label: "1 - 9 pcs", price: 849 },
        { minQty: 10, label: "10 - 49 pcs", price: 749 },
        { minQty: 50, label: "50+ pcs", price: 669 }
      ]
    },
    {
      id: "km-totebag-canvas",
      slug: "heavyweight-printed-canvas-tote-bag",
      name: "Heavyweight Organic Canvas Tote Bag (12 oz)",
      category: "Marketing & Promo",
      circleTag: "Marketing & Promo",
      tags: ["New Launches", "Marketing & Promo", "Apparel", "Packaging", "Same Day Delivery"],
      badge: "Eco Pick",
      badgeType: "new",
      rating: 4.6,
      reviewsCount: 154,
      price: 199,
      oldPrice: 349,
      unitLabel: "1 piece",
      sameDay: true,
      variants: {
        label: "Print & Gusset",
        options: ["Natural + Blue Geometric", "Natural Plain (Custom Ready)", "Black Canvas 12 oz"]
      },
      customizable: true,
      description: "Reusable 100% cotton 12 oz canvas tote with reinforced cross-stitched handles and wide bottom gusset. Built for exhibitions, grocery runs, and retail branding.",
      specs: [
        "Dimensions: 15 x 16 inches with 4-inch Gusset",
        "Load Capacity: Up to 12 kg Tested",
        "Material: Unbleached 12 oz Cotton Duck Canvas",
        "Ideal For: Events, Boutiques & Trade Expos"
      ],
      images: [
        { src: "assets/images/prod-totebag.jpg", label: "Front View" },
        { src: "assets/images/prod-packaging.svg", label: "Retail Pack" },
        { src: "assets/images/prod-standee.svg", label: "Event Kit" },
        { src: "assets/images/hero-banner.jpg", label: "Merch Line" }
      ],
      tiers: [
        { minQty: 1, label: "1 - 19 pcs", price: 199 },
        { minQty: 20, label: "20 - 99 pcs", price: 149 },
        { minQty: 100, label: "100+ pcs", price: 115 }
      ]
    },
    {
      id: "km-packaging-kraft",
      slug: "corrugated-kraft-shipping-boxes-pack",
      name: "3-Ply Corrugated Kraft Shipping Boxes (Pack of 10)",
      category: "Packaging",
      circleTag: "Packaging",
      tags: ["Best Sellers", "Packaging", "Same Day Delivery"],
      badge: "Same Day",
      badgeType: "sameday",
      rating: 4.8,
      reviewsCount: 389,
      price: 299,
      oldPrice: 449,
      unitLabel: "pack of 10",
      sameDay: true,
      variants: {
        label: "Box Size",
        options: ["8 x 6 x 4 in (Standard E-Com)", "10 x 8 x 4 in (Apparel)", "12 x 10 x 6 in (Large)"]
      },
      customizable: true,
      description: "High-crush-strength 3-ply virgin kraft corrugated mailer boxes tailored for Amazon, Meesho & Flipkart sellers. Easy fold-and-lock flaps save packing time.",
      specs: [
        "Strength: 3-Ply 150 GSM Virgin Kraft Flute",
        "Marketplace Ready: Amazon, Flipkart & Meesho Compliant",
        "Pack Size: 10 Flat-Packed Boxes per Bundle",
        "Custom Logo Sticker: Available on Request"
      ],
      images: [
        { src: "assets/images/prod-packaging.svg", label: "Box Stack" },
        { src: "assets/images/prod-totebag.jpg", label: "Store Pack" },
        { src: "assets/images/prod-standee.svg", label: "Brand Labels" },
        { src: "assets/images/hero-banner.jpg", label: "E-Com Kit" }
      ],
      tiers: [
        { minQty: 1, label: "1 - 4 packs", price: 299 },
        { minQty: 5, label: "5 - 19 packs", price: 259 },
        { minQty: 20, label: "20+ packs", price: 219 }
      ]
    },
    {
      id: "km-home-jars",
      slug: "airtight-borosilicate-kitchen-jar-set",
      name: "Airtight Glass Kitchen Storage Jars (Set of 3)",
      category: "Home & Kitchen",
      circleTag: "Home Essentials",
      tags: ["Best Sellers", "Home & Kitchen", "Same Day Delivery"],
      badge: "Best Seller",
      badgeType: "bestseller",
      rating: 4.7,
      reviewsCount: 278,
      price: 549,
      oldPrice: 899,
      unitLabel: "set of 3",
      sameDay: true,
      variants: {
        label: "Lid Style",
        options: ["Natural Bamboo Lid", "Matte Black Silicone Lid"]
      },
      customizable: false,
      description: "Crystal-clear borosilicate glass pantry jars (500ml, 800ml, 1200ml) with silicone-sealed bamboo lids to keep dry fruits, pulses, coffee, and snacks crisp and fresh.",
      specs: [
        "Sizes: 500 ml + 800 ml + 1200 ml Trio",
        "Material: Lead-Free Thick Borosilicate Glass",
        "Seal: Food-Grade Silicone Airtight Ring",
        "Care: Dishwasher-Safe Glass Bodies"
      ],
      images: [
        { src: "assets/images/prod-homekitchen.svg", label: "3-Piece Trio" },
        { src: "assets/images/prod-mug.jpg", label: "Kitchen Line" },
        { src: "assets/images/prod-bottle.jpg", label: "Drinkware" },
        { src: "assets/images/prod-packaging.svg", label: "Foam Packed" }
      ],
      tiers: [
        { minQty: 1, label: "1 - 5 sets", price: 549 },
        { minQty: 6, label: "6 - 19 sets", price: 479 },
        { minQty: 20, label: "20+ sets", price: 419 }
      ]
    },
    {
      id: "km-beauty-trio",
      slug: "daily-glow-skincare-essentials-trio",
      name: "Daily Glow Skincare Essentials Kit (3-Step Trio)",
      category: "Beauty",
      circleTag: "Beauty",
      tags: ["New Launches", "Beauty", "Corporate Gifts"],
      badge: "New Launch",
      badgeType: "new",
      rating: 4.5,
      reviewsCount: 142,
      price: 599,
      oldPrice: 949,
      unitLabel: "1 kit",
      sameDay: true,
      variants: {
        label: "Skin Type",
        options: ["All Skin Types (Vitamin C)", "Hydrating Aloe + Hyaluronic", "Oil Control Neem + Tea Tree"]
      },
      customizable: false,
      description: "Paraben-free 3-step daily routine featuring Gentle Foaming Cleanser (100ml), 10% Vitamin C Glow Serum (30ml), and Barrier Hydrating Gel Cream (50g).",
      specs: [
        "Formulation: Dermatologically Tested, Sulfate-Free",
        "Contents: Cleanser 100ml + Serum 30ml + Cream 50g",
        "Shelf Life: 24 Months Fresh Batch",
        "Cruelty-Free & Made in India"
      ],
      images: [
        { src: "assets/images/prod-beauty.svg", label: "3-Step Kit" },
        { src: "assets/images/prod-giftset.jpg", label: "Gift Box" },
        { src: "assets/images/prod-homekitchen.svg", label: "Lifestyle" },
        { src: "assets/images/prod-packaging.svg", label: "Secure Pack" }
      ],
      tiers: [
        { minQty: 1, label: "1 - 9 kits", price: 599 },
        { minQty: 10, label: "10+ kits", price: 519 }
      ]
    },
    {
      id: "km-photo-frame",
      slug: "teakwood-acrylic-tabletop-photo-frame",
      name: "Premium Teakwood Tabletop Photo Frame (6x8 in)",
      category: "Photo Gifts",
      circleTag: "Photo Gifts",
      tags: ["Photo Gifts", "Home & Kitchen", "Corporate Gifts", "Same Day Delivery"],
      badge: "Gift Pick",
      badgeType: "new",
      rating: 4.7,
      reviewsCount: 205,
      price: 349,
      oldPrice: 549,
      unitLabel: "1 piece",
      sameDay: true,
      variants: {
        label: "Frame Size & Finish",
        options: ["6 x 8 in Teakwood", "8 x 10 in Walnut Brown", "6 x 8 in Matte Black"]
      },
      customizable: true,
      description: "Hand-finished solid wood frame with crystal-clear shatterproof acrylic front and high-definition 300 GSM luster photo print included free!",
      specs: [
        "Mount: Dual Tabletop Easel + Wall Hook",
        "Glazing: Anti-Glare Crystal Clear Acrylic",
        "Includes: Complimentary Custom Photo Print",
        "Packaging: Bubble-Wrapped Gift Ready Box"
      ],
      images: [
        { src: "assets/images/prod-photoframe.svg", label: "Frame View" },
        { src: "assets/images/prod-mug.jpg", label: "Photo Combo" },
        { src: "assets/images/prod-giftset.jpg", label: "Gift Option" },
        { src: "assets/images/prod-packaging.svg", label: "Safe Box" }
      ],
      tiers: [
        { minQty: 1, label: "1 - 9 pcs", price: 349 },
        { minQty: 10, label: "10 - 49 pcs", price: 289 },
        { minQty: 50, label: "50+ pcs", price: 249 }
      ]
    },
    {
      id: "km-promo-kit",
      slug: "acrylic-table-standee-business-cards-kit",
      name: "Promo Table Standee + 100 Business Cards Kit",
      category: "Marketing & Promo",
      circleTag: "Marketing & Promo",
      tags: ["Marketing & Promo", "Stationery", "New Launches", "Same Day Delivery"],
      badge: "Business Hit",
      badgeType: "bestseller",
      rating: 4.8,
      reviewsCount: 187,
      price: 399,
      oldPrice: 650,
      unitLabel: "1 kit",
      sameDay: true,
      variants: {
        label: "Card Finish",
        options: ["350 GSM Matte Laminated", "350 GSM Glossy UV", "Textured Ivory Stock"]
      },
      customizable: true,
      description: "Complete retail counter branding pack with an A5 rigid table standee (QR/UPI & offer display) plus 100 crisp double-sided 350 GSM business cards.",
      specs: [
        "Standee: A5 Rigid Display with Sturdy Base",
        "Cards: 100 Double-Sided 350 GSM Matte Cards",
        "QR Ready: Ideal for Store Counters & Pop-up Stalls",
        "Turnaround: Same-Day Pickup in Ghatkopar (East)"
      ],
      images: [
        { src: "assets/images/prod-standee.svg", label: "Promo Kit" },
        { src: "assets/images/prod-notebook.svg", label: "Office Suite" },
        { src: "assets/images/prod-totebag.jpg", label: "Event Merch" },
        { src: "assets/images/prod-packaging.svg", label: "Dispatched" }
      ],
      tiers: [
        { minQty: 1, label: "1 - 4 kits", price: 399 },
        { minQty: 5, label: "5 - 19 kits", price: 339 },
        { minQty: 20, label: "20+ kits", price: 289 }
      ]
    },
    {
      id: "km-hoodie-fleece",
      slug: "heavyweight-zip-fleece-hoodie",
      name: "320 GSM Heavyweight Fleece Zip Hoodie",
      category: "Apparel",
      circleTag: "T-Shirts",
      tags: ["New Launches", "Apparel", "Corporate Gifts"],
      badge: "New Launch",
      badgeType: "new",
      rating: 4.7,
      reviewsCount: 128,
      price: 799,
      oldPrice: 1299,
      unitLabel: "1 piece",
      sameDay: false,
      variants: {
        label: "Color",
        options: ["Charcoal Slate", "Classic Navy", "Jet Black"]
      },
      sizes: ["S", "M", "L", "XL", "XXL"],
      customizable: true,
      description: "Plush brushed-fleece winter & AC-office hoodie with metal YKK-style zipper, double-lined hood, and deep kangaroo pockets. Great for company winter kits.",
      specs: [
        "Fabric: 320 GSM Cotton-Rich Brushed Fleece",
        "Fit: Unisex Modern Relaxed Fit",
        "Print/Embroidery: Chest & Back Branding Supported",
        "Pre-shrunk & Colorfast Tested"
      ],
      images: [
        { src: "assets/images/prod-hoodie.svg", label: "Front View" },
        { src: "assets/images/prod-tshirt.svg", label: "Apparel Pair" },
        { src: "assets/images/prod-giftset.jpg", label: "Team Kit" },
        { src: "assets/images/prod-packaging.svg", label: "Packed" }
      ],
      tiers: [
        { minQty: 1, label: "1 - 9 pcs", price: 799 },
        { minQty: 10, label: "10 - 49 pcs", price: 699 },
        { minQty: 50, label: "50+ pcs", price: 599 }
      ]
    }
  ],

  testimonials: [
    {
      name: "Rohan Deshmukh",
      location: "Powai, Mumbai",
      product: "4-in-1 Corporate Welcome Kit (50 pcs)",
      rating: 5,
      quote: "Ordered 50 onboarding gift boxes for our startup team. K MART delivered right to our Powai office within 24 hours with a proper GST invoice and super crisp logo print!"
    },
    {
      name: "Sneha Nair",
      location: "Ghatkopar East, Mumbai",
      product: "Two-Tone Ceramic Mugs & Glass Jars",
      rating: 5,
      quote: "Love that I can order just 1 piece or pick up directly from their Ghatkopar store on E.E. Highway. Packaging was rock-solid and prices beat Amazon & Flipkart!"
    },
    {
      name: "Amitabh Verma",
      location: "Pune, Maharashtra",
      product: "3-Ply Corrugated Boxes & T-Shirts",
      rating: 4.5,
      quote: "We source all our D2C shipping boxes and team t-shirts from K MART. Consistent quality, transparent bulk slab rates, and quick WhatsApp quote support every time."
    }
  ],

  faqs: [
    {
      q: "What is the delivery time for Mumbai and Pan-India orders?",
      a: "Orders placed before 3:00 PM in Mumbai qualify for Same-Day Dispatch or same-day Store Pickup from our Ghatkopar (East) outlet (Free delivery in Mumbai on orders above Rs. 499). Rest of India deliveries take 2–5 business days via trusted courier partners."
    },
    {
      q: "Is there any minimum order quantity?",
      a: "No minimum order! You can buy as little as 1 piece on all retail products. If you are ordering 10+, 50+, or 100+ units for events or business use, automatic tiered bulk discounts apply right on the product page."
    },
    {
      q: "What is your return and replacement policy?",
      a: "K MART offers a hassle-free 7-day easy return or instant free replacement for any damaged, defective, or mismatched items. For custom-printed bulk orders, we share a digital proof before printing and replace any manufacturing defects immediately."
    },
    {
      q: "Is Cash on Delivery (COD) available?",
      a: "Yes! Cash on Delivery (COD) is available across Mumbai and major Indian pincodes alongside UPI (GPay, PhonePe, Paytm), Credit/Debit Cards, and NetBanking. You can also pay via UPI at our Ghatkopar pickup counter."
    },
    {
      q: "How do I track my K MART order?",
      a: "As soon as your order is confirmed, you receive an Order ID (e.g., KM-2026-4812) via email and WhatsApp. Click 'Track Order' in the top bar or footer anytime to view live dispatch and delivery milestones."
    }
  ]
};
