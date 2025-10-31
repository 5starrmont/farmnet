import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TrendingUp, DollarSign, Users, Package, Plus } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { apiFetch } from "@/lib/api";

const FarmerDashboard = () => {
  const navigate = useNavigate();
  const { data } = useQuery({
    queryKey: ["farmer-dashboard"],
    queryFn: () => apiFetch<{ stats: any[]; recentInvestments: any[]; opportunities: any[] }>("/farmer/dashboard"),
  });

  const { data: inv } = useQuery({
    queryKey: ["farmer-investments-list"],
    queryFn: () => apiFetch<{ items: { id: number; name: string; target: number; raised: number; roi?: number }[] }>("/farmer/investments"),
  });

  const { data: exp } = useQuery({
    queryKey: ["farmer-expenses-summary"],
    queryFn: () => apiFetch<{ totals: { totalExpenses: number } }>("/farmer/expenses-summary"),
  });

  const fmt = (n?: number) => (typeof n === "number" ? `KES ${n.toLocaleString()}` : "—");

  const iconMap: Record<string, any> = {
    TrendingUp,
    Users,
    DollarSign,
    Package,
  };

  const totalRaised = (inv?.items || []).reduce((sum, i) => sum + (i.raised || 0), 0);
  const avgRoi = (inv?.items || []).length
    ? (inv!.items!.reduce((s, i) => s + (i.roi || 0), 0) / inv!.items!.length)
    : 0;

  const stats = [
    {
      title: "Total Investments",
      value: fmt(totalRaised),
      change: "From your active investments",
      icon: DollarSign,
      trend: "up",
    },
    {
      title: "Active Investors",
      value: "23",
      change: "Based on current seed data",
      icon: Users,
      trend: "up",
    },
    {
      title: "Total Expenses",
      value: fmt(exp?.totals.totalExpenses),
      change: "All investments",
      icon: DollarSign,
      trend: "down",
    },
    {
      title: "Avg ROI",
      value: `${avgRoi.toFixed(1)}%`,
      change: "Net profit over base",
      icon: TrendingUp,
      trend: "neutral",
    },
  ].map((s) => ({
    ...s,
    icon: iconMap[s.icon.name] || s.icon,
  }));
  const recentInvestments = data?.recentInvestments || [];
  const opportunities = data?.opportunities || [];

  return (
    <DashboardLayout role="farmer">
      <div className="space-y-6 animate-fade-in">
        {/* Welcome Section */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-foreground">Welcome back, Farmer!</h2>
            <p className="text-muted-foreground mt-1">Here's what's happening with your farm today</p>
          </div>
          <Button variant="hero" size="lg" onClick={() => navigate("/farmer/investments") }>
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
              <Button variant="outline" className="w-full justify-start" onClick={() => navigate("/farmer/products") }>
                <Package className="mr-2 h-4 w-4" />
                Add Product
              </Button>
              <Button variant="outline" className="w-full justify-start" onClick={() => navigate("/farmer/expenses") }>
                <DollarSign className="mr-2 h-4 w-4" />
                Record Expense
              </Button>
              <Button variant="outline" className="w-full justify-start" onClick={() => navigate("/farmer/analytics") }>
                <TrendingUp className="mr-2 h-4 w-4" />
                View Analytics
              </Button>
              <Button variant="outline" className="w-full justify-start" onClick={() => navigate("/farmer/manage") }>
                <Users className="mr-2 h-4 w-4" />
                Manage Investments
              </Button>
              <Button variant="outline" className="w-full justify-start" onClick={() => navigate("/farmer/credit") }>
                <TrendingUp className="mr-2 h-4 w-4" />
                Credit Scoring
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
            {opportunities.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <Package className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No active opportunities. Create your first investment project!</p>
                <Button variant="hero" className="mt-4" onClick={() => navigate("/farmer/investments") }>
                  <Plus className="mr-2 h-4 w-4" />
                  Create Investment
                </Button>
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {opportunities.map((opp, idx) => (
                  <Card key={opp.id ?? idx} className="overflow-hidden cursor-pointer" onClick={() => navigate("/investor/browse") }>
                    <img src={opp.image} alt={opp.name} className="h-40 w-full object-cover" />
                    <CardHeader>
                      <CardTitle className="text-lg">{opp.name}</CardTitle>
                      <CardDescription>
                        Target: {opp.target} · Raised: {opp.raised}
                      </CardDescription>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default FarmerDashboard;
