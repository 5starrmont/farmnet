import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TrendingUp, DollarSign, Users, Package, Plus } from "lucide-react";

const FarmerDashboard = () => {
  const stats = [
    {
      title: "Total Investments",
      value: "$45,000",
      change: "+12% from last month",
      icon: TrendingUp,
      trend: "up",
    },
    {
      title: "Active Investors",
      value: "23",
      change: "+3 new this month",
      icon: Users,
      trend: "up",
    },
    {
      title: "Monthly Expenses",
      value: "$8,500",
      change: "-5% from last month",
      icon: DollarSign,
      trend: "down",
    },
    {
      title: "Products Listed",
      value: "12",
      change: "2 pending approval",
      icon: Package,
      trend: "neutral",
    },
  ];

  const recentInvestments = [
    { investor: "John Smith", amount: "$5,000", project: "Organic Vegetables Q1", date: "2 days ago" },
    { investor: "Sarah Johnson", amount: "$3,500", project: "Dairy Expansion", date: "5 days ago" },
    { investor: "Mike Wilson", amount: "$7,200", project: "Crop Rotation Plan", date: "1 week ago" },
  ];

  return (
    <DashboardLayout role="farmer">
      <div className="space-y-6 animate-fade-in">
        {/* Welcome Section */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-foreground">Welcome back, Farmer!</h2>
            <p className="text-muted-foreground mt-1">Here's what's happening with your farm today</p>
          </div>
          <Button variant="hero" size="lg">
            <Plus className="mr-2 h-5 w-5" />
            Create Investment
          </Button>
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

        {/* Main Content Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* Recent Investments */}
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle>Recent Investments</CardTitle>
              <CardDescription>Your latest funding received</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentInvestments.map((investment, index) => (
                  <div key={index} className="flex items-center justify-between pb-4 border-b last:border-0">
                    <div>
                      <p className="font-medium">{investment.investor}</p>
                      <p className="text-sm text-muted-foreground">{investment.project}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-primary">{investment.amount}</p>
                      <p className="text-xs text-muted-foreground">{investment.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Manage your farm operations</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <Package className="mr-2 h-4 w-4" />
                Add New Product
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <DollarSign className="mr-2 h-4 w-4" />
                Record Expense
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <TrendingUp className="mr-2 h-4 w-4" />
                View Analytics
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Users className="mr-2 h-4 w-4" />
                Contact Investors
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Investment Opportunities */}
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle>Active Investment Opportunities</CardTitle>
            <CardDescription>Projects currently seeking funding</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8 text-muted-foreground">
              <Package className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No active opportunities. Create your first investment project!</p>
              <Button variant="hero" className="mt-4">
                <Plus className="mr-2 h-4 w-4" />
                Create Investment
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default FarmerDashboard;
