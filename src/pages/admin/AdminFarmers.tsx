import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Search, MapPin, TrendingUp } from "lucide-react";

const AdminFarmers = () => {
  const farmers = [
    {
      name: "Green Valley Farm",
      owner: "John Doe",
      location: "California, USA",
      farms: 150,
      investments: "$45,000",
      investors: 23,
      status: "Verified",
      joined: "Jan 2024"
    },
    {
      name: "Sunrise Dairy Co.",
      owner: "Sarah Johnson",
      location: "Oregon, USA",
      farms: 200,
      investments: "$32,000",
      investors: 18,
      status: "Verified",
      joined: "Feb 2024"
    },
    {
      name: "Mountain Ridge Agri",
      owner: "Mike Wilson",
      location: "Colorado, USA",
      farms: 180,
      investments: "$28,500",
      investors: 15,
      status: "Pending",
      joined: "Mar 2024"
    },
    {
      name: "Highland Ranch",
      owner: "Emily Brown",
      location: "Montana, USA",
      farms: 300,
      investments: "$0",
      investors: 0,
      status: "Pending",
      joined: "Mar 2024"
    },
    {
      name: "Valley Vegetable Co-op",
      owner: "David Lee",
      location: "Washington, USA",
      farms: 120,
      investments: "$22,000",
      investors: 12,
      status: "Verified",
      joined: "Jan 2024"
    },
  ];

  return (
    <DashboardLayout role="admin">
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-foreground">Manage Farmers</h2>
            <p className="text-muted-foreground mt-1">Review and manage farmer accounts</p>
          </div>
        </div>

        <Card className="shadow-soft">
          <CardContent className="pt-6">
            <div className="flex gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search farmers..." className="pl-9" />
              </div>
              <Button variant="outline">Export Data</Button>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          {farmers.map((farmer, index) => (
            <Card key={index} className="shadow-soft hover:shadow-medium transition-all">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <Avatar className="h-12 w-12">
                      <AvatarFallback>{farmer.owner.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-lg">{farmer.name}</CardTitle>
                      <CardDescription className="mt-1">
                        <span className="font-medium">{farmer.owner}</span> • Joined {farmer.joined}
                      </CardDescription>
                      <div className="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
                        <MapPin className="h-3 w-3" />
                        {farmer.location}
                        <span className="ml-2">•</span>
                        <span>{farmer.farms} acres</span>
                      </div>
                    </div>
                  </div>
                  <Badge variant={farmer.status === "Verified" ? "default" : "secondary"}>
                    {farmer.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Raised</p>
                    <p className="text-lg font-semibold text-primary">{farmer.investments}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Investors</p>
                    <p className="text-lg font-semibold">{farmer.investors}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Performance</p>
                    <div className="flex items-center gap-1">
                      <TrendingUp className="h-4 w-4 text-primary" />
                      <span className="text-lg font-semibold">Good</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 pt-3 border-t">
                  <Button variant="outline" size="sm">View Profile</Button>
                  <Button variant="outline" size="sm">Transactions</Button>
                  {farmer.status === "Pending" && (
                    <>
                      <Button size="sm" variant="hero">Approve</Button>
                      <Button size="sm" variant="destructive">Reject</Button>
                    </>
                  )}
                  {farmer.status === "Verified" && (
                    <Button size="sm" variant="outline">Suspend</Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminFarmers;
