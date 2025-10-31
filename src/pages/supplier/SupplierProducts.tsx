import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Package, Plus, Edit, Trash2 } from "lucide-react";

const SupplierProducts = () => {
  const products = [
    {
      name: "Organic Fertilizer 50kg",
      category: "Fertilizers",
      price: "$125",
      stock: 150,
      sold: 45,
      status: "Active",
      image: "🌱"
    },
    {
      name: "Premium Seeds Mix",
      category: "Seeds",
      price: "$89",
      stock: 200,
      sold: 38,
      status: "Active",
      image: "🌾"
    },
    {
      name: "Irrigation Kit Pro",
      category: "Equipment",
      price: "$340",
      stock: 25,
      sold: 22,
      status: "Active",
      image: "💧"
    },
    {
      name: "Bio Pesticide 10L",
      category: "Pesticides",
      price: "$76",
      stock: 80,
      sold: 34,
      status: "Active",
      image: "🧪"
    },
    {
      name: "Composting System",
      category: "Equipment",
      price: "$450",
      stock: 5,
      sold: 12,
      status: "Low Stock",
      image: "♻️"
    },
  ];

  return (
    <DashboardLayout role="supplier">
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-foreground">My Products</h2>
            <p className="text-muted-foreground mt-1">Manage your product catalog</p>
          </div>
          <Button variant="hero" size="lg">
            <Plus className="mr-2 h-5 w-5" />
            Add New Product
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product, index) => (
            <Card key={index} className="shadow-soft hover:shadow-medium transition-all">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="text-4xl">{product.image}</div>
                    <div>
                      <CardTitle className="text-lg">{product.name}</CardTitle>
                      <Badge variant="secondary" className="mt-1">{product.category}</Badge>
                    </div>
                  </div>
                  <Badge variant={product.status === "Low Stock" ? "destructive" : "default"}>
                    {product.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div>
                    <p className="text-xs text-muted-foreground">Price</p>
                    <p className="font-semibold text-primary">{product.price}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Stock</p>
                    <p className="font-semibold">{product.stock}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Sold</p>
                    <p className="font-semibold">{product.sold}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1">
                    <Edit className="h-3 w-3 mr-1" />
                    Edit
                  </Button>
                  <Button variant="outline" size="sm">
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default SupplierProducts;
