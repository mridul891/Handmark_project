export type OrderStatus =
  | "Pending"
  | "Processing"
  | "Shipped"
  | "Complete"
  | "On Hold"
  | "Canceled"
  | "Return";
export type OrderApprovalStatus = "Approved" | "Disapproved";

export interface Order {
  id: string;
  purchasePoint: string;
  purchaseDate: string;
  billToName: string;
  shipToName: string;
  grandTotalBase: number;
  grandTotalPurchased: number;
  status: OrderStatus;
  allocatedSources: string;
  approvalStatus: OrderApprovalStatus;
}

export interface OrderItem {
  name: string;
  sku: string;
  price: number;
  quantity: number;
}

export interface OrderDetails extends Order {
  email: string;
  phone: string;
  paymentMethod: string;
  shippingMethod: string;
  billingAddress: string;
  shippingAddress: string;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  tax: number;
}

export const ordersData: Order[] = [
  {
    id: "HM-TEST-1005",
    purchasePoint: "Main Website HandMark Default Store View",
    purchaseDate: "Sep 10, 2025 1:30:00 PM",
    billToName: "MAYUR VANKAR",
    shipToName: "MAYUR VANKAR",
    grandTotalBase: 4400,
    grandTotalPurchased: 4400,
    status: "Complete",
    allocatedSources: "—",
    approvalStatus: "Approved",
  },
  {
    id: "HM-TEST-1004",
    purchasePoint: "Main Website HandMark Default Store View",
    purchaseDate: "Sep 20, 2025 7:30:00 PM",
    billToName: "UMESH SOYA",
    shipToName: "UMESH SOYA",
    grandTotalBase: 3300,
    grandTotalPurchased: 3300,
    status: "Canceled",
    allocatedSources: "—",
    approvalStatus: "Approved",
  },
  {
    id: "HM-TEST-1003",
    purchasePoint: "Main Website HandMark Default Store View",
    purchaseDate: "Sep 15, 2025 2:30:00 PM",
    billToName: "Furkana Samlayawala",
    shipToName: "Furkana Samlayawala",
    grandTotalBase: 8800,
    grandTotalPurchased: 8800,
    status: "Complete",
    allocatedSources: "—",
    approvalStatus: "Approved",
  },
  {
    id: "HM-TEST-1002",
    purchasePoint: "Main Website HandMark Default Store View",
    purchaseDate: "Oct 5, 2025 5:00:00 PM",
    billToName: "MONGAL RANO",
    shipToName: "MONGAL RANO",
    grandTotalBase: 2200,
    grandTotalPurchased: 2200,
    status: "Processing",
    allocatedSources: "—",
    approvalStatus: "Approved",
  },
  {
    id: "HM-TEST-1001",
    purchasePoint: "Main Website HandMark Default Store View",
    purchaseDate: "Oct 1, 2025 3:30:00 PM",
    billToName: "Kinjal Soni",
    shipToName: "Kinjal Soni",
    grandTotalBase: 5500,
    grandTotalPurchased: 5500,
    status: "Pending",
    allocatedSources: "—",
    approvalStatus: "Approved",
  },
  {
    id: "000000146",
    purchasePoint: "Main Website HandMark Default Store View",
    purchaseDate: "May 30, 2026 2:47:10 PM",
    billToName: "test test",
    shipToName: "test test",
    grandTotalBase: 2455,
    grandTotalPurchased: 2455,
    status: "Processing",
    allocatedSources: "—",
    approvalStatus: "Disapproved",
  },
  {
    id: "000000145",
    purchasePoint: "Main Website HandMark Default Store View",
    purchaseDate: "May 30, 2026 2:45:08 PM",
    billToName: "test test",
    shipToName: "test test",
    grandTotalBase: 3004,
    grandTotalPurchased: 3004,
    status: "Pending",
    allocatedSources: "—",
    approvalStatus: "Disapproved",
  },
  {
    id: "000000144",
    purchasePoint: "Main Website HandMark Default Store View",
    purchaseDate: "May 29, 2026 11:20:00 AM",
    billToName: "Ravi Patel",
    shipToName: "Ravi Patel",
    grandTotalBase: 1800,
    grandTotalPurchased: 1800,
    status: "Complete",
    allocatedSources: "—",
    approvalStatus: "Approved",
  },
  {
    id: "000000143",
    purchasePoint: "Main Website HandMark Default Store View",
    purchaseDate: "May 28, 2026 4:10:00 PM",
    billToName: "Sneha Shah",
    shipToName: "Sneha Shah",
    grandTotalBase: 6750,
    grandTotalPurchased: 6750,
    status: "Processing",
    allocatedSources: "—",
    approvalStatus: "Approved",
  },
  {
    id: "000000142",
    purchasePoint: "Main Website HandMark Default Store View",
    purchaseDate: "May 27, 2026 9:05:00 AM",
    billToName: "Amit Joshi",
    shipToName: "Amit Joshi",
    grandTotalBase: 990,
    grandTotalPurchased: 990,
    status: "Canceled",
    allocatedSources: "—",
    approvalStatus: "Disapproved",
  },
  {
    id: "000000141",
    purchasePoint: "Main Website HandMark Default Store View",
    purchaseDate: "May 26, 2026 6:45:00 PM",
    billToName: "Priya Mehta",
    shipToName: "Priya Mehta",
    grandTotalBase: 12500,
    grandTotalPurchased: 12500,
    status: "Complete",
    allocatedSources: "—",
    approvalStatus: "Approved",
  },
  {
    id: "000000140",
    purchasePoint: "Main Website HandMark Default Store View",
    purchaseDate: "May 25, 2026 1:15:00 PM",
    billToName: "Karan Desai",
    shipToName: "Karan Desai",
    grandTotalBase: 3450,
    grandTotalPurchased: 3450,
    status: "Pending",
    allocatedSources: "—",
    approvalStatus: "Approved",
  },
];

const SAMPLE_PRODUCTS = [
  "Handwoven Cotton Throw",
  "Ceramic Glazed Mug",
  "Brass Table Lamp",
  "Jute Storage Basket",
  "Block Print Cushion Cover",
  "Terracotta Planter",
];

const slugify = (value: string) =>
  value
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export function getOrderById(id: string): OrderDetails | undefined {
  const order = ordersData.find((entry) => entry.id === id);
  if (!order) return undefined;

  const firstName = order.billToName.split(" ")[0]?.toLowerCase() || "customer";
  const itemCount = (order.id.charCodeAt(order.id.length - 1) % 3) + 1;

  const items: OrderItem[] = Array.from({ length: itemCount }).map(
    (_, index) => {
      const name = SAMPLE_PRODUCTS[(index + order.id.length) % SAMPLE_PRODUCTS.length];
      const quantity = (index % 2) + 1;
      const price = Math.round(order.grandTotalBase / itemCount / quantity);
      return {
        name,
        sku: `SKU-${slugify(order.id)}-${index + 1}`,
        price,
        quantity,
      };
    },
  );

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const shipping = Math.round(subtotal * 0.02);
  const tax = order.grandTotalBase - subtotal - shipping;

  return {
    ...order,
    email: `${firstName}@example.com`,
    phone: "+91 98765 43210",
    paymentMethod: "Credit Card (Razorpay)",
    shippingMethod: "Standard Delivery (3-5 days)",
    billingAddress: `${order.billToName}\n12, Market Road, Ahmedabad\nGujarat 380001, India`,
    shippingAddress: `${order.shipToName}\n12, Market Road, Ahmedabad\nGujarat 380001, India`,
    items,
    subtotal,
    shipping,
    tax: tax > 0 ? tax : 0,
  };
}
