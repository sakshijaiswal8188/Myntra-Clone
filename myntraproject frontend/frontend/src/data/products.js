
const products = [
  // 1. MEN CASUAL T-SHIRT
  {
    id: 1,
    brand: "Roadster",
    name: "Men Casual T-Shirt",
    price: 599,
    category: "Men",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
      "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=600",
      "https://images.unsplash.com/photo-1527719327859-c6ce80353573?w=600"
    ],
    sizes: ["S", "M", "L", "XL", "XXL"]
  },

  // 2. WOMEN FLORAL DRESS
  {
    id: 2,
    brand: "DressBerry",
    name: "Women Floral Dress",
    price: 999,
    category: "Women",
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600",
    images: [
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600",
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600",
      "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600"
    ],
    sizes: ["XS", "S", "M", "L", "XL"]
  },

  // 3. MEN SPORTS SHOES
  {
    id: 3,
    brand: "HRX",
    name: "Men Sports Shoes",
    price: 1499,
    category: "Men",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
      "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=600",
      "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600"
    ],
    sizes: ["6", "7", "8", "9", "10"]
  },

  // 4. WOMEN HANDBAG
  {
    id: 4,
    brand: "Mast and Harbour",
    name: "Women Handbag",
    price: 1299,
    category: "Women",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600",
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600",
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600",
      "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=600"
    ],
    sizes: ["Free Size"]
  },

  // 5. KIDS CASUAL WEAR
  {
    id: 5,
    brand: "YK",
    name: "Kids Casual Wear",
    price: 499,
    category: "Kids",
    image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600",
    images: [
      "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600",
      "https://images.unsplash.com/photo-1503919005314-30d93d07d823?w=600",
      "https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=600"
    ],
    sizes: ["2-3Y", "3-4Y", "4-5Y", "5-6Y"]
  },

  // 6. BEAUTY LIPSTICK
  {
    id: 6,
    brand: "Maybelline",
    name: "Beauty Lipstick",
    price: 399,
    category: "Beauty",
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600",
    images: [
      "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600",
      "https://images.unsplash.com/photo-1631214524020-3c1d4b8c7b4b?w=600",
      "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=600"
    ],
    sizes: ["Free Size"]
  },

  // 7. MEN RUNNING T-SHIRT
  {
    id: 7,
    brand: "Puma",
    name: "Men Running T-Shirt",
    price: 899,
    category: "Men",
    image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=600",
    images: [
      "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=600",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"
    ],
    sizes: ["S", "M", "L", "XL"]
  },

  // 8. WOMEN CASUAL TOP
  {
    id: 8,
    brand: "H&M",
    name: "Women Casual Top",
    price: 699,
    category: "Women",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600",
    images: [
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600",
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600"
    ],
    sizes: ["XS", "S", "M", "L", "XL"]
  },

  // 9. MEN SPORTS SHOES
  {
    id: 9,
    brand: "Nike",
    name: "Men Running Shoes",
    price: 2199,
    category: "Men",
    image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600",
    images: [
      "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
    ],
    sizes: ["6", "7", "8", "9", "10"]
  },

  // 10. KIDS FASHION OUTFIT
  {
    id: 10,
    brand: "H&M Kids",
    name: "Kids Fashion Outfit",
    price: 799,
    category: "Kids",
    image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600",
    images: [
      "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600",
      "https://images.unsplash.com/photo-1503919005314-30d93d07d823?w=600"
    ],
    sizes: ["2-3Y", "3-4Y", "4-5Y", "5-6Y"]
  },

  // 11. WOMEN STYLISH HANDBAG
  {
    id: 11,
    brand: "Lavie",
    name: "Women Stylish Handbag",
    price: 1599,
    category: "Women",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600",
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600",
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600"
    ],
    sizes: ["Free Size"]
  },

  // 12. BEAUTY MAKEUP COLLECTION
  {
    id: 12,
    brand: "Maybelline",
    name: "Beauty Makeup Collection",
    price: 999,
    category: "Beauty",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600",
    images: [
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600",
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600"
    ],
    sizes: ["Free Size"]
  },

  // 13. MEN DENIM JACKET
  {
    id: 13,
    brand: "Roadster",
    name: "Men Denim Jacket",
    price: 1799,
    category: "Men",
    image: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=600",
    images: [
      "https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=600",
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600"
    ],
    sizes: ["S", "M", "L", "XL"]
  },

  // 14. WOMEN PARTY DRESS
  {
    id: 14,
    brand: "DressBerry",
    name: "Women Party Dress",
    price: 1499,
    category: "Women",
    image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600",
    images: [
      "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600",
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600"
    ],
    sizes: ["XS", "S", "M", "L", "XL"]
  }
];

export default products;
