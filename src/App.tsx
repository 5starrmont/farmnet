import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import { apiFetch } from "./lib/api";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import FarmerDashboard from "./pages/farmer/FarmerDashboard";
import FarmerProfile from "./pages/farmer/FarmerProfile";
import FarmerInvestments from "./pages/farmer/FarmerInvestments";
import FarmerExpenses from "./pages/farmer/FarmerExpenses";
import FarmerProducts from "./pages/farmer/FarmerProducts";
import FarmerContact from "./pages/farmer/FarmerContact";
import FarmerInvestors from "./pages/farmer/FarmerInvestors";
import FarmerManageInvestment from "./pages/farmer/FarmerManageInvestment";
import FarmerCashflow from "./pages/farmer/FarmerCashflow";
import FarmerCreateInvestment from "./pages/farmer/FarmerCreateInvestment";
import FarmerAnalytics from "./pages/farmer/FarmerAnalytics";
import FarmerCredit from "./pages/farmer/FarmerCredit";
import InvestorDashboard from "./pages/investor/InvestorDashboard";
import InvestorBrowse from "./pages/investor/InvestorBrowse";
import InvestorPortfolio from "./pages/investor/InvestorPortfolio";
import InvestorProfile from "./pages/investor/InvestorProfile";
import InvestorInvest from "./pages/investor/InvestorInvest";
import SupplierDashboard from "./pages/supplier/SupplierDashboard";
import SupplierProducts from "./pages/supplier/SupplierProducts";
import SupplierOrders from "./pages/supplier/SupplierOrders";
import BuyerDashboard from "./pages/buyer/BuyerDashboard";
import BuyerMarketplace from "./pages/buyer/BuyerMarketplace";
import BuyerOrders from "./pages/buyer/BuyerOrders";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminFarmers from "./pages/admin/AdminFarmers";
import AdminTransactions from "./pages/admin/AdminTransactions";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => {
  useEffect(() => {
    apiFetch<{ status: string }>("/health")
      .then((r) => console.log("API health:", r))
      .catch((e) => console.warn("API health check failed:", e.message));
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/auth" element={<Auth />} />
          
          {/* Farmer Routes */}
          <Route path="/farmer/dashboard" element={<FarmerDashboard />} />
          <Route path="/farmer/profile" element={<FarmerProfile />} />
          <Route path="/farmer/investments" element={<FarmerInvestments />} />
          <Route path="/farmer/investments/new" element={<FarmerCreateInvestment />} />
          <Route path="/farmer/analytics" element={<FarmerAnalytics />} />
          <Route path="/farmer/expenses" element={<FarmerExpenses />} />
          <Route path="/farmer/products" element={<FarmerProducts />} />
          <Route path="/farmer/contact" element={<FarmerContact />} />
          <Route path="/farmer/contact/:investmentId" element={<FarmerInvestors />} />
          {/* Aliases for Manage Investments */}
          <Route path="/farmer/manage" element={<FarmerContact />} />
          <Route path="/farmer/manage/:investmentId" element={<FarmerManageInvestment />} />
          <Route path="/farmer/manage/:investmentId/investors" element={<FarmerInvestors />} />
          <Route path="/farmer/manage/:investmentId/cashflow" element={<FarmerCashflow />} />
          <Route path="/farmer/credit" element={<FarmerCredit />} />
          
          {/* Investor Routes */}
          <Route path="/investor/dashboard" element={<InvestorDashboard />} />
          <Route path="/investor/profile" element={<InvestorProfile />} />
          <Route path="/investor/browse" element={<InvestorBrowse />} />
          <Route path="/investor/portfolio" element={<InvestorPortfolio />} />
          <Route path="/investor/invest/:investmentId" element={<InvestorInvest />} />
          
          {/* Supplier Routes */}
          <Route path="/supplier/dashboard" element={<SupplierDashboard />} />
          <Route path="/supplier/products" element={<SupplierProducts />} />
          <Route path="/supplier/orders" element={<SupplierOrders />} />
          
          {/* Buyer Routes */}
          <Route path="/buyer/dashboard" element={<BuyerDashboard />} />
          <Route path="/buyer/marketplace" element={<BuyerMarketplace />} />
          <Route path="/buyer/orders" element={<BuyerOrders />} />
          
          {/* Admin Routes */}
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/farmers" element={<AdminFarmers />} />
          <Route path="/admin/transactions" element={<AdminTransactions />} />
          
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
