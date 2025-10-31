import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useUserRole } from "@/hooks/useUserRole";
import { useNavigate } from "react-router-dom";
import { Sprout, TrendingUp, Package, ShoppingCart, Shield, Users } from "lucide-react";
import heroImage from "@/assets/hero-farmland.jpg";

const Index = () => {
  const { user } = useAuth();
  const { role } = useUserRole();
  const navigate = useNavigate();

  useEffect(() => {
    if (user && role) {
      navigate(`/${role}/dashboard`);
    }
  }, [user, role, navigate]);
  const features = [
    {
      icon: Sprout,
      title: "For Farmers",
      description: "List your farm, create investment opportunities, and grow your agricultural business with investor support.",
      href: "/auth?role=farmer",
    },
    {
      icon: TrendingUp,
      title: "For Investors",
      description: "Browse verified farms, invest in agricultural projects, and earn returns while supporting sustainable farming.",
      href: "/auth?role=investor",
    },
    {
      icon: Package,
      title: "For Suppliers",
      description: "Connect with farmers directly. List seeds, fertilizers, equipment, and other agricultural supplies.",
      href: "/auth?role=supplier",
    },
    {
      icon: ShoppingCart,
      title: "For Buyers",
      description: "Access fresh produce directly from farms. Build relationships with trusted agricultural producers.",
      href: "/auth?role=buyer",
    },
  ];

  const stats = [
    { value: "500+", label: "Active Farms" },
    { value: "$2M+", label: "Invested" },
    { value: "1000+", label: "Products Listed" },
    { value: "95%", label: "Success Rate" },
  ];

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sprout className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-foreground">FarmNet</span>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" asChild>
              <Link to="/auth">Sign In</Link>
            </Button>
            <Button variant="hero" asChild>
              <Link to="/auth?mode=signup">Get Started</Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="Lush green farmland with organized crop rows"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 to-background" />
        </div>
        
        <div className="container mx-auto px-4 py-24 md:py-32 relative z-10">
          <div className="max-w-3xl mx-auto text-center animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-foreground">
              Connecting Agriculture's
              <span className="block text-primary mt-2">Future Together</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              FarmNet bridges farmers, investors, suppliers, and buyers in one transparent platform.
              Fund sustainable agriculture, trade quality supplies, and access fresh produce directly.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="hero" asChild>
                <Link to="/auth?mode=signup">Join as Farmer</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/auth?mode=signup&role=investor">Invest Now</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Who We Serve</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              FarmNet provides specialized tools and connections for every stakeholder in agriculture
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card 
                  key={index} 
                  className="border-border hover:shadow-medium transition-all duration-300 animate-fade-in bg-gradient-card"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CardHeader>
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                    <CardDescription className="text-base">{feature.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="ghost" className="w-full" asChild>
                      <Link to={feature.href}>Learn More →</Link>
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div className="animate-fade-in">
                <Shield className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Secure Platform</h3>
                <p className="text-muted-foreground">
                  Bank-level security with verified users and transparent transactions
                </p>
              </div>
              <div className="animate-fade-in" style={{ animationDelay: "100ms" }}>
                <Users className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Verified Community</h3>
                <p className="text-muted-foreground">
                  All farmers and suppliers undergo verification for trustworthy partnerships
                </p>
              </div>
              <div className="animate-fade-in" style={{ animationDelay: "200ms" }}>
                <TrendingUp className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Growth Tracking</h3>
                <p className="text-muted-foreground">
                  Real-time analytics and reporting for all investments and transactions
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center bg-gradient-hero rounded-2xl p-12 shadow-strong">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary-foreground">
              Ready to Transform Agriculture?
            </h2>
            <p className="text-xl text-primary-foreground/90 mb-8">
              Join thousands of farmers, investors, and traders building the future of sustainable farming
            </p>
            <Button size="lg" variant="secondary" asChild>
              <Link to="/auth?mode=signup">Create Free Account</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <Sprout className="h-6 w-6 text-primary" />
              <span className="font-semibold">FarmNet</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2025 FarmNet. Connecting agriculture's future together.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
