import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { formatKES, parseKES } from "@/lib/utils/currency";

const InvestorInvest = () => {
  const { investmentId } = useParams();
  const { user } = useAuth();
  const [amount, setAmount] = useState("");
  const [investment, setInvestment] = useState<any>(null);
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchInvestment = async () => {
      const { data } = await supabase
        .from("investments")
        .select("*")
        .eq("id", investmentId)
        .single();

      if (data) setInvestment(data);
    };

    fetchInvestment();
  }, [investmentId]);

  const onInvest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    const amt = parseKES(amount);
    if (!amt || amt <= 0) {
      toast({ title: "Invalid amount", variant: "destructive" });
      return;
    }

    try {
      // Update investment raised amount
      const newRaised = (investment.raised_amount || 0) + amt;
      const { error: updateError } = await supabase
        .from("investments")
        .update({ raised_amount: newRaised })
        .eq("id", investmentId);

      if (updateError) throw updateError;

      // Record investor participation
      const { data: existing } = await supabase
        .from("investment_investors")
        .select("amount")
        .eq("investment_id", investmentId)
        .eq("investor_id", user.id)
        .single();

      if (existing) {
        await supabase
          .from("investment_investors")
          .update({ amount: existing.amount + amt })
          .eq("investment_id", investmentId)
          .eq("investor_id", user.id);
      } else {
        await supabase
          .from("investment_investors")
          .insert({
            investment_id: investmentId,
            investor_id: user.id,
            amount: amt,
          });
      }

      toast({ title: "Investment successful", description: "Your funds have been recorded." });
      navigate("/investor/portfolio");
    } catch (err: any) {
      toast({ title: "Failed to invest", description: err?.message || "Error", variant: "destructive" });
    }
  };

  if (!investment) {
    return (
      <DashboardLayout role="investor">
        <div>Loading...</div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout role="investor">
      <div className="space-y-6">
        <h2 className="text-2xl font-bold">Invest in {investment.name}</h2>
        <Card>
          <CardHeader>
            <CardTitle>Enter Amount</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={onInvest}>
              <div>
                <p className="text-sm text-muted-foreground mb-2">
                  Target: {formatKES(investment.target_amount)} | Raised: {formatKES(investment.raised_amount)}
                </p>
              </div>
              <Input 
                value={amount} 
                onChange={(e) => setAmount(e.target.value)} 
                inputMode="numeric" 
                placeholder="Amount e.g. 50000" 
              />
              <div className="flex gap-2">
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


