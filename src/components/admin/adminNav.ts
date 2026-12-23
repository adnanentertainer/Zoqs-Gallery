import {
  LayoutDashboard,
  Package,
  FolderTree,
  ShoppingBag,
  Users,
  Settings,
  Warehouse,
  Truck,
  ClipboardList,
  FileBarChart,
  Star,
  Images,
  GalleryHorizontal,
  Share2,
  Clapperboard,
  Ticket,
  Megaphone,
  Gift,
  Gem,
  MessageCircle,
  Palette,
  LayoutTemplate,
  type LucideIcon,
} from "lucide-react";
import { SOCIAL_ENGAGEMENT_CAMPAIGNS_ENABLED } from "@/lib/features";

export interface AdminNavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

export const adminNavItems: AdminNavItem[] = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Products", href: "/admin/products", icon: Package },
  { label: "Categories", href: "/admin/categories", icon: FolderTree },
  { label: "Inventory", href: "/admin/inventory", icon: Warehouse },
  { label: "Suppliers", href: "/admin/suppliers", icon: Truck },
  { label: "Purchases", href: "/admin/purchases", icon: ClipboardList },
  { label: "Reports", href: "/admin/reports", icon: FileBarChart },
  { label: "Orders", href: "/admin/orders", icon: ShoppingBag },
  { label: "Promo Codes", href: "/admin/promo-codes", icon: Ticket },
  { label: "Promo Banners", href: "/admin/promo-banners", icon: Megaphone },
  { label: "Mehndi Look", href: "/admin/mehndi-look", icon: Gem },
  ...(SOCIAL_ENGAGEMENT_CAMPAIGNS_ENABLED
    ? [
        {
          label: "Social Campaigns",
          href: "/admin/social-campaigns",
          icon: Gift,
        },
      ]
    : []),
  { label: "Reviews", href: "/admin/reviews", icon: Star },
  { label: "Follow Our Style", href: "/admin/social-posts", icon: Images },
  { label: "Social Auto-Post", href: "/admin/social-media", icon: Share2 },
  {
    label: "WhatsApp Status",
    href: "/admin/whatsapp-status",
    icon: MessageCircle,
  },
  { label: "Reels", href: "/admin/reels", icon: Clapperboard },
  { label: "Customers", href: "/admin/customers", icon: Users },
  { label: "Color Theme", href: "/admin/theme", icon: Palette },
  {
    label: "Layout",
    href: "/admin/layout-template",
    icon: LayoutTemplate,
  },
  {
    label: "Hero Carousel",
    href: "/admin/hero-images",
    icon: GalleryHorizontal,
  },
  { label: "Settings", href: "/admin/settings", icon: Settings },
];
