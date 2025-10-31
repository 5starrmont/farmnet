import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Package, Plus } from "lucide-react";

const FarmerProducts = () => {
  const products = [
    { id: 1, name: "Fresh Tomatoes", qty: "200 kg", price: "KES 120/kg" },
    { id: 2, name: "Kales (Sukuma Wiki)", qty: "150 bunches", price: "KES 25/bunch" },
  ];

  return (
    <DashboardLayout role="farmer">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">My Products</h2>
          <Button variant="hero">
            <Plus className="mr-2 h-4 w-4" />
            Add Product
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Current Listings</CardTitle>
          </CardHeader>
          <CardContent>
            {products.length === 0 ? (
              <div className="text-center text-muted-foreground py-8">
                <Package className="h-12 w-12 mx-auto mb-4 opacity-50" />
                No products listed yet.
              </div>
            ) : (
              <div className="grid gap-3">
                {products.map((p) => (
                  <div key={p.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <p className="font-medium">{p.name}</p>
                      <p className="text-sm text-muted-foreground">{p.qty}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">{p.price}</p>
                      <div className="flex gap-2 mt-2">
                        <Button variant="outline" size="sm">Edit</Button>
                        <Button variant="destructive" size="sm">Remove</Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default FarmerProducts;


