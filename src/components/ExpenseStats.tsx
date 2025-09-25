import { Expense, expenseService } from "@/lib/expenses";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { TrendingUp, TrendingDown, DollarSign, Calendar } from "lucide-react";
import { format, startOfMonth, endOfMonth, isWithinInterval } from "date-fns";

interface ExpenseStatsProps {
  expenses: Expense[];
}

export const ExpenseStats = ({ expenses }: ExpenseStatsProps) => {
  const totalAmount = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  
  // Current month expenses
  const now = new Date();
  const monthStart = startOfMonth(now);
  const monthEnd = endOfMonth(now);
  
  const currentMonthExpenses = expenses.filter(expense =>
    isWithinInterval(new Date(expense.date), { start: monthStart, end: monthEnd })
  );
  
  const currentMonthTotal = currentMonthExpenses.reduce((sum, expense) => sum + expense.amount, 0);
  
  // Category breakdown
  const categoryTotals = expenses.reduce((acc, expense) => {
    acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
    return acc;
  }, {} as Record<string, number>);
  
  const sortedCategories = Object.entries(categoryTotals)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

  const topCategory = sortedCategories[0];
  const maxCategoryAmount = topCategory ? topCategory[1] : 0;

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid gap-4">
        <Card className="shadow-medium">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-primary" />
              Total Expenses
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              ${totalAmount.toFixed(2)}
            </div>
            <p className="text-xs text-muted-foreground">
              {expenses.length} transactions
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-medium">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Calendar className="h-4 w-4 text-accent" />
              This Month
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              ${currentMonthTotal.toFixed(2)}
            </div>
            <p className="text-xs text-muted-foreground">
              {format(now, 'MMMM yyyy')} • {currentMonthExpenses.length} transactions
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Category Breakdown */}
      {sortedCategories.length > 0 && (
        <Card className="shadow-medium">
          <CardHeader>
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-success" />
              Top Categories
            </CardTitle>
            <CardDescription>
              Spending by category
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {sortedCategories.map(([category, amount]) => {
              const percentage = maxCategoryAmount > 0 ? (amount / maxCategoryAmount) * 100 : 0;
              
              return (
                <div key={category} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium text-foreground">{category}</span>
                    <span className="text-muted-foreground">${amount.toFixed(2)}</span>
                  </div>
                  <Progress 
                    value={percentage} 
                    className="h-2"
                  />
                </div>
              );
            })}
          </CardContent>
        </Card>
      )}

      {/* Quick Stats */}
      {expenses.length > 0 && (
        <Card className="shadow-medium">
          <CardHeader>
            <CardTitle className="text-sm font-medium">Quick Stats</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Average per transaction</span>
              <span className="text-sm font-medium">
                ${(totalAmount / expenses.length).toFixed(2)}
              </span>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Largest expense</span>
              <span className="text-sm font-medium">
                ${Math.max(...expenses.map(e => e.amount)).toFixed(2)}
              </span>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Categories used</span>
              <span className="text-sm font-medium">
                {Object.keys(categoryTotals).length}
              </span>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};