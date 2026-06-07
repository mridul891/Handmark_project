const PATHS = {
  HOME: "/",
  AUTH: "/auth",
  DASHBOARD: "/dashboard",
  SELLER_DASHBOARD: "/dashboard/seller",
  BUYER_DASHBOARD: "/dashboard/buyer",
  ADMIN_DASHBOARD: "/dashboard/admin",
  PRODUCTS: "/dashboard/products",
  ORDERS: "/dashboard/orders",
};

export const ROUTES = {
  ROOT: PATHS.HOME,
  AUTH: {
    SELLER: {
      LOGIN: `${PATHS.AUTH}/seller/login`,
      SIGNUP: `${PATHS.AUTH}/seller/signup`,
    },
    BUYER: {
      LOGIN: `${PATHS.AUTH}/buyer/login`,
      SIGNUP: `${PATHS.AUTH}/buyer/signup`,
    },
    ADMIN: {
      LOGIN: `${PATHS.AUTH}/admin/login`,
      SIGNUP: `${PATHS.AUTH}/admin/signup`,
    },
  },
  DASHBOARD: {
    ADMIN: {
      ROOT: PATHS.ADMIN_DASHBOARD,
      SETTINGS: {
        CATEGORIES: `${PATHS.ADMIN_DASHBOARD}/settings/categories`,
      },
    },
    SELLER: {
      ROOT: PATHS.SELLER_DASHBOARD,
    },
    PRODUCTS: {
      ROOT: PATHS.PRODUCTS,
    },
    ORDERS: {
      ROOT: PATHS.ORDERS,
    },
    BUYER: {
      ROOT: PATHS.BUYER_DASHBOARD,
    },
  },
};
