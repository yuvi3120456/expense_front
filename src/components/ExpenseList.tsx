import { Expense } from "@/lib/expenses";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Trash2, Calendar, DollarSign } from "lucide-react";
import { format } from "date-fns";

interface ExpenseListProps {
  expenses: Expense[];
  onDelete: (id: string) => void;
}

export const ExpenseList = ({ expenses, onDelete }: ExpenseListProps) => {
  const categoryColors: Record<string, string> = {
    'Food & Dining': 'bg-orange-100 text-orange-800 border-orange-200',
    'Transportation': 'bg-blue-100 text-blue-800 border-blue-200',
    'Shopping': 'bg-purple-100 text-purple-800 border-purple-200',
    'Entertainment': 'bg-pink-100 text-pink-800 border-pink-200',
    'Bills & Utilities': 'bg-red-100 text-red-800 border-red-200',
    'Healthcare': 'bg-green-100 text-green-800 border-green-200',
    'Travel': 'bg-cyan-100 text-cyan-800 border-cyan-200',
    'Education': 'bg-indigo-100 text-indigo-800 border-indigo-200',
    'Personal Care': 'bg-yellow-100 text-yellow-800 border-yellow-200',
    'Others': 'bg-gray-100 text-gray-800 border-gray-200',
  };

  if (expenses.length === 0) {
    return (
      <div className="text-center py-12">
        <DollarSign className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-muted-foreground mb-2">No expenses yet</h3>
        <p className="text-muted-foreground">Start tracking your expenses by adding your first entry.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {expenses.map((expense) => (
        <div
          key={expense.id}
          className="flex items-center justify-between p-4 border border-border rounded-lg hover:shadow-soft transition-shadow"
        >
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h4 className="font-medium text-foreground">{expense.description}</h4>
              <Badge 
                variant="outline" 
                className={categoryColors[expense.category] || categoryColors['Others']}
              >
                {expense.category}
              </Badge>
            </div>
            
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                {format(new Date(expense.date), 'MMM dd, yyyy')}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right">
              <div className="text-lg font-semibold text-foreground">
                ${expense.amount.toFixed(2)}
              </div>
            </div>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete(expense.id)}
              className="text-destructive hover:text-destructive hover:bg-destructive/10"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
};