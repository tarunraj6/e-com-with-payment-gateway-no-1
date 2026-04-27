// ============================================================
// Dummy product catalog (would normally come from an API)
// ============================================================
window.PRODUCTS = [
  {
    id: "p1",
    name: "Aurora Wireless Headphones",
    price: 4999,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
    category: "Audio",
    rating: 4.7,
    description: "Studio-grade sound with adaptive noise cancellation and 40-hour battery life. Crafted from recycled aluminium."
  },
  {
    id: "p2",
    name: "Halo Smartwatch Series 4",
    price: 8499,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
    category: "Wearables",
    rating: 4.5,
    description: "Always-on AMOLED, ECG, GPS and a 7-day battery. The smartwatch that disappears on your wrist."
  },
  {
    id: "p3",
    name: "Nimbus Mechanical Keyboard",
    price: 6299,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80",
    category: "Desk",
    rating: 4.8,
    description: "Hot-swappable switches, PBT keycaps, RGB and a satisfying typing feel that makes work feel like play."
  },
  {
    id: "p4",
    name: "Lume Desk Lamp",
    price: 2199,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80",
    category: "Desk",
    rating: 4.4,
    description: "Warm-to-cool tunable LED with a soft diffuser and a brushed alloy stem. Great for late nights."
  },
  {
    id: "p5",
    name: "Pebble Bluetooth Speaker",
    price: 3499,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80",
    category: "Audio",
    rating: 4.3,
    description: "Pocketable speaker with surprisingly big sound, IP67 water resistance and 18 hours of music."
  },
  {
    id: "p6",
    name: "Atlas Leather Backpack",
    price: 5599,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
    category: "Carry",
    rating: 4.6,
    description: "Full-grain leather, padded laptop sleeve and brass hardware. Built to age beautifully."
  },
  {
    id: "p7",
    name: "Ember Ceramic Mug",
    price: 899,
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=800&q=80",
    category: "Home",
    rating: 4.2,
    description: "Hand-thrown stoneware mug with a matte glaze. Holds 350ml of your favourite brew."
  },
  {
    id: "p8",
    name: "Drift Sunglasses",
    price: 2799,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=80",
    category: "Style",
    rating: 4.5,
    description: "Polarized lenses with a featherweight acetate frame. UV400 protection in a timeless silhouette."
  }
];

window.getProduct = function (id) {
  return window.PRODUCTS.find(function (p) { return p.id === id; });
};
