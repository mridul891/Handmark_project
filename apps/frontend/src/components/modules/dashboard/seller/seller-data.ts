export type SellerStatus = "Pending" | "Approved" | "Denied";

export interface Seller {
  id: string;
  name: string;
  status: SellerStatus;
  email: string;
  phone: string;
  zip: string;
  country: string;
  state: string;
  website: string;
  since: string;
}

export const sellersData: Seller[] = [
  {
    id: "512",
    name: "Manish Verma",
    status: "Pending",
    email: "qwerty@example.com",
    phone: "9998934843",
    zip: "221001",
    country: "India",
    state: "Uttar Pradesh",
    website: "Main Website",
    since: "7 Apr, 2026",
  },
  {
    id: "509",
    name: "Manish Verma",
    status: "Pending",
    email: "fffsdfsdfdsf@example.com",
    phone: "9998934843",
    zip: "221001",
    country: "India",
    state: "Uttar Pradesh",
    website: "Main Website",
    since: "2 Apr, 2026",
  },
  {
    id: "506",
    name: "Manish Verma",
    status: "Approved",
    email: "test11@example.com",
    phone: "9998934843",
    zip: "221001",
    country: "India",
    state: "Uttar Pradesh",
    website: "Main Website",
    since: "2 Apr, 2026",
  },
  {
    id: "503",
    name: "Manish Verma",
    status: "Approved",
    email: "test@example.com",
    phone: "-",
    zip: "-",
    country: "-",
    state: "-",
    website: "Main Website",
    since: "2 Apr, 2026",
  },
  {
    id: "502",
    name: "Manish Verma",
    status: "Approved",
    email: "testtseller@example.com",
    phone: "-",
    zip: "-",
    country: "-",
    state: "-",
    website: "Main Website",
    since: "2 Apr, 2026",
  },
  {
    id: "501",
    name: "Manish Verma",
    status: "Approved",
    email: "testseller@example.com",
    phone: "-",
    zip: "-",
    country: "-",
    state: "-",
    website: "Main Website",
    since: "2 Apr, 2026",
  },
  {
    id: "500",
    name: "Manish Verma",
    status: "Approved",
    email: "sdfdsf@example.com",
    phone: "-",
    zip: "-",
    country: "-",
    state: "-",
    website: "Main Website",
    since: "1 Apr, 2026",
  },
  {
    id: "499",
    name: "Manish Verma",
    status: "Approved",
    email: "seller@example.com",
    phone: "-",
    zip: "-",
    country: "-",
    state: "-",
    website: "Main Website",
    since: "1 Apr, 2026",
  },
  {
    id: "327",
    name: "Manisha Deshmukh",
    status: "Pending",
    email: "manisha2899@gmail.com",
    phone: "-",
    zip: "411016",
    country: "India",
    state: "Maharashtra",
    website: "Main Website",
    since: "11 Mar, 2026",
  },
  {
    id: "307",
    name: "Rathod Manishaben Dipakbhai",
    status: "Pending",
    email: "ahirmanisha.1985@gmail.com",
    phone: "-",
    zip: "360004",
    country: "India",
    state: "Gujarat",
    website: "Main Website",
    since: "9 Mar, 2026",
  },
  {
    id: "226",
    name: "Manisha Thapa",
    status: "Approved",
    email: "kroshya31@gmail.com",
    phone: "-",
    zip: "248002",
    country: "India",
    state: "Uttarakhand",
    website: "Main Website",
    since: "27 Feb, 2026",
  },
  {
    id: "74",
    name: "Manish Verma",
    status: "Approved",
    email: "brv.manish@gmail.com",
    phone: "-",
    zip: "382424",
    country: "India",
    state: "Uttar Pradesh",
    website: "Main Website",
    since: "15 Dec, 2025",
  },
];

export interface SellerAddress {
  firstName: string;
  lastName: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  phone: string;
}

export interface SellerDetails extends Seller {
  lastLoggedIn: string;
  accountLock: string;
  confirmedEmail: string;
  accountCreated: string;
  accountCreatedIn: string;
  customerGroup: string;
  mobileNumber: string;
  companyLegalName: string;
  associateWebsite: string;
  sellCategory: string;
  group: string;
  disableAutoGroupChange: boolean;
  namePrefix: string;
  firstName: string;
  middleName: string;
  lastName: string;
  nameSuffix: string;
  gstNumber: string;
  enrollmentId: string;
  whoAreYou: string;
  allowRemoteShopping: boolean;
  dateOfBirth: string;
  taxVatNumber: string;
  sendWelcomeEmailFrom: string;
  registrationImages: string;
  uniqueNumber: string;
  sellerManagedByAdmin: boolean;
  billingAddress: SellerAddress;
  shippingAddress: SellerAddress;
  paymentId: string;
}

const splitName = (name: string) => {
  const [firstName, ...rest] = name.trim().split(" ");
  return { firstName, lastName: rest.join(" ") };
};

const buildDefaults = (seller: Seller): SellerDetails => {
  const { firstName, lastName } = splitName(seller.name);
  const address: SellerAddress = {
    firstName,
    lastName,
    street: "-",
    city: "-",
    state: seller.state,
    zip: seller.zip,
    country: seller.country,
    phone: seller.phone,
  };

  return {
    ...seller,
    lastLoggedIn: "-",
    accountLock: "Unlocked",
    confirmedEmail: "Confirmation Not Required",
    accountCreated: seller.since,
    accountCreatedIn: "Default Store View",
    customerGroup: "General",
    mobileNumber: seller.phone,
    companyLegalName: "Handmade India",
    associateWebsite: seller.website,
    sellCategory: "Clothing",
    group: "General",
    disableAutoGroupChange: false,
    namePrefix: "",
    firstName,
    middleName: "",
    lastName,
    nameSuffix: "",
    gstNumber: "",
    enrollmentId: "",
    whoAreYou: "An Artisan",
    allowRemoteShopping: true,
    dateOfBirth: "",
    taxVatNumber: "",
    sendWelcomeEmailFrom: "Default Store View",
    registrationImages: "",
    uniqueNumber: `HMUA${seller.id.padStart(6, "0")}`,
    sellerManagedByAdmin: false,
    billingAddress: { ...address },
    shippingAddress: { ...address },
    paymentId: "",
  };
};

const detailOverrides: Record<string, Partial<SellerDetails>> = {
  "74": {
    paymentId: "brvmanish@gpay",
    firstName: "Manish",
    lastName: "Verma",
    gstNumber: "MAN_2134",
    enrollmentId: "MAN_2134",
    billingAddress: {
      firstName: "Manish",
      lastName: "Verma",
      street: "Test@Test .ctes",
      city: "Ayodhya",
      state: "Uttar Pradesh",
      zip: "382424",
      country: "India",
      phone: "-",
    },
    shippingAddress: {
      firstName: "Manish",
      lastName: "Verma",
      street: "Test@Test .ctes",
      city: "Ayodhya",
      state: "Uttar Pradesh",
      zip: "382424",
      country: "India",
      phone: "-",
    },
  },
};

export function getSellerById(id: string): SellerDetails | undefined {
  const base = sellersData.find((seller) => seller.id === id);
  if (!base) return undefined;
  return { ...buildDefaults(base), ...detailOverrides[id] };
}
