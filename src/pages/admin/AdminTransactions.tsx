import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Download, TrendingUp, DollarSign, Users } from "lucide-react";

const AdminTransactions = () => {
  const stats = [
    {
      title: "Total Volume",
      value: "$245,680",
      change: "+22% vs last month",
      icon: DollarSign,
    },
    {
      title: "Transactions",
      value: "1,234",
      change: "+156 this week",
      icon: TrendingUp,
    },
    {
      title: "Active Users",
      value: "456",
      change: "Transacting today",
      icon: Users,
    },
  ];

  const transactions = [
    {
      id: "TXN-2024-0125",
      type: "Investment",
      from: "John Smith",
      to: "Green Valley Farm",
      amount: "$5,000",
      status: "Completed",
      date: "Mar 18, 2024 14:32",
      fee: "$25"
    },
    {
      id: "TXN-2024-0124",
      type: "Purchase",
      from: "Sarah Johnson",
      to: "Valley Seeds Co.",
      amount: "$890",
      status: "Completed",
      date: "Mar 18, 2024 12:15",
      fee: "$8.90"
    },
    {
      id: "TXN-2024-0123",
      type: "Investment",
      from: "Mike Wilson",
      to: "Sunrise Dairy",
      amount: "$3,500",
      status: "Pending",
      date: "Mar 18, 2024 10:45",
      fee: "$17.50"
    },
    {
      id: "TXN-2024-0122",
      type: "Withdrawal",
      from: "Green Valley Farm",
      to: "Bank Account",
      amount: "$10,000",
      status: "Processing",
      date: "Mar 17, 2024 16:20",
      fee: "$50"
    },
    {
      id: "TXN-2024-0121",
      type: "Purchase",
      from: "Highland Ranch",
      to: "Organic Supplies Ltd.",
      amount: "$1,240",
      status: "Completed",
      date: "Mar 17, 2024 14:10",
      fee: "$12.40"
    },
    {
      id: "TXN-2024-0120",
      type: "Investment",
      from: "Tech Investor LLC",
      to: "Mountain Ridge Agri",
      amount: "$7,200",
      status: "Completed",
      date: "Mar 17, 2024 09:30",
      fee: "$36"
    },
  ];

  return (
    <DashboardLayout role="admin">
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-foreground">Transactions</h2>
            <p className="text-muted-foreground mt-1">Monitor platform financial activity</p>
          </div>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export Report
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="shadow-soft">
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

        <Card className="shadow-soft">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search transactions..." className="pl-9" />
              </div>
              <Select defaultValue="all">
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="investment">Investment</SelectItem>
                  <SelectItem value="purchase">Purchase</SelectItem>
                  <SelectItem value="withdrawal">Withdrawal</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="all-status">
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all-status">All Status</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="processing">Processing</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          {transactions.map((txn, index) => (
            <Card key={index} className="shadow-soft hover:shadow-medium transition-all">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <CardTitle className="text-lg">{txn.id}</CardTitle>
                      <Badge variant="secondary">{txn.type}</Badge>
                    </div>
                    <CardDescription>{txn.date}</CardDescription>
                  </div>
                  <Badge 
                    variant={
                      txn.status === "Completed" ? "default" : 
                      txn.status === "Pending" ? "secondary" : 
                      "outline"
                    }
                  >
                    {txn.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-5 gap-4 mb-4">
                  <div>
                    <p className="text-sm text-muted-foreground">From</p>
                    <p className="font-medium">{txn.from}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">To</p>
                    <p className="font-medium">{txn.to}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Amount</p>
                    <p className="text-lg font-semibold text-primary">{txn.amount}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Platform Fee</p>
                    <p className="font-medium">{txn.fee}</p>
                  </div>
                  <div className="flex items-end">
                    <Button variant="outline" size="sm" className="w-full">
                      View Details
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminTransactions;
