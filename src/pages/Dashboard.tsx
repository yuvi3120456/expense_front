import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { authService } from "@/lib/auth";
import { expenseService, Expense } from "@/lib/expenses";
import { ExpenseForm } from "@/components/ExpenseForm";
import { ExpenseList } from "@/components/ExpenseList";
import { ExpenseStats } from "@/components/ExpenseStats";
import { Wallet, LogOut, Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Dashboard = () => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [user, setUser] = useState(authService.getCurrentUser());
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    if (!authService.isAuthenticated()) {
      navigate('/');
      return;
    }

    if (user) {
      setExpenses(expenseService.getUserExpenses(user.id));
    }
  }, [user, navigate]);

  const handleLogout = () => {
    authService.logout();
    toast({
      title: "Logged out",
      description: "You've been successfully logged out.",
    });
    navigate('/');
  };

  const handleAddExpense = (expenseData: Omit<Expense, 'id' | 'createdAt'>) => {
    if (!user) return;
    
    const newExpense = expenseService.addExpense({
      ...expenseData,
      userId: user.id
    });
    
    setExpenses(prev => [newExpense, ...prev]);
    setShowAddForm(false);
    
    toast({
      title: "Expense added",
      description: `${expenseData.description} - $${expenseData.amount}`,
    });
  };

  const handleDeleteExpense = (id: string) => {
    expenseService.deleteExpense(id);
    setExpenses(prev => prev.filter(expense => expense.id !== id));
    
    toast({
      title: "Expense deleted",
      description: "The expense has been removed.",
    });
  };

  if (!user) return null;

  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-gradient-to-r from-primary to-accent shadow-medium">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 text-white">
              <Wallet className="h-8 w-8" />
              <div>
                <h1 className="text-2xl font-bold">ExpenseTracker</h1>
                <p className="text-primary-foreground/80">Welcome back, {user.name}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Button
                onClick={() => setShowAddForm(true)}
                className="bg-white/20 hover:bg-white/30 text-white border-white/30"
                variant="outline"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Expense
              </Button>
              <Button
                onClick={handleLogout}
                variant="ghost"
                className="text-white hover:bg-white/20"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid gap-8 md:grid-cols-12">
          {/* Stats Section */}
          <div className="md:col-span-4">
            <ExpenseStats expenses={expenses} />
          </div>

          {/* Expenses List */}
          <div className="md:col-span-8">
            <Card className="shadow-medium">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      Recent Expenses
                    </CardTitle>
                    <CardDescription>
                      Total: ${totalExpenses.toFixed(2)} • {expenses.length} transactions
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ExpenseList 
                  expenses={expenses} 
                  onDelete={handleDeleteExpense}
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      {/* Add Expense Modal */}
      {showAddForm && (
        <ExpenseForm
          onSubmit={handleAddExpense}
          onCancel={() => setShowAddForm(false)}
        />
      )}
    </div>
  );
};

export default Dashboard;