import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sprout, MapPin, Users, TrendingUp, Search } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const InvestorBrowse = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all"); // all | open | funded
  const [sort, setSort] = useState("progress");
  const { data } = useQuery({
    queryKey: ["browse-investments"],
    queryFn: () => apiFetch<{ items: { id: number; name: string; target: number; raised: number; image?: string }[] }>("/farmer/investments"),
  });
  let farms = (data?.items || []).map(i => ({
    id: i.id,
    name: i.name,
    location: "Kenya",
    category: /tea/i.test(i.name) ? "Tea" : /dairy/i.test(i.name) ? "Dairy" : /tomato|vegetable/i.test(i.name) ? "Vegetables" : "Agriculture",
    goal: i.target,
    raised: i.raised,
    investors: (i as any).investors || 0,
    returns: "—",
    description: "Verified Kenyan farm",
    verified: true,
    image: i.image,
  }));

  // status filter
  if (status === "open") farms = farms.filter(f => f.raised < f.goal);
  if (status === "funded") farms = farms.filter(f => f.raised >= f.goal);
  // filter by search
  if (search.trim()) {
    const q = search.toLowerCase();
    farms = farms.filter(f => f.name.toLowerCase().includes(q) || f.category.toLowerCase().includes(q));
  }
  // filter by category
  if (category !== "all") {
    farms = farms.filter(f => f.category.toLowerCase() === category);
  }
  // sort
  farms = farms.sort((a, b) => {
    if (sort === "progress") return (b.raised / b.goal) - (a.raised / a.goal);
    if (sort === "investors") return b.investors - a.investors;
    if (sort === "least") return (a.raised / a.goal) - (b.raised / b.goal);
    return 0;
  });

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
                <Input placeholder="Search farms..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
              </div>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="tea">Tea</SelectItem>
                  <SelectItem value="vegetables">Vegetables</SelectItem>
                  <SelectItem value="dairy">Dairy</SelectItem>
                </SelectContent>
              </Select>
              <Select value={status} onValueChange={setStatus}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="open">Open</SelectItem>
                  <SelectItem value="funded">Funded</SelectItem>
                </SelectContent>
              </Select>
              <Select value={sort} onValueChange={setSort}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="progress">Most Funded</SelectItem>
                  <SelectItem value="least">Least Funded</SelectItem>
                  <SelectItem value="investors">Most Investors</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
          {farms.map((farm, index) => (
            <Card key={farm.id ?? index} className="shadow-soft hover:shadow-medium transition-all border-2 hover:border-primary">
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
                {farm.image && <img src={farm.image} alt={farm.name} className="w-full h-40 object-cover rounded" />}
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Funding Progress</span>
                    <span className="font-medium">KES {farm.raised.toLocaleString()} / KES {farm.goal.toLocaleString()}</span>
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
                  <Button className="flex-1" variant="hero" onClick={() => navigate(`/investor/invest/${farm.id}`)}>Invest Now</Button>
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
