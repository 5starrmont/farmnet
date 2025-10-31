import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DollarSign, TrendingDown, Calendar, Plus } from "lucide-react";

const FarmerExpenses = () => {
  const summary = [
    {
      title: "Total Expenses",
      value: "$24,500",
      change: "This month",
      icon: DollarSign,
    },
    {
      title: "Largest Category",
      value: "Labor",
      change: "$8,500 (35%)",
      icon: TrendingDown,
    },
    {
      title: "This Quarter",
      value: "$68,250",
      change: "-5% vs last quarter",
      icon: Calendar,
    },
  ];

  const expenses = [
    { category: "Labor", description: "Farm workers salary - March", amount: "$8,500", date: "Mar 1, 2024", status: "Paid" },
    { category: "Seeds & Supplies", description: "Organic seed purchase", amount: "$3,200", date: "Mar 5, 2024", status: "Paid" },
    { category: "Equipment", description: "Tractor maintenance", amount: "$1,850", date: "Mar 8, 2024", status: "Paid" },
    { category: "Fertilizer", description: "Organic fertilizer bulk order", amount: "$4,200", date: "Mar 10, 2024", status: "Paid" },
    { category: "Utilities", description: "Electricity and water", amount: "$1,450", date: "Mar 12, 2024", status: "Pending" },
    { category: "Transportation", description: "Fuel and vehicle maintenance", amount: "$890", date: "Mar 15, 2024", status: "Paid" },
  ];

  const categoryTotals = [
    { name: "Labor", amount: "$8,500", percentage: 35 },
    { name: "Fertilizer", amount: "$4,200", percentage: 17 },
    { name: "Seeds & Supplies", amount: "$3,200", percentage: 13 },
    { name: "Equipment", amount: "$1,850", percentage: 8 },
    { name: "Utilities", amount: "$1,450", percentage: 6 },
    { name: "Other", amount: "$5,300", percentage: 21 },
  ];

  return (
    <DashboardLayout role="farmer">
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-foreground">Expense Management</h2>
            <p className="text-muted-foreground mt-1">Track and manage your farm expenses</p>
          </div>
          <Button variant="hero" size="lg">
            <Plus className="mr-2 h-5 w-5" />
            Record Expense
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {summary.map((stat, index) => {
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

        <div className="grid gap-6 md:grid-cols-3">
          <Card className="shadow-soft md:col-span-2">
            <CardHeader>
              <CardTitle>Recent Expenses</CardTitle>
              <CardDescription>Your latest transactions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {expenses.map((expense, index) => (
                  <div key={index} className="flex items-center justify-between pb-4 border-b last:border-0">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-medium">{expense.category}</p>
                        <Badge variant={expense.status === "Paid" ? "default" : "secondary"} className="text-xs">
                          {expense.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{expense.description}</p>
                      <p className="text-xs text-muted-foreground mt-1">{expense.date}</p>
                    </div>
                    <p className="text-lg font-semibold text-primary ml-4">{expense.amount}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle>By Category</CardTitle>
              <CardDescription>Expense breakdown</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {categoryTotals.map((category, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium">{category.name}</span>
                      <span className="text-sm font-semibold">{category.amount}</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all" 
                        style={{ width: `${category.percentage}%` }}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{category.percentage}% of total</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default FarmerExpenses;
