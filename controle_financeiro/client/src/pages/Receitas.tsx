import { Layout } from "@/components/Layout";
import { TransactionForm } from "@/components/TransactionForm";
import { FinancialCard } from "@/components/FinancialCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useFinancialData } from "@/hooks/useFinancialData";
import { Trash2 } from "lucide-react";
import { INITIAL_INCOME } from "@/const";

export default function Receitas() {
  const {
    data,
    addTransaction,
    removeTransaction,
    updateHeltonIncome,
    getTotalByType,
  } = useFinancialData();

  const incomeTransactions = data.transactions.filter((t) => t.type === "income");
  const totalIncome = getTotalByType("income");
  const totalWithFixed = INITIAL_INCOME.indira + totalIncome + data.heltonIncome;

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
    <Layout currentPage="receitas">
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Receitas</h1>
          <p className="text-muted-foreground mt-2">
            Registre e acompanhe todas as suas receitas
          </p>
        </div>

        {/* Indicadores */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <FinancialCard
            title="Renda Fixa (Indira)"
            value={INITIAL_INCOME.indira}
            type="income"
            subtitle="Mensal"
          />
          <FinancialCard
            title="Renda Extra Registrada"
            value={totalIncome}
            type="income"
            subtitle={`${incomeTransactions.length} transações`}
          />
          <FinancialCard
            title="Renda Variável (Helton)"
            value={data.heltonIncome}
            type="income"
            subtitle="Registrada manualmente"
          />
        </div>

        {/* Resumo Total */}
        <Card className="border-green-200 bg-green-50 dark:border-green-900 dark:bg-green-950">
          <CardHeader>
            <CardTitle>Total de Receitas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-green-700">
              {formatCurrency(totalWithFixed)}
            </div>
            <p className="text-sm text-muted-foreground mt-2">
              Indira (R$ {INITIAL_INCOME.indira.toFixed(2)}) + Receitas Extras (R${" "}
              {totalIncome.toFixed(2)}) + Helton (R$ {data.heltonIncome.toFixed(2)})
            </p>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Formulário */}
          <div className="lg:col-span-1">
            <TransactionForm onSubmit={addTransaction} defaultType="income" />

            {/* Entrada Manual de Renda Helton */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Renda Variável (Helton)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <p className="text-sm text-muted-foreground">
                    Registre o valor total recebido por Helton
                  </p>
                  <input
                    type="number"
                    placeholder="0.00"
                    step="0.01"
                    min="0"
                    value={data.heltonIncome || ""}
                    onChange={(e) =>
                      updateHeltonIncome(parseFloat(e.target.value) || 0)
                    }
                    className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground"
                  />
                  <p className="text-xs text-muted-foreground">
                    Valor atual: {formatCurrency(data.heltonIncome)}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Listagem de Receitas */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>
                  Receitas Registradas ({incomeTransactions.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                {incomeTransactions.length === 0 ? (
                  <p className="text-center text-muted-foreground py-8">
                    Nenhuma receita registrada ainda
                  </p>
                ) : (
                  <div className="space-y-3">
                    {incomeTransactions.map((transaction) => (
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
                          <span className="font-bold text-green-700">
                            +{formatCurrency(transaction.amount)}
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

