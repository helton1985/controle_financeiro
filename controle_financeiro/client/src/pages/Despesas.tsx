import { Layout } from "@/components/Layout";
import { TransactionForm } from "@/components/TransactionForm";
import { FinancialCard } from "@/components/FinancialCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useFinancialData } from "@/hooks/useFinancialData";
import { Trash2 } from "lucide-react";
import { MONTHLY_EXPENSES } from "@/const";

export default function Despesas() {
  const { data, addTransaction, removeTransaction, getTotalByType } =
    useFinancialData();

  const expenseTransactions = data.transactions.filter((t) => t.type === "expense");
  const totalExpenseRecorded = getTotalByType("expense");
  const totalFixedExpenses = Object.values(MONTHLY_EXPENSES).reduce(
    (a: number, b: any) => a + (typeof b === "number" ? b : 0),
    0
  );
  const totalExpenses = totalFixedExpenses + totalExpenseRecorded;
  const faxineiraValue = (MONTHLY_EXPENSES.faxineira as any) || 0;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("pt-BR");
  };

  return (
    <Layout currentPage="despesas">
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Despesas</h1>
          <p className="text-muted-foreground mt-2">
            Registre e acompanhe todas as suas despesas
          </p>
        </div>

        {/* Indicadores */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <FinancialCard
            title="Despesas Fixas (Mensais)"
            value={totalFixedExpenses}
            type="expense"
            subtitle={`Contas recorrentes (inclui Faxineira R$ ${faxineiraValue.toFixed(2)})`}
          />
          <FinancialCard
            title="Despesas Registradas"
            value={totalExpenseRecorded}
            type="expense"
            subtitle={`${expenseTransactions.length} transações`}
          />
          <FinancialCard
            title="Total de Despesas"
            value={totalExpenses}
            type="expense"
            subtitle="Fixas + Registradas"
          />
        </div>

        {/* Resumo Total */}
        <Card className="border-red-200 bg-red-50 dark:border-red-900 dark:bg-red-950">
          <CardHeader>
            <CardTitle>Resumo de Despesas</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center pb-2 border-b">
              <span className="text-muted-foreground">Despesas Fixas</span>
              <span className="font-semibold text-red-700">
                {formatCurrency(totalFixedExpenses)}
              </span>
            </div>
            <div className="flex justify-between items-center pb-2 border-b">
              <span className="text-muted-foreground">Despesas Extras Registradas</span>
              <span className="font-semibold text-red-700">
                {formatCurrency(totalExpenseRecorded)}
              </span>
            </div>
            <div className="flex justify-between items-center pt-2 bg-red-100 dark:bg-red-900/30 px-3 py-2 rounded">
              <span className="font-semibold">Total</span>
              <span className="font-bold text-red-700">
                {formatCurrency(totalExpenses)}
              </span>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Formulário */}
          <div className="lg:col-span-1">
            <TransactionForm onSubmit={addTransaction} defaultType="expense" />
          </div>

          {/* Listagem de Despesas */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>
                  Despesas Registradas ({expenseTransactions.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                {expenseTransactions.length === 0 ? (
                  <p className="text-center text-muted-foreground py-8">
                    Nenhuma despesa registrada ainda
                  </p>
                ) : (
                  <div className="space-y-3">
                    {expenseTransactions.map((transaction) => (
                      <div
                        key={transaction.id}
                        className="flex items-center justify-between p-3 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                      >
                        <div className="flex-1">
                          <p className="font-semibold text-foreground">
                            {transaction.category}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {transaction.description}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {formatDate(transaction.date)}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-bold text-red-700">
                            -{formatCurrency(transaction.amount)}
                          </span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeTransaction(transaction.id)}
                            className="text-red-600 hover:bg-red-50 hover:text-red-700"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
}

