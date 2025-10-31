import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, DollarSign, Sprout, PieChart } from "lucide-react";

const InvestorDashboard = () => {
  const stats = [
    {
      title: "Total Invested",
      value: "KES 85,000",
      change: "+15% this quarter",
      icon: DollarSign,
    },
    {
      title: "Active Investments",
      value: "8",
      change: "Across 5 farms",
      icon: Sprout,
    },
    {
      title: "Expected Returns",
      value: "KES 12,750",
      change: "15% avg. ROI",
      icon: TrendingUp,
    },
    {
      title: "Portfolio Value",
      value: "KES 97,750",
      change: "+KES 12,750 unrealized",
      icon: PieChart,
    },
  ];

  const portfolio = [
    { farm: "Green Valley Organic Farm", invested: "KES 25,000", returns: "18%", status: "Active", progress: 75 },
    { farm: "Sunrise Dairy Co.", invested: "KES 15,000", returns: "12%", status: "Active", progress: 60 },
    { farm: "Mountain Ridge Agriculture", invested: "KES 20,000", returns: "20%", status: "Active", progress: 85 },
    { farm: "Coastal Produce Ltd.", invested: "KES 12,000", returns: "14%", status: "Active", progress: 50 },
  ];

  const opportunities = [
    { 
      farm: "Highland Cattle Ranch", 
      goal: "KES 50,000", 
      raised: "KES 32,000", 
      investors: 12, 
      returns: "16-18%",
      category: "Livestock"
    },
    { 
      farm: "Valley Vegetable Co-op", 
      goal: "KES 30,000", 
      raised: "KES 18,500", 
      investors: 8, 
      returns: "14-16%",
      category: "Vegetables"
    },
  ];

  return (
    <DashboardLayout role="investor">
      <div className="space-y-6 animate-fade-in">
        {/* Welcome Section */}
        <div>
          <h2 className="text-3xl font-bold text-foreground">Investment Dashboard</h2>
          <p className="text-muted-foreground mt-1">Track your agricultural investments and returns</p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="shadow-soft hover:shadow-medium transition-all">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {stat.title}
                  </CardTitle>
                  <Icon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <p className="text-xs text-muted-foreground mt-1">{stat.change}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Portfolio Performance */}
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle>My Portfolio</CardTitle>
            <CardDescription>Overview of your active investments</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {portfolio.map((item, index) => (
                <div key={index} className="border rounded-lg p-4 hover:shadow-soft transition-all">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h4 className="font-semibold">{item.farm}</h4>
                      <p className="text-sm text-muted-foreground">Invested: {item.invested}</p>
                    </div>
                    <div className="text-right">
                      <Badge variant="outline" className="mb-1">{item.status}</Badge>
                      <p className="text-sm font-semibold text-primary">{item.returns} returns</p>
                    </div>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full transition-all" 
                      style={{ width: `${item.progress}%` }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{item.progress}% progress</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Investment Opportunities */}
        <Card className="shadow-soft">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>New Investment Opportunities</CardTitle>
              <CardDescription>Featured farms seeking funding</CardDescription>
            </div>
            <Button variant="hero">Browse All</Button>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              {opportunities.map((opp, index) => (
                <Card key={index} className="border-2 hover:border-primary transition-all">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{opp.farm}</CardTitle>
                        <Badge variant="secondary" className="mt-2">{opp.category}</Badge>
                      </div>
                      <Sprout className="h-8 w-8 text-primary" />
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="font-medium">{opp.raised} / {opp.goal}</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div 
                          className="bg-gradient-hero h-2 rounded-full" 
                          style={{ width: `${(parseInt(opp.raised.replace(/\D/g, '')) / parseInt(opp.goal.replace(/\D/g, ''))) * 100}%` }}
                        />
                      </div>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{opp.investors} investors</span>
                      <span className="font-semibold text-primary">{opp.returns} returns</span>
                    </div>
                    <Button className="w-full" variant="outline">View Details</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default InvestorDashboard;
