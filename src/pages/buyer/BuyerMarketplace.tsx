import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ShoppingCart, Search, MapPin } from "lucide-react";

const BuyerMarketplace = () => {
  const products = [
    {
      farm: "Green Valley Organic",
      product: "Fresh Tomatoes",
      price: "$7.25/kg",
      available: "200kg",
      quality: "Premium",
      location: "California",
      organic: true,
      image: "🍅"
    },
    {
      farm: "Sunrise Farms",
      product: "Organic Lettuce",
      price: "$6.50/kg",
      available: "150kg",
      quality: "Grade A",
      location: "Oregon",
      organic: true,
      image: "🥬"
    },
    {
      farm: "Mountain Ridge",
      product: "Fresh Carrots",
      price: "$4.80/kg",
      available: "300kg",
      quality: "Premium",
      location: "Colorado",
      organic: false,
      image: "🥕"
    },
    {
      farm: "Valley Fresh",
      product: "Strawberries",
      price: "$8.00/kg",
      available: "50kg",
      quality: "Premium",
      location: "Washington",
      organic: true,
      image: "🍓"
    },
    {
      farm: "Coastal Produce",
      product: "Avocados",
      price: "$12.00/kg",
      available: "30kg",
      quality: "Grade A",
      location: "California",
      organic: true,
      image: "🥑"
    },
    {
      farm: "Highland Ranch",
      product: "Bell Peppers",
      price: "$5.50/kg",
      available: "180kg",
      quality: "Grade A",
      location: "Montana",
      organic: false,
      image: "🫑"
    },
  ];

  return (
    <DashboardLayout role="buyer">
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-foreground">Marketplace</h2>
            <p className="text-muted-foreground mt-1">Fresh produce direct from farms</p>
          </div>
          <Button variant="hero" size="lg">
            <ShoppingCart className="mr-2 h-5 w-5" />
            View Cart (0)
          </Button>
        </div>

        <Card className="shadow-soft">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search produce..." className="pl-9" />
              </div>
              <Select defaultValue="all">
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Produce</SelectItem>
                  <SelectItem value="vegetables">Vegetables</SelectItem>
                  <SelectItem value="fruits">Fruits</SelectItem>
                  <SelectItem value="dairy">Dairy</SelectItem>
                  <SelectItem value="meat">Meat</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="newest">
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Newest</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="popular">Most Popular</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((item, index) => (
            <Card key={index} className="shadow-soft hover:shadow-medium transition-all border-2 hover:border-primary">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="text-5xl mb-2">{item.image}</div>
                  {item.organic && (
                    <Badge variant="default">Organic</Badge>
                  )}
                </div>
                <CardTitle className="text-xl">{item.product}</CardTitle>
                <CardDescription className="flex items-center gap-2 mt-1">
                  <span>{item.farm}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {item.location}
                  </span>
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Badge variant="secondary">{item.quality}</Badge>
                    <p className="text-sm text-muted-foreground mt-1">
                      {item.available} available
                    </p>
                  </div>
                  <p className="text-2xl font-bold text-primary">{item.price}</p>
                </div>
                <Button className="w-full" variant="hero">
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  Add to Cart
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default BuyerMarketplace;
