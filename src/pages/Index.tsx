import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { authService } from "@/lib/auth";
import { Wallet, TrendingUp, Shield, Smartphone } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Redirect to dashboard if already authenticated
    if (authService.isAuthenticated()) {
      navigate('/dashboard');
    }
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary via-primary/90 to-accent">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="container mx-auto px-4 py-20">
          <div className="text-center text-white">
            {/* Logo & Title */}
            <div className="inline-flex items-center gap-3 mb-6">
              <Wallet className="h-12 w-12" />
              <h1 className="text-5xl font-bold">ExpenseTracker</h1>
            </div>
            
            <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Take control of your finances with smart expense tracking. 
              Monitor spending, categorize transactions, and gain insights into your financial habits.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
              <Button 
                onClick={() => navigate('/auth')}
                size="lg"
                className="bg-white text-primary hover:bg-white/90 shadow-strong text-lg px-8 py-3"
              >
                Get Started Free
              </Button>
              <Button 
                onClick={() => navigate('/auth')}
                variant="outline"
                size="lg"
                className="border-white/30 text-white hover:bg-white/10 text-lg px-8 py-3"
              >
                Sign In
              </Button>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white">
              <CardHeader className="text-center">
                <TrendingUp className="h-12 w-12 mx-auto mb-4 text-accent" />
                <CardTitle className="text-xl">Smart Analytics</CardTitle>
                <CardDescription className="text-primary-foreground/80">
                  Visualize your spending patterns with detailed charts and category breakdowns
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white">
              <CardHeader className="text-center">
                <Shield className="h-12 w-12 mx-auto mb-4 text-success" />
                <CardTitle className="text-xl">Secure & Private</CardTitle>
                <CardDescription className="text-primary-foreground/80">
                  Your financial data stays on your device. No cloud storage, complete privacy guaranteed
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white">
              <CardHeader className="text-center">
                <Smartphone className="h-12 w-12 mx-auto mb-4 text-warning" />
                <CardTitle className="text-xl">Easy to Use</CardTitle>
                <CardDescription className="text-primary-foreground/80">
                  Simple, intuitive interface designed for quick expense entry and effortless tracking
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-white/20 bg-black/20">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-primary-foreground/70">
            <p className="text-sm">
              Demo Application • All data stored locally in your browser
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
