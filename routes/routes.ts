export enum AppRoutes {
  Home = "/",
  Shop = "/shop",
  ShopOffers = "/shop?offers=1",
  Brand = "/brand/:id",
  Product = "/product/:id",
  Compare = "/compare",
  Wishlist = "/wishlist",
  Cart = "/cart",
  Checkout = "/checkout",
  Order = "/order/:id",
  PaymentStatus = "/payment-status/:id",
  Track = "/track",
  Login = "/login",
  Register = "/register",
  Account = "/account",
  Rewards = "/rewards",
  Affiliates = "/affiliates",
  AffiliateDashboard = "/affiliate/dashboard/:id",
  About = "/about",
  Help = "/help",
  Returns = "/returns",
  Privacy = "/privacy",
  Contact = "/contact",

  Admin = "/admin",
  AdminTab = "/admin/:tab",
  AdminOverview = "/admin/overview",
  AdminProducts = "/admin/products",
  AdminProductEditor = "/admin/products/editor",
  AdminBrands = "/admin/brands",
  AdminBrandEditor = "/admin/brands/editor",
  AdminCategories = "/admin/categories",
  AdminCategoryEditor = "/admin/categories/editor",
  AdminOrders = "/admin/orders",
  AdminPromotions = "/admin/promotions",
  AdminAffiliates = "/admin/affiliates",
  AdminRewards = "/admin/rewards",
  AdminCustomers = "/admin/customers",
  AdminIntegrations = "/admin/integrations",
  AdminSettings = "/admin/settings",
  AdminTeam = "/admin/team",
  AdminProfile = "/admin/profile",
}

export interface AdminNavItem {
  tab: string;
  href: AppRoutes;
  label: string;
  icon: string;
}

export const AdminNavItems: AdminNavItem[] = [
  { tab: "overview", href: AppRoutes.AdminOverview, label: "Overview", icon: "mdi:view-grid-outline" },
  { tab: "products", href: AppRoutes.AdminProducts, label: "Products", icon: "mdi:clock-outline" },
  { tab: "brands", href: AppRoutes.AdminBrands, label: "Brands", icon: "mdi:tag-multiple-outline" },
  { tab: "categories", href: AppRoutes.AdminCategories, label: "Categories", icon: "mdi:shape-outline" },
  { tab: "orders", href: AppRoutes.AdminOrders, label: "Orders", icon: "mdi:shopping-outline" },
  { tab: "promotions", href: AppRoutes.AdminPromotions, label: "Promotions", icon: "mdi:tag-outline" },
  { tab: "affiliates", href: AppRoutes.AdminAffiliates, label: "Affiliates", icon: "mdi:account-group-outline" },
  { tab: "rewards", href: AppRoutes.AdminRewards, label: "Rewards", icon: "mdi:gift-outline" },
  { tab: "customers", href: AppRoutes.AdminCustomers, label: "Customers", icon: "mdi:account-multiple-outline" },
  { tab: "integrations", href: AppRoutes.AdminIntegrations, label: "Integrations", icon: "mdi:power-plug-outline" },
  { tab: "settings", href: AppRoutes.AdminSettings, label: "Settings", icon: "mdi:cog-outline" },
  { tab: "team", href: AppRoutes.AdminTeam, label: "Team", icon: "mdi:shield-account-outline" },
  { tab: "profile", href: AppRoutes.AdminProfile, label: "My account", icon: "mdi:account-circle-outline" },
];

/** Replace `:param` placeholders in an AppRoutes pattern with URL-encoded values. */
export function buildRoute(
  route: AppRoutes | string,
  params: Record<string, string | number> = {}
): string {
  let path = String(route);
  for (const [key, value] of Object.entries(params)) {
    path = path.replace(`:${key}`, encodeURIComponent(String(value)));
  }
  return path;
}
