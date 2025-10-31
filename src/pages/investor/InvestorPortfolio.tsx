import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Sprout, TrendingUp, DollarSign, Calendar } from "lucide-react";

const InvestorPortfolio = () => {
  const investments = [
    {
      farm: "Green Valley Organic Farm",
      category: "Vegetables",
      invested: 25000,
      currentValue: 29500,
      returns: 18,
      status: "Active",
      progress: 75,
      startDate: "Jan 2024",
      maturityDate: "Dec 2024",
    },
    {
      farm: "Sunrise Dairy Co.",
      category: "Dairy",
      invested: 15000,
      currentValue: 16800,
      returns: 12,
      status: "Active",
      progress: 60,
      startDate: "Feb 2024",
      maturityDate: "Feb 2025",
    },
    {
      farm: "Mountain Ridge Agriculture",
      category: "Grains",
      invested: 20000,
      currentValue: 24000,
      returns: 20,
      status: "Active",
      progress: 85,
      startDate: "Dec 2023",
      maturityDate: "Nov 2024",
    },
    {
      farm: "Coastal Produce Ltd.",
      category: "Fruits",
      invested: 12000,
      currentValue: 13680,
      returns: 14,
      status: "Active",
      progress: 50,
      startDate: "Mar 2024",
      maturityDate: "Mar 2025",
    },
  ];

  const totalInvested = investments.reduce((sum, inv) => sum + inv.invested, 0);
  const totalValue = investments.reduce((sum, inv) => sum + inv.currentValue, 0);
  const totalReturns = totalValue - totalInvested;
  const avgReturns = ((totalReturns / totalInvested) * 100).toFixed(1);

  return (
    <DashboardLayout role="investor">
      <div className="space-y-6 animate-fade-in">
        <div>
          <h2 className="text-3xl font-bold text-foreground">My Portfolio</h2>
          <p className="text-muted-foreground mt-1">Track your investment performance</p>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <Card className="shadow-soft">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Invested
              </CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">KES {totalInvested.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground mt-1">Across {investments.length} farms</p>
            </CardContent>
          </Card>

          <Card className="shadow-soft">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Current Value
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">KES {totalValue.toLocaleString()}</div>
              <p className="text-xs text-primary mt-1">+KES {totalReturns.toLocaleString()}</p>
            </CardContent>
          </Card>

          <Card className="shadow-soft">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Returns
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{avgReturns}%</div>
              <p className="text-xs text-muted-foreground mt-1">Average ROI</p>
            </CardContent>
          </Card>

          <Card className="shadow-soft">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Active Farms
              </CardTitle>
              <Sprout className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{investments.length}</div>
              <p className="text-xs text-muted-foreground mt-1">All performing well</p>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          {investments.map((investment, index) => (
            <Card key={index} className="shadow-soft hover:shadow-medium transition-all">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Sprout className="h-5 w-5 text-primary" />
                      <CardTitle>{investment.farm}</CardTitle>
                      <Badge variant="secondary">{investment.category}</Badge>
                    </div>
                    <CardDescription className="flex items-center gap-4">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {investment.startDate} - {investment.maturityDate}
                      </span>
                    </CardDescription>
                  </div>
                  <Badge variant={investment.status === "Active" ? "default" : "secondary"}>
                    {investment.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Invested</p>
                    <p className="text-lg font-semibold">KES {investment.invested.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Current Value</p>
                    <p className="text-lg font-semibold text-primary">
                      KES {investment.currentValue.toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Returns</p>
                    <p className="text-lg font-semibold text-primary">+{investment.returns}%</p>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Investment Progress</span>
                    <span className="font-medium">{investment.progress}%</span>
                  </div>
                  <Progress value={investment.progress} className="h-2" />
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" size="sm">View Details</Button>
                  <Button variant="outline" size="sm">Reports</Button>
                  <Button variant="outline" size="sm">Withdraw</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default InvestorPortfolio;
