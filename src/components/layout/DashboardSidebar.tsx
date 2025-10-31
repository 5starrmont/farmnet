import { NavLink } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { Sprout, LayoutDashboard, User, TrendingUp, DollarSign, Package, ShoppingCart, LogOut } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

interface DashboardSidebarProps {
  role: "farmer" | "investor" | "supplier" | "buyer" | "admin";
}

const roleMenuItems = {
  farmer: [
    { title: "Dashboard", url: "/farmer/dashboard", icon: LayoutDashboard },
    { title: "My Profile", url: "/farmer/profile", icon: User },
    { title: "Investments", url: "/farmer/investments", icon: TrendingUp },
    { title: "Expenses", url: "/farmer/expenses", icon: DollarSign },
  ],
  investor: [
    { title: "Dashboard", url: "/investor/dashboard", icon: LayoutDashboard },
    { title: "Browse Farms", url: "/investor/browse", icon: Sprout },
    { title: "My Portfolio", url: "/investor/portfolio", icon: TrendingUp },
    { title: "My Profile", url: "/investor/profile", icon: User },
  ],
  supplier: [
    { title: "Dashboard", url: "/supplier/dashboard", icon: LayoutDashboard },
    { title: "My Products", url: "/supplier/products", icon: Package },
    { title: "Orders", url: "/supplier/orders", icon: ShoppingCart },
  ],
  buyer: [
    { title: "Dashboard", url: "/buyer/dashboard", icon: LayoutDashboard },
    { title: "Marketplace", url: "/buyer/marketplace", icon: ShoppingCart },
    { title: "My Orders", url: "/buyer/orders", icon: Package },
  ],
  admin: [
    { title: "Dashboard", url: "/admin/dashboard", icon: LayoutDashboard },
    { title: "Manage Farmers", url: "/admin/farmers", icon: User },
    { title: "Transactions", url: "/admin/transactions", icon: DollarSign },
  ],
};

export function DashboardSidebar({ role }: DashboardSidebarProps) {
  const { state } = useSidebar();
  const { signOut } = useAuth();
  const items = roleMenuItems[role];
  const isCollapsed = state === "collapsed";

  const handleSignOut = async () => {
    await signOut();
  };

  return (
    <Sidebar collapsible="icon">
      <div className="p-4 border-b flex items-center gap-2">
        {!isCollapsed && (
          <>
            <Sprout className="h-6 w-6 text-primary" />
            <span className="font-bold text-lg">FarmNet</span>
          </>
        )}
        {isCollapsed && <Sprout className="h-6 w-6 text-primary mx-auto" />}
      </div>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      end
                      className={({ isActive }) =>
                        isActive
                          ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                          : "hover:bg-sidebar-accent/50"
                      }
                    >
                      <item.icon className="h-4 w-4" />
                      {!isCollapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup className="mt-auto">
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton onClick={handleSignOut} className="hover:bg-sidebar-accent/50 text-destructive cursor-pointer">
                  <LogOut className="h-4 w-4" />
                  {!isCollapsed && <span>Sign Out</span>}
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
