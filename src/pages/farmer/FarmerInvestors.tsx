import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MessageCircle, Send } from "lucide-react";
import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import { useMemo, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";

const FarmerInvestors = () => {
  const { investmentId } = useParams();
  const { toast } = useToast();
  const { data } = useQuery({
    queryKey: ["farmer-investors", investmentId],
    queryFn: () => apiFetch<{ items: { name: string; phone?: string; amount?: number; avatar?: string }[] }>(`/farmer/investments/${investmentId}/investors`),
    enabled: !!investmentId,
  });

  const formatKES = (n?: number) => (typeof n === "number" ? `KES ${n.toLocaleString()}` : "—");

  const [chatOpen, setChatOpen] = useState(false);
  const [chatRecipients, setChatRecipients] = useState<{ name: string; phone?: string }[]>([]);
  const [chatBody, setChatBody] = useState("Hello, I’d like to share an update about this investment.");

  const handleOpenChat = (recipients: { name: string; phone?: string }[]) => {
    if (recipients.length === 0) {
      toast({ title: "No recipients", description: "No investors available to message.", variant: "destructive" });
      return;
    }
    setChatRecipients(recipients);
    setChatOpen(true);
  };

  const handleSendChat = () => {
    setChatOpen(false);
    toast({ title: "Message sent", description: `Sent to ${chatRecipients.length} recipient(s).` });
  };

  const handleMessageAll = () => {
    const recips = (data?.items || []).map((i) => ({ name: i.name, phone: i.phone })).filter((r) => r.name);
    handleOpenChat(recips);
  };

  return (
    <DashboardLayout role="farmer">
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-2xl font-bold">Manage Investment</h2>
          <div className="flex items-center gap-2">
            <Button variant="hero" size="sm" onClick={handleMessageAll}>
              <Send className="h-4 w-4 mr-2" /> Message All
            </Button>
            <Link to="/farmer/manage" className="text-sm text-primary underline">Back to investments</Link>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Investor Shares</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-4 bg-muted/40 px-4 py-2 text-sm font-medium rounded-t-lg">
              <div>Investor</div>
              <div className="text-center">Phone</div>
              <div className="text-right">Amount (KES)</div>
              <div className="text-right">Action</div>
            </div>
            <div className="border rounded-b-lg">
              {(data?.items || []).map((inv, idx) => (
                <div key={idx} className="grid grid-cols-4 px-4 py-2 border-t first:border-t-0 items-center gap-2">
                  <div className="flex items-center gap-3">
                    {inv.avatar && (
                      <img src={inv.avatar} alt={inv.name} className="h-8 w-8 rounded-full object-cover" />
                    )}
                    <span>{inv.name}</span>
                  </div>
                  <div className="text-center text-sm">{inv.phone || "—"}</div>
                  <div className="text-right">{formatKES(inv.amount)}</div>
                  <div className="text-right">
                    <Button size="sm" variant="outline" onClick={() => handleOpenChat([{ name: inv.name, phone: inv.phone }])}>
                      <MessageCircle className="h-4 w-4 mr-1" />
                      Message
                    </Button>
                  </div>
                </div>
              ))}
              {(data?.items || []).length === 0 && (
                <div className="px-4 py-6 text-center text-muted-foreground text-sm">No investors found for this investment.</div>
              )}
            </div>
          </CardContent>
        </Card>

        <Dialog open={chatOpen} onOpenChange={setChatOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>New Message</DialogTitle>
            </DialogHeader>
            <div className="space-y-3">
              <div className="text-sm text-muted-foreground">
                To: {chatRecipients.map((r) => r.name).join(", ")}
              </div>
              <Textarea value={chatBody} onChange={(e) => setChatBody(e.target.value)} rows={4} />
            </div>
            <DialogFooter>
              <Button onClick={handleSendChat}>Send</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
};

export default FarmerInvestors;


