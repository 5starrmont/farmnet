import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sprout, MapPin, Users, TrendingUp, Search } from "lucide-react";

const InvestorBrowse = () => {
  const farms = [
    {
      name: "Highland Cattle Ranch",
      location: "Montana, USA",
      category: "Livestock",
      goal: 50000,
      raised: 32000,
      investors: 12,
      returns: "16-18%",
      description: "Sustainable cattle farming with focus on organic practices",
      verified: true
    },
    {
      name: "Valley Vegetable Co-op",
      location: "Oregon, USA",
      category: "Vegetables",
      goal: 30000,
      raised: 18500,
      investors: 8,
      returns: "14-16%",
      description: "Community-supported organic vegetable farm",
      verified: true
    },
    {
      name: "Sunrise Orchard Farms",
      location: "Washington, USA",
      category: "Fruits",
      goal: 45000,
      raised: 28000,
      investors: 15,
      returns: "15-17%",
      description: "Premium apple and cherry orchard expansion",
      verified: false
    },
    {
      name: "Coastal Aquaculture",
      location: "Maine, USA",
      category: "Aquaculture",
      goal: 60000,
      raised: 45000,
      investors: 20,
      returns: "18-20%",
      description: "Sustainable fish farming operation",
      verified: true
    },
  ];

  return (
    <DashboardLayout role="investor">
      <div className="space-y-6 animate-fade-in">
        <div>
          <h2 className="text-3xl font-bold text-foreground">Browse Farms</h2>
          <p className="text-muted-foreground mt-1">Discover investment opportunities</p>
        </div>

        <Card className="shadow-soft">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search farms..." className="pl-9" />
              </div>
              <Select defaultValue="all">
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="livestock">Livestock</SelectItem>
                  <SelectItem value="vegetables">Vegetables</SelectItem>
                  <SelectItem value="fruits">Fruits</SelectItem>
                  <SelectItem value="dairy">Dairy</SelectItem>
                  <SelectItem value="aquaculture">Aquaculture</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="returns">
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="returns">Highest Returns</SelectItem>
                  <SelectItem value="progress">Most Funded</SelectItem>
                  <SelectItem value="investors">Most Investors</SelectItem>
                  <SelectItem value="newest">Newest</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
          {farms.map((farm, index) => (
            <Card key={index} className="shadow-soft hover:shadow-medium transition-all border-2 hover:border-primary">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <CardTitle className="text-xl">{farm.name}</CardTitle>
                      {farm.verified && (
                        <Badge variant="default" className="text-xs">Verified</Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {farm.location}
                      </span>
                      <Badge variant="secondary">{farm.category}</Badge>
                    </div>
                  </div>
                  <Sprout className="h-10 w-10 text-primary" />
                </div>
                <CardDescription className="mt-2">{farm.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Funding Progress</span>
                    <span className="font-medium">
                      ${farm.raised.toLocaleString()} / ${farm.goal.toLocaleString()}
                    </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className="bg-gradient-hero h-2 rounded-full transition-all" 
                      style={{ width: `${(farm.raised / farm.goal) * 100}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center gap-4 text-sm">
                    <span className="flex items-center gap-1 text-muted-foreground">
                      <Users className="h-4 w-4" />
                      {farm.investors} investors
                    </span>
                    <span className="flex items-center gap-1 font-semibold text-primary">
                      <TrendingUp className="h-4 w-4" />
                      {farm.returns}
                    </span>
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <Button className="flex-1" variant="hero">Invest Now</Button>
                  <Button variant="outline">Details</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default InvestorBrowse;
