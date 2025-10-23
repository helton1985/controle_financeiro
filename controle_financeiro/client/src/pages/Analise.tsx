import { Layout } from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FinancialCard } from "@/components/FinancialCard";
import { useFinancialData } from "@/hooks/useFinancialData";
import { INITIAL_INCOME, MONTHLY_EXPENSES } from "@/const";
import { BarChart3, TrendingUp, TrendingDown } from "lucide-react";

export default function Analise() {
  const { data, getTotalByType } = useFinancialData();

  const totalIncome = INITIAL_INCOME.indira + getTotalByType("income") + data.heltonIncome;
  const totalFixedExpenses = Object.values(MONTHLY_EXPENSES).reduce(
    (a: number, b: any) => a + (typeof b === "number" ? b : 0),
    0
  );
  const totalExpenses = totalFixedExpenses + getTotalByType("expense");
  const balance = totalIncome - totalExpenses;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(amount);
  };

  // Calcular percentuais
  const incomePercentage = totalIncome > 0 ? (totalIncome / totalIncome) * 100 : 0;
  const expensePercentage = totalIncome > 0 ? (totalExpenses / totalIncome) * 100 : 0;
  const balancePercentage = totalIncome > 0 ? (Math.abs(balance) / totalIncome) * 100 : 0;

  // Agrupar despesas por categoria
  const expensesByCategory: Record<string, number> = {};
  data.transactions
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      expensesByCategory[t.category] = (expensesByCategory[t.category] || 0) + t.amount;
    });

  // Agrupar receitas por categoria
  const incomeByCategory: Record<string, number> = {};
  data.transactions
    .filter((t) => t.type === "income")
    .forEach((t) => {
      incomeByCategory[t.category] = (incomeByCategory[t.category] || 0) + t.amount;
    });

  const topExpenses = Object.entries(expensesByCategory)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

  const topIncomes = Object.entries(incomeByCategory)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

  return (
    <Layout currentPage="analise">
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Análise Financeira</h1>
          <p className="text-muted-foreground mt-2">
            Visualize relatórios e tendências das suas finanças
          </p>
        </div>

        {/* Resumo Executivo */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <FinancialCard
            title="Renda Total"
            value={totalIncome}
            type="income"
            subtitle={`${incomePercentage.toFixed(0)}% da renda`}
          />
          <FinancialCard
            title="Despesas Totais"
            value={totalExpenses}
            type="expense"
            subtitle={`${expensePercentage.toFixed(0)}% da renda`}
          />
          <FinancialCard
            title="Saldo"
            value={Math.abs(balance)}
            type={balance >= 0 ? "income" : "expense"}
            subtitle={balance >= 0 ? "Positivo" : "Negativo"}
          />
        </div>

        {/* Análise Detalhada */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Fluxo de Caixa */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                Fluxo de Caixa
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-muted-foreground">Receitas</span>
                  <span className="font-bold text-green-700">
                    {formatCurrency(totalIncome)}
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="bg-green-600 h-2 rounded-full"
                    style={{ width: `${Math.min(incomePercentage, 100)}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-muted-foreground">Despesas</span>
                  <span className="font-bold text-red-700">
                    {formatCurrency(totalExpenses)}
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="bg-red-600 h-2 rounded-full"
                    style={{ width: `${Math.min(expensePercentage, 100)}%` }}
                  />
                </div>
              </div>

              <div className="pt-4 border-t">
                <div className="flex justify-between items-center">
                  <span className="font-semibold">Saldo Líquido</span>
                  <span
                    className={`text-lg font-bold ${
                      balance >= 0 ? "text-green-700" : "text-red-700"
                    }`}
                  >
                    {formatCurrency(balance)}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  {balance >= 0
                    ? "Você está com saldo positivo!"
                    : `Déficit de ${formatCurrency(Math.abs(balance))}`}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Índices Financeiros */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Índices Financeiros
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Taxa de Despesa</span>
                  <span className="font-bold">
                    {expensePercentage.toFixed(1)}%
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${
                      expensePercentage > 100
                        ? "bg-red-600"
                        : expensePercentage > 80
                          ? "bg-amber-600"
                          : "bg-green-600"
                    }`}
                    style={{ width: `${Math.min(expensePercentage, 100)}%` }}
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  {expensePercentage > 100
                    ? "Despesas acima da renda"
                    : expensePercentage > 80
                      ? "Despesas elevadas"
                      : "Despesas controladas"}
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Margem de Segurança</span>
                  <span className="font-bold">
                    {Math.max(0, (100 - expensePercentage)).toFixed(1)}%
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full"
                    style={{ width: `${Math.max(0, 100 - expensePercentage)}%` }}
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  Percentual de renda disponível
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Top Despesas e Receitas */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Top Despesas */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingDown className="w-5 h-5 text-red-600" />
                Top 5 Despesas
              </CardTitle>
            </CardHeader>
            <CardContent>
              {topExpenses.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">
                  Nenhuma despesa registrada
                </p>
              ) : (
                <div className="space-y-3">
                  {topExpenses.map(([category, amount], index) => (
                    <div key={category} className="flex items-center justify-between">
                      <div className="flex items-center gap-3 flex-1">
                        <div className="w-8 h-8 rounded-full bg-red-100 dark:bg-red-900 flex items-center justify-center text-sm font-bold text-red-700">
                          {index + 1}
                        </div>
                        <span className="text-muted-foreground">{category}</span>
                      </div>
                      <span className="font-bold text-red-700">
                        {formatCurrency(amount)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Top Receitas */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-green-600" />
                Top 5 Receitas
              </CardTitle>
            </CardHeader>
            <CardContent>
              {topIncomes.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">
                  Nenhuma receita registrada
                </p>
              ) : (
                <div className="space-y-3">
                  {topIncomes.map(([category, amount], index) => (
                    <div key={category} className="flex items-center justify-between">
                      <div className="flex items-center gap-3 flex-1">
                        <div className="w-8 h-8 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center text-sm font-bold text-green-700">
                          {index + 1}
                        </div>
                        <span className="text-muted-foreground">{category}</span>
                      </div>
                      <span className="font-bold text-green-700">
                        {formatCurrency(amount)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Recomendações */}
        <Card className="border-blue-200 bg-blue-50 dark:border-blue-900 dark:bg-blue-950">
          <CardHeader>
            <CardTitle>Recomendações Financeiras</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {expensePercentage > 100 && (
              <div className="flex gap-3">
                <div className="text-red-600 font-bold">⚠️</div>
                <div>
                  <p className="font-semibold text-foreground">Déficit Crítico</p>
                  <p className="text-sm text-muted-foreground">
                    Suas despesas excedem a renda. Aumente a renda variável ou reduza despesas
                    não essenciais.
                  </p>
                </div>
              </div>
            )}
            {expensePercentage > 80 && expensePercentage <= 100 && (
              <div className="flex gap-3">
                <div className="text-amber-600 font-bold">⚡</div>
                <div>
                  <p className="font-semibold text-foreground">Despesas Elevadas</p>
                  <p className="text-sm text-muted-foreground">
                    Você está gastando mais de 80% da renda. Considere reduzir despesas
                    discricionárias.
                  </p>
                </div>
              </div>
            )}
            {expensePercentage <= 80 && balance >= 0 && (
              <div className="flex gap-3">
                <div className="text-green-600 font-bold">✅</div>
                <div>
                  <p className="font-semibold text-foreground">Situação Controlada</p>
                  <p className="text-sm text-muted-foreground">
                    Suas despesas estão sob controle. Mantenha a disciplina e comece a
                    acumular fundos para negociações de dívidas.
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}

