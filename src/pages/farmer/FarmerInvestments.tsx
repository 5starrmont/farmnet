import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { TrendingUp, Plus, Users, DollarSign } from "lucide-react";

const FarmerInvestments = () => {
  const investments = [
    {
      title: "Organic Vegetables Q1 2024",
      goal: 50000,
      raised: 45000,
      investors: 23,
      status: "Active",
      returns: "18%",
      deadline: "30 days left"
    },
    {
      title: "Dairy Expansion Project",
      goal: 75000,
      raised: 52000,
      investors: 18,
      status: "Active",
      returns: "15%",
      deadline: "45 days left"
    },
    {
      title: "Crop Rotation Initiative",
      goal: 30000,
      raised: 30000,
      investors: 15,
      status: "Funded",
      returns: "20%",
      deadline: "Completed"
    },
  ];

  return (
    <DashboardLayout role="farmer">
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-foreground">Investment Opportunities</h2>
            <p className="text-muted-foreground mt-1">Create and manage funding requests</p>
          </div>
          <Button variant="hero" size="lg">
            <Plus className="mr-2 h-5 w-5" />
            Create New Investment
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card className="shadow-soft">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Raised
              </CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$127,000</div>
              <p className="text-xs text-muted-foreground mt-1">Across all projects</p>
            </CardContent>
          </Card>

          <Card className="shadow-soft">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Investors
              </CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">56</div>
              <p className="text-xs text-muted-foreground mt-1">Active backers</p>
            </CardContent>
          </Card>

          <Card className="shadow-soft">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Avg Returns
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">17.6%</div>
              <p className="text-xs text-muted-foreground mt-1">Annual ROI</p>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          {investments.map((investment, index) => (
            <Card key={index} className="shadow-soft hover:shadow-medium transition-all">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle>{investment.title}</CardTitle>
                    <CardDescription className="mt-2">
                      {investment.investors} investors • {investment.returns} expected returns
                    </CardDescription>
                  </div>
                  <Badge variant={investment.status === "Funded" ? "default" : "secondary"}>
                    {investment.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Funding Progress</span>
                    <span className="font-medium">
                      ${investment.raised.toLocaleString()} / ${investment.goal.toLocaleString()}
                    </span>
                  </div>
                  <Progress value={(investment.raised / investment.goal) * 100} className="h-2" />
                  <p className="text-xs text-muted-foreground mt-1">
                    {Math.round((investment.raised / investment.goal) * 100)}% funded • {investment.deadline}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">View Details</Button>
                  <Button variant="outline" size="sm">Manage</Button>
                  <Button variant="outline" size="sm">Analytics</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default FarmerInvestments;
