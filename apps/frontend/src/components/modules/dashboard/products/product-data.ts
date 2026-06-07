export type ApprovalStatus = "Pending" | "Denied" | "Approved";
export type ProductState = "Enabled" | "Disabled";
export type VariantStatus = "Active" | "Draft";

export interface Product {
  id: string;
  sellerName: string;
  productName: string;
  price: number;
  status: ApprovalStatus;
  quantity: number;
  productStatus: ProductState;
  created: string;
  modified: string;
}

export interface ProductVariant {
  skuId: string;
  variantId: string;
  color: string;
  size: string;
  visible: string;
  status: VariantStatus;
}

export interface ProductDiscount {
  title: string;
  secondaryTitle: string;
  duration: string;
}

export interface ProductDetails extends Product {
  category: string;
  subCategory: string;
  slug: string;
  shortDescription: string;
  published: boolean;
  discountTitle: string;
  mediaCount: number;
  variants: ProductVariant[];
  discount: ProductDiscount;
}

export const productsData: ProductDetails[] = [
  {
    id: "256",
    sellerName: "Manish Verma",
    productName: "Sjsj",
    price: 600,
    status: "Pending",
    quantity: 10,
    productStatus: "Disabled",
    created: "27 May, 2026",
    modified: "27 May, 2026",
    category: "Clothing",
    subCategory: "Fashion",
    slug: "sjsj-jacket",
    shortDescription:
      "Delivery usually takes 2–5 business days, depending on your location and the selected shipping method. You'll receive a tracking number once your order is shipped.",
    published: false,
    discountTitle: "-",
    mediaCount: 4,
    variants: [
      {
        skuId: "#73423",
        variantId: "#V-001",
        color: "Black",
        size: "S",
        visible: "1 x 80ml",
        status: "Draft",
      },
      {
        skuId: "#73424",
        variantId: "#V-002",
        color: "White",
        size: "M",
        visible: "1 x 80ml",
        status: "Active",
      },
      {
        skuId: "#73425",
        variantId: "#V-003",
        color: "Blue",
        size: "L",
        visible: "1 x 80ml",
        status: "Active",
      },
      {
        skuId: "#73426",
        variantId: "#V-004",
        color: "Red",
        size: "XL",
        visible: "1 x 80ml",
        status: "Draft",
      },
    ],
    discount: { title: "-", secondaryTitle: "-", duration: "-" },
  },
  {
    id: "255",
    sellerName: "Sachindra Awasthi",
    productName: "Fabric",
    price: 155,
    status: "Pending",
    quantity: 15,
    productStatus: "Disabled",
    created: "24 May, 2026",
    modified: "24 May, 2026",
    category: "Home & Living",
    subCategory: "Furnishing",
    slug: "premium-fabric-roll",
    shortDescription:
      "Soft, breathable fabric ideal for everyday tailoring. Pre-shrunk and color-fast for long-lasting wear.",
    published: false,
    discountTitle: "-",
    mediaCount: 3,
    variants: [
      {
        skuId: "#73501",
        variantId: "#V-011",
        color: "Beige",
        size: "1m",
        visible: "1 x roll",
        status: "Draft",
      },
      {
        skuId: "#73502",
        variantId: "#V-012",
        color: "Grey",
        size: "2m",
        visible: "1 x roll",
        status: "Active",
      },
    ],
    discount: { title: "-", secondaryTitle: "-", duration: "-" },
  },
  {
    id: "254",
    sellerName: "Sachindra Awasthi",
    productName: "Ladies Purse",
    price: 1599,
    status: "Denied",
    quantity: 15,
    productStatus: "Disabled",
    created: "7 Jun, 2026",
    modified: "7 Jun, 2026",
    category: "Accessories",
    subCategory: "Bags",
    slug: "ladies-leather-purse",
    shortDescription:
      "Handcrafted genuine leather purse with multiple compartments and a detachable strap. Perfect for daily and formal use.",
    published: false,
    discountTitle: "Festive Offer",
    mediaCount: 4,
    variants: [
      {
        skuId: "#73611",
        variantId: "#V-021",
        color: "Tan",
        size: "Regular",
        visible: "1 x piece",
        status: "Draft",
      },
      {
        skuId: "#73612",
        variantId: "#V-022",
        color: "Black",
        size: "Regular",
        visible: "1 x piece",
        status: "Active",
      },
    ],
    discount: {
      title: "Festive Offer",
      secondaryTitle: "10% Off",
      duration: "1 Jun – 30 Jun, 2026",
    },
  },
  {
    id: "253",
    sellerName: "Manish Verma",
    productName: "Shawl",
    price: 1000,
    status: "Pending",
    quantity: 5,
    productStatus: "Disabled",
    created: "22 May, 2026",
    modified: "22 May, 2026",
    category: "Clothing",
    subCategory: "Winter Wear",
    slug: "woolen-shawl",
    shortDescription:
      "Warm woolen shawl with intricate embroidery. Lightweight yet cozy, suitable for all winter occasions.",
    published: false,
    discountTitle: "-",
    mediaCount: 2,
    variants: [
      {
        skuId: "#73701",
        variantId: "#V-031",
        color: "Maroon",
        size: "Free",
        visible: "1 x piece",
        status: "Active",
      },
    ],
    discount: { title: "-", secondaryTitle: "-", duration: "-" },
  },
  {
    id: "252",
    sellerName: "Aj Cj",
    productName: "Kids Shirt",
    price: 100,
    status: "Denied",
    quantity: 10,
    productStatus: "Disabled",
    created: "22 May, 2026",
    modified: "22 May, 2026",
    category: "Kids",
    subCategory: "Boys Wear",
    slug: "kids-cotton-shirt",
    shortDescription:
      "100% cotton shirt for kids with a comfortable regular fit. Easy to wash and gentle on the skin.",
    published: false,
    discountTitle: "-",
    mediaCount: 3,
    variants: [
      {
        skuId: "#73801",
        variantId: "#V-041",
        color: "Sky Blue",
        size: "2-3Y",
        visible: "1 x piece",
        status: "Draft",
      },
      {
        skuId: "#73802",
        variantId: "#V-042",
        color: "Yellow",
        size: "4-5Y",
        visible: "1 x piece",
        status: "Draft",
      },
    ],
    discount: { title: "-", secondaryTitle: "-", duration: "-" },
  },
  {
    id: "251",
    sellerName: "Sachindra Awasthi",
    productName: "Paranada",
    price: 1750,
    status: "Approved",
    quantity: 5,
    productStatus: "Enabled",
    created: "16 May, 2026",
    modified: "16 May, 2026",
    category: "Footwear",
    subCategory: "Casual",
    slug: "paranada-sneakers",
    shortDescription:
      "Lightweight everyday sneakers with cushioned soles and breathable mesh upper for all-day comfort.",
    published: true,
    discountTitle: "Summer Sale",
    mediaCount: 4,
    variants: [
      {
        skuId: "#73901",
        variantId: "#V-051",
        color: "White",
        size: "8",
        visible: "1 x pair",
        status: "Active",
      },
      {
        skuId: "#73902",
        variantId: "#V-052",
        color: "Black",
        size: "9",
        visible: "1 x pair",
        status: "Active",
      },
      {
        skuId: "#73903",
        variantId: "#V-053",
        color: "Navy",
        size: "10",
        visible: "1 x pair",
        status: "Draft",
      },
    ],
    discount: {
      title: "Summer Sale",
      secondaryTitle: "15% Off",
      duration: "1 May – 31 May, 2026",
    },
  },
  {
    id: "250",
    sellerName: "Jerome Bell",
    productName: "Denim Jeans",
    price: 1299,
    status: "Approved",
    quantity: 42,
    productStatus: "Enabled",
    created: "12 May, 2026",
    modified: "14 May, 2026",
    category: "Clothing",
    subCategory: "Fashion",
    slug: "slim-fit-denim-jeans",
    shortDescription:
      "Slim-fit stretchable denim jeans with a classic five-pocket design. Durable stitching for everyday wear.",
    published: true,
    discountTitle: "-",
    mediaCount: 4,
    variants: [
      {
        skuId: "#74001",
        variantId: "#V-061",
        color: "Indigo",
        size: "30",
        visible: "1 x piece",
        status: "Active",
      },
      {
        skuId: "#74002",
        variantId: "#V-062",
        color: "Black",
        size: "32",
        visible: "1 x piece",
        status: "Active",
      },
    ],
    discount: { title: "-", secondaryTitle: "-", duration: "-" },
  },
  {
    id: "249",
    sellerName: "Arlene McCoy",
    productName: "Running Shoes",
    price: 2499,
    status: "Pending",
    quantity: 18,
    productStatus: "Disabled",
    created: "9 May, 2026",
    modified: "10 May, 2026",
    category: "Footwear",
    subCategory: "Sports",
    slug: "pro-running-shoes",
    shortDescription:
      "Performance running shoes with responsive cushioning and a lightweight build to keep you moving.",
    published: false,
    discountTitle: "-",
    mediaCount: 4,
    variants: [
      {
        skuId: "#74101",
        variantId: "#V-071",
        color: "Red",
        size: "8",
        visible: "1 x pair",
        status: "Draft",
      },
      {
        skuId: "#74102",
        variantId: "#V-072",
        color: "Grey",
        size: "9",
        visible: "1 x pair",
        status: "Active",
      },
    ],
    discount: { title: "-", secondaryTitle: "-", duration: "-" },
  },
  {
    id: "248",
    sellerName: "Jane Cooper",
    productName: "Leather Belt",
    price: 799,
    status: "Approved",
    quantity: 60,
    productStatus: "Enabled",
    created: "5 May, 2026",
    modified: "6 May, 2026",
    category: "Accessories",
    subCategory: "Belts",
    slug: "classic-leather-belt",
    shortDescription:
      "Genuine leather belt with a polished metal buckle. A timeless accessory for formal and casual outfits.",
    published: true,
    discountTitle: "Combo Deal",
    mediaCount: 3,
    variants: [
      {
        skuId: "#74201",
        variantId: "#V-081",
        color: "Brown",
        size: "34",
        visible: "1 x piece",
        status: "Active",
      },
    ],
    discount: {
      title: "Combo Deal",
      secondaryTitle: "Buy 2 Get 1",
      duration: "10 May – 20 May, 2026",
    },
  },
  {
    id: "247",
    sellerName: "Guy Hawkins",
    productName: "Cotton T-Shirt",
    price: 499,
    status: "Denied",
    quantity: 0,
    productStatus: "Disabled",
    created: "2 May, 2026",
    modified: "3 May, 2026",
    category: "Clothing",
    subCategory: "Casual",
    slug: "basic-cotton-tshirt",
    shortDescription:
      "Soft combed-cotton t-shirt with a relaxed fit. Breathable and perfect for layering or solo wear.",
    published: false,
    discountTitle: "-",
    mediaCount: 2,
    variants: [
      {
        skuId: "#74301",
        variantId: "#V-091",
        color: "White",
        size: "M",
        visible: "1 x piece",
        status: "Draft",
      },
      {
        skuId: "#74302",
        variantId: "#V-092",
        color: "Olive",
        size: "L",
        visible: "1 x piece",
        status: "Draft",
      },
    ],
    discount: { title: "-", secondaryTitle: "-", duration: "-" },
  },
  {
    id: "246",
    sellerName: "Eleanor Pena",
    productName: "Summer Hat",
    price: 350,
    status: "Approved",
    quantity: 25,
    productStatus: "Enabled",
    created: "28 Apr, 2026",
    modified: "29 Apr, 2026",
    category: "Accessories",
    subCategory: "Headwear",
    slug: "straw-summer-hat",
    shortDescription:
      "Wide-brim straw hat offering sun protection with a breezy, stylish look for summer outings.",
    published: true,
    discountTitle: "-",
    mediaCount: 3,
    variants: [
      {
        skuId: "#74401",
        variantId: "#V-101",
        color: "Natural",
        size: "Free",
        visible: "1 x piece",
        status: "Active",
      },
    ],
    discount: { title: "-", secondaryTitle: "-", duration: "-" },
  },
  {
    id: "245",
    sellerName: "Manish Verma",
    productName: "Wireless Earbuds",
    price: 2999,
    status: "Pending",
    quantity: 33,
    productStatus: "Disabled",
    created: "25 Apr, 2026",
    modified: "26 Apr, 2026",
    category: "Electronics",
    subCategory: "Audio",
    slug: "wireless-earbuds-pro",
    shortDescription:
      "True wireless earbuds with active noise cancellation, 24-hour battery life, and a compact charging case.",
    published: false,
    discountTitle: "Launch Offer",
    mediaCount: 4,
    variants: [
      {
        skuId: "#74501",
        variantId: "#V-111",
        color: "White",
        size: "Std",
        visible: "1 x set",
        status: "Active",
      },
      {
        skuId: "#74502",
        variantId: "#V-112",
        color: "Black",
        size: "Std",
        visible: "1 x set",
        status: "Active",
      },
    ],
    discount: {
      title: "Launch Offer",
      secondaryTitle: "20% Off",
      duration: "25 Apr – 5 May, 2026",
    },
  },
];

export function getProductById(id: string): ProductDetails | undefined {
  return productsData.find((product) => product.id === id);
}
