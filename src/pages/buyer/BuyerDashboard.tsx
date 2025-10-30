import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Package, DollarSign, TrendingUp } from "lucide-react";

const BuyerDashboard = () => {
  const stats = [
    {
      title: "Total Orders",
      value: "34",
      change: "+8 this month",
      icon: ShoppingCart,
    },
    {
      title: "Pending Deliveries",
      value: "5",
      change: "3 arriving today",
      icon: Package,
    },
    {
      title: "Total Spent",
      value: "$6,780",
      change: "+12% from last month",
      icon: DollarSign,
    },
    {
      title: "Savings",
      value: "$890",
      change: "vs market price",
      icon: TrendingUp,
    },
  ];

  const recentOrders = [
    { farm: "Green Valley Organic", product: "Fresh Tomatoes 20kg", amount: "$145", status: "Delivered", date: "Today" },
    { farm: "Sunrise Dairy Co.", product: "Raw Milk 50L", amount: "$89", status: "In Transit", date: "Tomorrow" },
    { farm: "Mountain Ridge Farm", product: "Organic Lettuce 10kg", amount: "$67", status: "Processing", date: "2 days" },
  ];

  const featuredProduce = [
    { 
      farm: "Valley Fresh Farms", 
      product: "Organic Strawberries", 
      price: "$8/kg", 
      available: "50kg",
      quality: "Premium"
    },
    { 
      farm: "Coastal Produce Ltd.", 
      product: "Fresh Avocados", 
      price: "$12/kg", 
      available: "30kg",
      quality: "Grade A"
    },
  ];

  return (
    <DashboardLayout role="buyer">
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-foreground">Buyer Dashboard</h2>
            <p className="text-muted-foreground mt-1">Fresh produce direct from farms</p>
          </div>
          <Button variant="hero" size="lg">
            <ShoppingCart className="mr-2 h-5 w-5" />
            Browse Marketplace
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
              <CardDescription>Track your purchases</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentOrders.map((order, index) => (
                  <div key={index} className="flex items-center justify-between pb-4 border-b last:border-0">
                    <div className="flex-1">
                      <p className="font-medium">{order.farm}</p>
                      <p className="text-sm text-muted-foreground">{order.product}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-primary">{order.amount}</p>
                      <Badge variant={order.status === "Delivered" ? "default" : "secondary"} className="text-xs">
                        {order.status}
                      </Badge>
                      <p className="text-xs text-muted-foreground mt-1">{order.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle>Featured Produce</CardTitle>
              <CardDescription>Fresh picks available now</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {featuredProduce.map((item, index) => (
                <Card key={index} className="border-2 hover:border-primary transition-all">
                  <CardContent className="pt-4">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <Badge variant="secondary" className="mb-2">{item.quality}</Badge>
                        <h4 className="font-semibold">{item.product}</h4>
                        <p className="text-sm text-muted-foreground">{item.farm}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-primary text-lg">{item.price}</p>
                        <p className="text-xs text-muted-foreground">{item.available} available</p>
                      </div>
                    </div>
                    <Button className="w-full mt-3" size="sm">Add to Cart</Button>
                  </CardContent>
                </Card>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default BuyerDashboard;
