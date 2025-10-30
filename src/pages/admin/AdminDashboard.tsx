import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Users, DollarSign, TrendingUp, Activity, AlertCircle } from "lucide-react";

const AdminDashboard = () => {
  const stats = [
    {
      title: "Total Users",
      value: "1,234",
      change: "+45 this week",
      icon: Users,
    },
    {
      title: "Total Transactions",
      value: "$245,680",
      change: "+22% this month",
      icon: DollarSign,
    },
    {
      title: "Active Farms",
      value: "456",
      change: "+12 new listings",
      icon: TrendingUp,
    },
    {
      title: "Platform Health",
      value: "98.5%",
      change: "Uptime",
      icon: Activity,
    },
  ];

  const recentActivity = [
    { user: "John Smith", action: "Created investment", farm: "Green Valley Farm", amount: "$5,000", time: "5 mins ago" },
    { user: "Sarah Johnson", action: "Registered as", farm: "Investor", amount: "-", time: "15 mins ago" },
    { user: "Mike Wilson", action: "Listed produce", farm: "Mountain Ridge", amount: "50kg", time: "1 hour ago" },
  ];

  const pendingApprovals = [
    { type: "Farm Listing", user: "Highland Ranch", status: "Review", priority: "High" },
    { type: "Product", user: "Valley Seeds Co.", status: "Pending", priority: "Medium" },
    { type: "Investment", user: "Tech Investor LLC", status: "Verify", priority: "High" },
  ];

  return (
    <DashboardLayout role="admin">
      <div className="space-y-6 animate-fade-in">
        <div>
          <h2 className="text-3xl font-bold text-foreground">Admin Dashboard</h2>
          <p className="text-muted-foreground mt-1">Platform overview and management</p>
        </div>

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

        <div className="grid gap-6 md:grid-cols-2">
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Latest platform activities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-start justify-between pb-4 border-b last:border-0">
                    <div>
                      <p className="font-medium">{activity.user}</p>
                      <p className="text-sm text-muted-foreground">
                        {activity.action} <span className="font-medium">{activity.farm}</span>
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                    </div>
                    <p className="text-sm font-semibold text-primary">{activity.amount}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-soft border-amber-200">
            <CardHeader>
              <div className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-amber-500" />
                <CardTitle>Pending Approvals</CardTitle>
              </div>
              <CardDescription>Items requiring your attention</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pendingApprovals.map((item, index) => (
                  <div key={index} className="flex items-center justify-between pb-4 border-b last:border-0">
                    <div>
                      <p className="font-medium">{item.type}</p>
                      <p className="text-sm text-muted-foreground">{item.user}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={item.priority === "High" ? "destructive" : "secondary"}>
                        {item.priority}
                      </Badge>
                      <Button size="sm" variant="outline">Review</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common administrative tasks</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <Button variant="outline" className="h-auto flex-col py-4">
              <Users className="h-6 w-6 mb-2" />
              <span>Manage Users</span>
            </Button>
            <Button variant="outline" className="h-auto flex-col py-4">
              <DollarSign className="h-6 w-6 mb-2" />
              <span>Transactions</span>
            </Button>
            <Button variant="outline" className="h-auto flex-col py-4">
              <TrendingUp className="h-6 w-6 mb-2" />
              <span>Analytics</span>
            </Button>
            <Button variant="outline" className="h-auto flex-col py-4">
              <Activity className="h-6 w-6 mb-2" />
              <span>System Health</span>
            </Button>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default AdminDashboard;
