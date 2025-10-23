import { Layout } from "@/components/Layout";
import { FinancialCard } from "@/components/FinancialCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { AlertTriangle, CheckCircle2, Clock } from "lucide-react";
import { INITIAL_INCOME, MONTHLY_EXPENSES, URGENT_PENDENCIES, INCOME_FORECAST, PAYMENT_FORECAST } from "@/const";

export default function Dashboard() {
  // Calcular totais
  const totalIncome = INITIAL_INCOME.indira + INITIAL_INCOME.helton;
  const totalExpenses = Object.values(MONTHLY_EXPENSES).reduce(
    (a: number, b: any) => a + (typeof b === "number" ? b : 0),
    0
  );
  const totalWithForecast = totalIncome + INCOME_FORECAST.december;
  const totalUrgentPendencies = Object.values(URGENT_PENDENCIES).reduce(
    (sum: number, item: any) => sum + (item?.value || 0),
    0
  );

  const balance = totalIncome - totalExpenses;
  const deficit = balance < 0 ? Math.abs(balance) : 0;

  return (
    <Layout currentPage="dashboard">
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-2">
            Acompanhamento da sua situação financeira atual
          </p>
        </div>

        {/* Alertas Críticos */}
        {deficit > 0 && (
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Déficit Mensal Detectado</AlertTitle>
            <AlertDescription>
              Suas despesas excedem a renda fixa em R$ {deficit.toFixed(2)}. A
              renda variável de Helton é essencial para cobrir esse déficit.
            </AlertDescription>
          </Alert>
        )}

        {totalUrgentPendencies > 0 && (
          <Alert>
            <Clock className="h-4 w-4" />
            <AlertTitle>Pendências Urgentes</AlertTitle>
            <AlertDescription>
              Você tem R$ {totalUrgentPendencies.toFixed(2)} em contas vencidas
              ou a vencer este mês. Priorize o pagamento dessas contas.
            </AlertDescription>
          </Alert>
        )}

        {/* Indicadores Principais */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <FinancialCard
            title="Renda Mensal"
            value={totalIncome}
            type="income"
            subtitle={`Indira: R$ ${INITIAL_INCOME.indira.toFixed(2)}`}
          />
          <FinancialCard
            title="Despesas Mensais"
            value={totalExpenses}
            type="expense"
            subtitle="Despesas fixas e variáveis"
          />
          <FinancialCard
            title="Saldo Mensal"
            value={Math.abs(balance as number)}
            type={balance >= 0 ? "income" : "expense"}
            subtitle={balance >= 0 ? "Saldo positivo" : "Déficit"}
          />
          <FinancialCard
            title="Pendências Urgentes"
            value={totalUrgentPendencies as number}
            type="debt"
            subtitle="Contas vencidas/a vencer"
          />
        </div>

        {/* Resumo Detalhado */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Receitas */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                Receitas
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center pb-2 border-b">
                <span className="text-muted-foreground">Renda Fixa (Indira)</span>
                <span className="font-semibold text-green-700">
                  R$ {INITIAL_INCOME.indira.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between items-center pb-2 border-b">
                <span className="text-muted-foreground">Renda Variável (Helton)</span>
                <span className="font-semibold text-green-700">
                  R$ {INITIAL_INCOME.helton.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between items-center pt-2 bg-green-50 dark:bg-green-950 px-3 py-2 rounded">
                <span className="font-semibold">Total</span>
                <span className="font-bold text-green-700">
                  R$ {totalIncome.toFixed(2)}
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Despesas Principais */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                Despesas Principais
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground">Casa</span>
                <span className="font-semibold">R$ {MONTHLY_EXPENSES.casa.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground">Carro</span>
                <span className="font-semibold">R$ {MONTHLY_EXPENSES.carro.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground">Mercado</span>
                <span className="font-semibold">R$ {MONTHLY_EXPENSES.mercado.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground">Gasolina</span>
                <span className="font-semibold">R$ {MONTHLY_EXPENSES.gasolina.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground">Faxineira</span>
                <span className="font-semibold">R$ {(MONTHLY_EXPENSES.faxineira || 0).toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center pt-2 bg-red-50 dark:bg-red-950 px-3 py-2 rounded text-sm">
                <span className="font-semibold">Subtotal (Top 4)</span>
                <span className="font-bold text-red-700">
                  R$ {(MONTHLY_EXPENSES.casa + MONTHLY_EXPENSES.carro + MONTHLY_EXPENSES.mercado + MONTHLY_EXPENSES.gasolina).toFixed(2)}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Previsão de Pagamentos */}
        <Card className="border-green-200 bg-green-50 dark:border-green-900 dark:bg-green-950">
          <CardHeader>
            <CardTitle>Previsão de Pagamentos</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-green-600 text-green-50 flex items-center justify-center text-sm font-bold flex-shrink-0">
                📅
              </div>
              <div>
                <p className="font-semibold text-foreground">Dezembro 2024</p>
                <p className="text-sm text-muted-foreground">
                  Pagamento adicional de R$ {PAYMENT_FORECAST.december.amount.toFixed(2)} para Indira
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-green-600 text-green-50 flex items-center justify-center text-sm font-bold flex-shrink-0">
                📈
              </div>
              <div>
                <p className="font-semibold text-foreground">Janeiro 2025</p>
                <p className="text-sm text-muted-foreground">
                  Renda de Indira aumenta para R$ {INCOME_FORECAST.indiraNewSalary.toFixed(2)}/mês
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Ações Recomendadas */}
        <Card className="border-amber-200 bg-amber-50 dark:border-amber-900 dark:bg-amber-950">
          <CardHeader>
            <CardTitle>Próximas Ações</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-amber-600 text-amber-50 flex items-center justify-center text-sm font-bold flex-shrink-0">
                1
              </div>
              <div>
                <p className="font-semibold text-foreground">Registrar Receitas</p>
                <p className="text-sm text-muted-foreground">
                  Adicione a renda variável de Helton quando receber
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-amber-600 text-amber-50 flex items-center justify-center text-sm font-bold flex-shrink-0">
                2
              </div>
              <div>
                <p className="font-semibold text-foreground">Pagar Pendências Urgentes</p>
                <p className="text-sm text-muted-foreground">
                  Priorize IPVA, Seguro Carro e contas atrasadas
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-amber-600 text-amber-50 flex items-center justify-center text-sm font-bold flex-shrink-0">
                3
              </div>
              <div>
                <p className="font-semibold text-foreground">Reduzir Despesas</p>
                <p className="text-sm text-muted-foreground">
                  Suspenda Academia/Futebol temporariamente
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Botões de Ação */}
        <div className="flex flex-wrap gap-3">
          <Button className="bg-green-600 hover:bg-green-700">
            + Adicionar Receita
          </Button>
          <Button className="bg-red-600 hover:bg-red-700">
            + Registrar Despesa
          </Button>
          <Button variant="outline">
            Ver Detalhes
          </Button>
        </div>
      </div>
    </Layout>
  );
}

