import { Layout } from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useFinancialData } from "@/hooks/useFinancialData";
import { MONTHLY_EXPENSES, INITIAL_INCOME } from "@/const";
import { BarChart3, Download, TrendingDown, TrendingUp, Lightbulb } from "lucide-react";

export default function Relatorios() {
  const { data, getTotalByType } = useFinancialData();

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(amount);
  };

  const totalIncome = INITIAL_INCOME.indira + getTotalByType("income") + data.heltonIncome;
  const totalFixedExpenses = Object.values(MONTHLY_EXPENSES).reduce(
    (a: number, b: any) => a + (typeof b === "number" ? b : 0),
    0
  );
  const totalExpenseRecorded = getTotalByType("expense");
  const totalExpenses = totalFixedExpenses + totalExpenseRecorded;
  const balance = totalIncome - totalExpenses;

  // Agrupar despesas por categoria
  const expensesByCategory: Record<string, number> = {};
  data.transactions
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      expensesByCategory[t.category] = (expensesByCategory[t.category] || 0) + t.amount;
    });

  // Adicionar despesas fixas principais
  const mainFixedExpenses = {
    "Casa": MONTHLY_EXPENSES.casa,
    "Carro": MONTHLY_EXPENSES.carro,
    "Mercado": MONTHLY_EXPENSES.mercado,
    "Gasolina": MONTHLY_EXPENSES.gasolina,
    "Faxineira": MONTHLY_EXPENSES.faxineira || 0,
    "Condomínio": MONTHLY_EXPENSES.condominio,
    "Luz": MONTHLY_EXPENSES.luz,
    "Água": MONTHLY_EXPENSES.agua,
  };

  // Dicas de economia personalizadas
  const generateTips = () => {
    const tips = [];

    if ((MONTHLY_EXPENSES.gasolina || 0) > 800) {
      tips.push({
        title: "Otimize o uso de gasolina",
        description: "Você gasta R$ " + (MONTHLY_EXPENSES.gasolina || 0).toFixed(2) + "/mês com gasolina. Considere usar transporte público em alguns dias ou combinar trajetos.",
        savings: Math.round((MONTHLY_EXPENSES.gasolina || 0) * 0.15),
      });
    }

    if ((MONTHLY_EXPENSES.luz || 0) > 200) {
      tips.push({
        title: "Economize energia elétrica",
        description: "Sua conta de luz é R$ " + (MONTHLY_EXPENSES.luz || 0).toFixed(2) + "/mês. Desligue aparelhos em standby, use LEDs e ar-condicionado com moderação.",
        savings: Math.round((MONTHLY_EXPENSES.luz || 0) * 0.20),
      });
    }

    if ((MONTHLY_EXPENSES.mercado || 0) > 1500) {
      tips.push({
        title: "Reduza gastos com alimentação",
        description: "Você gasta R$ " + (MONTHLY_EXPENSES.mercado || 0).toFixed(2) + "/mês com mercado. Planeje refeições, compare preços e evite compras por impulso.",
        savings: Math.round((MONTHLY_EXPENSES.mercado || 0) * 0.15),
      });
    }

    if ((MONTHLY_EXPENSES.academiaHelton || 0) > 0 || (MONTHLY_EXPENSES.futebolHelton || 0) > 0) {
      const leisure = (MONTHLY_EXPENSES.academiaHelton || 0) + (MONTHLY_EXPENSES.futebolHelton || 0);
      tips.push({
        title: "Revise gastos com lazer",
        description: "Você gasta R$ " + leisure.toFixed(2) + "/mês com academia e futebol. Considere pausar temporariamente ou buscar alternativas mais econômicas.",
        savings: leisure,
      });
    }

    if (totalExpenses > totalIncome) {
      tips.push({
        title: "Aumente sua renda",
        description: "Suas despesas excedem a renda em R$ " + Math.abs(balance).toFixed(2) + "/mês. Busque trabalhos extras ou freelancers para cobrir o déficit.",
        savings: Math.abs(balance),
      });
    }

    if ((MONTHLY_EXPENSES.agua || 0) > 100) {
      tips.push({
        title: "Economize água",
        description: "Sua conta de água é R$ " + (MONTHLY_EXPENSES.agua || 0).toFixed(2) + "/mês. Tome banhos mais curtos, conserte vazamentos e reutilize água.",
        savings: Math.round((MONTHLY_EXPENSES.agua || 0) * 0.25),
      });
    }

    return tips;
  };

  const tips = generateTips();
  const totalSavingsPotential = tips.reduce((sum, tip) => sum + tip.savings, 0);

  const handleExportPDF = () => {
    const content = `
RELATÓRIO FINANCEIRO COMPLETO
Indira & Helton
Data: ${new Date().toLocaleDateString("pt-BR")}

═══════════════════════════════════════════════════════════════

RESUMO FINANCEIRO

Renda Total Mensal: ${formatCurrency(totalIncome)}
  - Indira (Fixa): ${formatCurrency(INITIAL_INCOME.indira)}
  - Helton (Variável): ${formatCurrency(data.heltonIncome)}
  - Receitas Extras: ${formatCurrency(getTotalByType("income"))}

Despesas Totais: ${formatCurrency(totalExpenses)}
  - Despesas Fixas: ${formatCurrency(totalFixedExpenses)}
  - Despesas Registradas: ${formatCurrency(totalExpenseRecorded)}

Saldo Mensal: ${formatCurrency(balance)}
Taxa de Despesa: ${((totalExpenses / totalIncome) * 100).toFixed(1)}%

═══════════════════════════════════════════════════════════════

DESPESAS PRINCIPAIS

${Object.entries(mainFixedExpenses)
  .filter(([, value]) => value > 0)
  .sort(([, a], [, b]) => b - a)
  .map(([name, value]) => `${name.padEnd(20)} ${formatCurrency(value)}`)
  .join("\n")}

═══════════════════════════════════════════════════════════════

DICAS DE ECONOMIA (Potencial de Economia: ${formatCurrency(totalSavingsPotential)})

${tips
  .map(
    (tip, index) => `
${index + 1}. ${tip.title}
   ${tip.description}
   Economia Potencial: ${formatCurrency(tip.savings)}
`
  )
  .join("\n")}

═══════════════════════════════════════════════════════════════

Relatório gerado automaticamente pelo Sistema de Controle Financeiro
`;

    const element = document.createElement("a");
    element.setAttribute(
      "href",
      "data:text/plain;charset=utf-8," + encodeURIComponent(content)
    );
    element.setAttribute(
      "download",
      `relatorio_financeiro_${new Date().toISOString().split("T")[0]}.txt`
    );
    element.style.display = "none";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <Layout currentPage="relatorios">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Relatórios</h1>
            <p className="text-muted-foreground mt-2">
              Análise completa e dicas personalizadas de economia
            </p>
          </div>
          <Button
            onClick={handleExportPDF}
            className="bg-blue-600 hover:bg-blue-700 flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            Exportar Relatório
          </Button>
        </div>

        {/* Resumo Executivo */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Renda Total
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-700">
                {formatCurrency(totalIncome)}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Despesas Totais
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-700">
                {formatCurrency(totalExpenses)}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Saldo
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${balance >= 0 ? "text-green-700" : "text-red-700"}`}>
                {formatCurrency(balance)}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Taxa de Despesa
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${(totalExpenses / totalIncome) * 100 > 100 ? "text-red-700" : "text-green-700"}`}>
                {((totalExpenses / totalIncome) * 100).toFixed(1)}%
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Gráfico de Despesas Principais */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5" />
              Despesas Principais (Mensais)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {Object.entries(mainFixedExpenses)
                .filter(([, value]) => value > 0)
                .sort(([, a], [, b]) => b - a)
                .map(([name, value]) => {
                  const percentage = (value / totalFixedExpenses) * 100;
                  return (
                    <div key={name}>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-medium">{name}</span>
                        <span className="text-sm font-bold text-red-700">
                          {formatCurrency(value)} ({percentage.toFixed(1)}%)
                        </span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div
                          className="bg-red-600 h-2 rounded-full"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
            </div>
          </CardContent>
        </Card>

        {/* Dicas de Economia */}
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
            <Lightbulb className="w-6 h-6 text-amber-600" />
            Dicas de Economia Personalizadas
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {tips.length === 0 ? (
              <Card className="md:col-span-2">
                <CardContent className="pt-6 text-center text-muted-foreground">
                  Parabéns! Seus gastos estão bem controlados. Continue assim!
                </CardContent>
              </Card>
            ) : (
              <>
                {tips.map((tip, index) => (
                  <Card
                    key={index}
                    className="border-amber-200 bg-amber-50 dark:border-amber-900 dark:bg-amber-950"
                  >
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-amber-600 text-amber-50 flex items-center justify-center text-sm font-bold">
                          {index + 1}
                        </span>
                        {tip.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <p className="text-sm text-muted-foreground">
                        {tip.description}
                      </p>
                      <div className="pt-2 border-t border-amber-200 dark:border-amber-900">
                        <p className="text-sm font-semibold text-amber-700">
                          💰 Economia Potencial: {formatCurrency(tip.savings)}/mês
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                {/* Resumo Total de Economia */}
                <Card className="md:col-span-2 border-green-200 bg-green-50 dark:border-green-900 dark:bg-green-950">
                  <CardHeader>
                    <CardTitle>Potencial Total de Economia</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-semibold">
                        Economia Mensal Potencial
                      </span>
                      <span className="text-3xl font-bold text-green-700">
                        {formatCurrency(totalSavingsPotential)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-sm text-muted-foreground">
                      <span>Economia Anual Potencial</span>
                      <span className="font-semibold text-green-700">
                        {formatCurrency(totalSavingsPotential * 12)}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </>
            )}
          </div>
        </div>

        {/* Análise Detalhada */}
        <Card>
          <CardHeader>
            <CardTitle>Análise Detalhada</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h3 className="font-semibold mb-2 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-green-600" />
                  Receitas
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Renda Fixa (Indira)</span>
                    <span className="font-semibold">{formatCurrency(INITIAL_INCOME.indira)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Renda Variável (Helton)</span>
                    <span className="font-semibold">{formatCurrency(data.heltonIncome)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Receitas Extras</span>
                    <span className="font-semibold">{formatCurrency(getTotalByType("income"))}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t font-semibold">
                    <span>Total</span>
                    <span className="text-green-700">{formatCurrency(totalIncome)}</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-2 flex items-center gap-2">
                  <TrendingDown className="w-4 h-4 text-red-600" />
                  Despesas
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Despesas Fixas</span>
                    <span className="font-semibold">{formatCurrency(totalFixedExpenses)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Despesas Registradas</span>
                    <span className="font-semibold">{formatCurrency(totalExpenseRecorded)}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t font-semibold">
                    <span>Total</span>
                    <span className="text-red-700">{formatCurrency(totalExpenses)}</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}

