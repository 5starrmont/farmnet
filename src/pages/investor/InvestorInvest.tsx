import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { apiFetch } from "@/lib/api";

const InvestorInvest = () => {
  const { investmentId } = useParams();
  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState("mpesa");
  const [reference, setReference] = useState("");
  const { toast } = useToast();
  const navigate = useNavigate();

  const onInvest = async (e: React.FormEvent) => {
    e.preventDefault();
    const amt = Number(amount);
    if (!amt || amt <= 0) return;
    try {
      await apiFetch("/investor/invest", {
        method: "POST",
        body: JSON.stringify({ investmentId: Number(investmentId), amount: amt, paymentMethod: method, reference }),
      });
      toast({ title: "Investment successful", description: "Your funds have been recorded." });
      navigate("/investor/portfolio");
    } catch (err: any) {
      toast({ title: "Failed to invest", description: err?.message || "Error", variant: "destructive" });
    }
  };

  return (
    <DashboardLayout role="investor">
      <div className="space-y-6">
        <h2 className="text-2xl font-bold">Invest in Farm</h2>
        <Card>
          <CardHeader>
            <CardTitle>Enter Amount (KES)</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="grid gap-3 md:grid-cols-3" onSubmit={onInvest}>
              <Input className="md:col-span-1" value={amount} onChange={(e) => setAmount(e.target.value)} inputMode="numeric" placeholder="Amount e.g. 50000" />
              <Select value={method} onValueChange={setMethod}>
                <SelectTrigger className="md:col-span-1">
                  <SelectValue placeholder="Payment Method" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="mpesa">M-Pesa</SelectItem>
                  <SelectItem value="crypto">Crypto</SelectItem>
                  <SelectItem value="bank">Bank</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
              <Input className="md:col-span-1" value={reference} onChange={(e) => setReference(e.target.value)} placeholder="Reference (optional)" />
              <div className="md:col-span-3 flex gap-2">
                <Button type="submit" variant="hero" className="flex-1">Invest Now</Button>
                <Button type="button" variant="outline" onClick={() => navigate(-1)}>Cancel</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default InvestorInvest;


