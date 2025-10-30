import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Package } from "lucide-react";

const BuyerOrders = () => {
  const orders = [
    {
      id: "ORD-B-2024-001",
      farm: "Green Valley Organic",
      product: "Fresh Tomatoes",
      quantity: "20kg",
      amount: "$145",
      status: "Delivered",
      date: "Mar 18, 2024",
      deliveryDate: "Mar 18, 2024",
      tracking: "TRK123456"
    },
    {
      id: "ORD-B-2024-002",
      farm: "Sunrise Dairy Co.",
      product: "Raw Milk",
      quantity: "50L",
      amount: "$89",
      status: "In Transit",
      date: "Mar 17, 2024",
      deliveryDate: "Mar 19, 2024",
      tracking: "TRK123457"
    },
    {
      id: "ORD-B-2024-003",
      farm: "Mountain Ridge Farm",
      product: "Organic Lettuce",
      quantity: "10kg",
      amount: "$67",
      status: "Processing",
      date: "Mar 18, 2024",
      deliveryDate: "Mar 20, 2024",
      tracking: "TRK123458"
    },
    {
      id: "ORD-B-2024-004",
      farm: "Valley Fresh Farms",
      product: "Strawberries",
      quantity: "5kg",
      amount: "$40",
      status: "Cancelled",
      date: "Mar 15, 2024",
      deliveryDate: "-",
      tracking: "-"
    },
    {
      id: "ORD-B-2024-005",
      farm: "Coastal Produce Ltd.",
      product: "Avocados",
      quantity: "8kg",
      amount: "$96",
      status: "Delivered",
      date: "Mar 12, 2024",
      deliveryDate: "Mar 14, 2024",
      tracking: "TRK123455"
    },
  ];

  return (
    <DashboardLayout role="buyer">
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-foreground">My Orders</h2>
            <p className="text-muted-foreground mt-1">Track your purchases and deliveries</p>
          </div>
          <Button variant="outline">
            <Package className="mr-2 h-4 w-4" />
            Order History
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
                      Placed on {order.date}
                    </CardDescription>
                  </div>
                  <Badge 
                    variant={
                      order.status === "Delivered" ? "default" : 
                      order.status === "Cancelled" ? "destructive" : 
                      "secondary"
                    }
                  >
                    {order.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-5 gap-4 mb-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Farm</p>
                    <p className="font-medium">{order.farm}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Product</p>
                    <p className="font-medium">{order.product}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Quantity</p>
                    <p className="font-medium">{order.quantity}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Total</p>
                    <p className="font-semibold text-primary">{order.amount}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Delivery</p>
                    <p className="font-medium">{order.deliveryDate}</p>
                  </div>
                </div>

                {order.tracking !== "-" && (
                  <div className="pt-3 border-t">
                    <p className="text-sm text-muted-foreground mb-1">Tracking Number</p>
                    <div className="flex items-center justify-between">
                      <code className="text-sm font-mono bg-muted px-2 py-1 rounded">
                        {order.tracking}
                      </code>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">Track Package</Button>
                        {order.status === "Delivered" && (
                          <Button size="sm" variant="hero">Reorder</Button>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default BuyerOrders;
