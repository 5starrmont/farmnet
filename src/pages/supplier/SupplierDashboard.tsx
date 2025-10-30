import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Package, DollarSign, ShoppingCart, TrendingUp, Plus } from "lucide-react";

const SupplierDashboard = () => {
  const stats = [
    {
      title: "Total Products",
      value: "45",
      change: "+5 this month",
      icon: Package,
    },
    {
      title: "Total Orders",
      value: "128",
      change: "+23 this week",
      icon: ShoppingCart,
    },
    {
      title: "Revenue",
      value: "$12,450",
      change: "+18% from last month",
      icon: DollarSign,
    },
    {
      title: "Active Listings",
      value: "38",
      change: "7 pending approval",
      icon: TrendingUp,
    },
  ];

  const recentOrders = [
    { buyer: "Green Valley Farm", product: "Organic Fertilizer 50kg", amount: "$125", status: "Processing" },
    { buyer: "Sunrise Dairy Co.", product: "Premium Seeds Mix", amount: "$89", status: "Shipped" },
    { buyer: "Mountain Ridge Agri", product: "Irrigation Kit", amount: "$340", status: "Delivered" },
  ];

  const topProducts = [
    { name: "Organic Fertilizer 50kg", sold: 45, revenue: "$5,625" },
    { name: "Premium Seeds Mix", sold: 38, revenue: "$3,382" },
    { name: "Irrigation Kit", sold: 22, revenue: "$7,480" },
  ];

  return (
    <DashboardLayout role="supplier">
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-foreground">Supplier Dashboard</h2>
            <p className="text-muted-foreground mt-1">Manage your products and orders</p>
          </div>
          <Button variant="hero" size="lg">
            <Plus className="mr-2 h-5 w-5" />
            Add Product
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="shadow-soft hover:shadow-medium transition-all">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {stat.title}
                  </CardTitle>
                  <Icon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <p className="text-xs text-muted-foreground mt-1">{stat.change}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle>Recent Orders</CardTitle>
              <CardDescription>Latest orders from farmers and buyers</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentOrders.map((order, index) => (
                  <div key={index} className="flex items-center justify-between pb-4 border-b last:border-0">
                    <div>
                      <p className="font-medium">{order.buyer}</p>
                      <p className="text-sm text-muted-foreground">{order.product}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-primary">{order.amount}</p>
                      <Badge variant={order.status === "Delivered" ? "default" : "secondary"} className="text-xs">
                        {order.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle>Top Products</CardTitle>
              <CardDescription>Your best selling items</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topProducts.map((product, index) => (
                  <div key={index} className="flex items-center justify-between pb-4 border-b last:border-0">
                    <div>
                      <p className="font-medium">{product.name}</p>
                      <p className="text-sm text-muted-foreground">{product.sold} units sold</p>
                    </div>
                    <p className="font-semibold text-primary">{product.revenue}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default SupplierDashboard;
