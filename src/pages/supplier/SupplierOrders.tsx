import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart } from "lucide-react";

const SupplierOrders = () => {
  const orders = [
    {
      id: "ORD-2024-001",
      buyer: "Green Valley Farm",
      product: "Organic Fertilizer 50kg",
      quantity: 5,
      amount: "$625",
      status: "Processing",
      date: "Mar 18, 2024",
      payment: "Paid"
    },
    {
      id: "ORD-2024-002",
      buyer: "Sunrise Dairy Co.",
      product: "Premium Seeds Mix",
      quantity: 3,
      amount: "$267",
      status: "Shipped",
      date: "Mar 17, 2024",
      payment: "Paid"
    },
    {
      id: "ORD-2024-003",
      buyer: "Mountain Ridge Agri",
      product: "Irrigation Kit Pro",
      quantity: 1,
      amount: "$340",
      status: "Delivered",
      date: "Mar 15, 2024",
      payment: "Paid"
    },
    {
      id: "ORD-2024-004",
      buyer: "Highland Ranch",
      product: "Bio Pesticide 10L",
      quantity: 4,
      amount: "$304",
      status: "Pending",
      date: "Mar 18, 2024",
      payment: "Pending"
    },
    {
      id: "ORD-2024-005",
      buyer: "Valley Vegetable Co-op",
      product: "Composting System",
      quantity: 2,
      amount: "$900",
      status: "Processing",
      date: "Mar 16, 2024",
      payment: "Paid"
    },
  ];

  return (
    <DashboardLayout role="supplier">
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-foreground">Orders</h2>
            <p className="text-muted-foreground mt-1">Manage incoming orders</p>
          </div>
          <Button variant="outline">
            <ShoppingCart className="mr-2 h-4 w-4" />
            Export Orders
          </Button>
        </div>

        <div className="space-y-4">
          {orders.map((order, index) => (
            <Card key={index} className="shadow-soft hover:shadow-medium transition-all">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg">Order {order.id}</CardTitle>
                    <CardDescription className="mt-1">
                      {order.buyer} • {order.date}
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Badge variant={order.status === "Delivered" ? "default" : order.status === "Pending" ? "secondary" : "outline"}>
                      {order.status}
                    </Badge>
                    <Badge variant={order.payment === "Paid" ? "default" : "destructive"}>
                      {order.payment}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-4 gap-4 mb-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Product</p>
                    <p className="font-medium">{order.product}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Quantity</p>
                    <p className="font-medium">{order.quantity} units</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Amount</p>
                    <p className="font-semibold text-primary">{order.amount}</p>
                  </div>
                  <div className="flex items-end gap-2">
                    <Button variant="outline" size="sm">View Details</Button>
                    {order.status === "Pending" && (
                      <Button size="sm" variant="hero">Process</Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default SupplierOrders;
