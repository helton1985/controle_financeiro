import { Layout } from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { FinancialCard } from "@/components/FinancialCard";
import { DEBTS, URGENT_PENDENCIES } from "@/const";
import { AlertTriangle, Clock, CheckCircle2 } from "lucide-react";

export default function Dividas() {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(amount);
  };

  const totalDebts = Object.values(DEBTS).reduce((sum: number, debt: any) => sum + (debt?.value || 0), 0);
  const totalUrgent = Object.values(URGENT_PENDENCIES).reduce((sum: number, item: any) => sum + (item?.value || 0), 0);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "negotiation":
        return "bg-amber-50 border-amber-200 dark:bg-amber-950 dark:border-amber-900";
      case "paying":
        return "bg-blue-50 border-blue-200 dark:bg-blue-950 dark:border-blue-900";
      case "postponed":
        return "bg-gray-50 border-gray-200 dark:bg-gray-950 dark:border-gray-900";
      default:
        return "bg-card border-border";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "negotiation":
        return "Em Negociação";
      case "paying":
        return "Pagando";
      case "postponed":
        return "Postergada";
      default:
        return status;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical":
        return "text-red-700 dark:text-red-300";
      case "high":
        return "text-amber-700 dark:text-amber-300";
      case "medium":
        return "text-blue-700 dark:text-blue-300";
      case "low":
        return "text-gray-700 dark:text-gray-300";
      default:
        return "text-foreground";
    }
  };

  return (
    <Layout currentPage="dividas">
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dívidas</h1>
          <p className="text-muted-foreground mt-2">
            Acompanhamento das dívidas e plano de negociação
          </p>
        </div>

        {/* Indicadores */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FinancialCard
            title="Dívidas Totais"
            value={totalDebts}
            type="debt"
            subtitle="Incluindo dívidas postergadas"
          />
          <FinancialCard
            title="Pendências Urgentes"
            value={totalUrgent}
            type="debt"
            subtitle="Contas vencidas/a vencer"
          />
        </div>

        {/* Alerta */}
        <Alert className="border-red-200 bg-red-50 dark:border-red-900 dark:bg-red-950">
          <AlertTriangle className="h-4 w-4 text-red-600" />
          <AlertTitle>Estratégia de Negociação</AlertTitle>
          <AlertDescription>
            Foque primeiro em pagar as pendências urgentes (IPVA, Seguro Carro, etc.).
            Após isso, inicie negociações com os credores bancários (Itau, Picpay, Santander)
            utilizando os valores alvo estabelecidos.
          </AlertDescription>
        </Alert>

        {/* Pendências Urgentes */}
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
            <Clock className="w-6 h-6 text-amber-600" />
            Pendências Urgentes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(URGENT_PENDENCIES).map(([key, item]: [string, any]) => (
              <Card key={key} className={`${getStatusColor("urgent")} border`}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{key.replace(/([A-Z])/g, " $1").trim()}</CardTitle>
                    <span className={`text-xs font-bold px-2 py-1 rounded ${getPriorityColor(item.priority)}`}>
                      {item.priority.toUpperCase()}
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Valor</span>
                    <span className="font-bold text-red-700">
                      {formatCurrency(item.value)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Vencimento</span>
                    <span className="text-sm font-semibold">
                      {item.dueDate === "current_month" ? "Este Mês" : "Vencido"}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Dívidas de Acúmulo */}
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
            <AlertTriangle className="w-6 h-6 text-red-600" />
            Dívidas de Acúmulo (Negociação)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(DEBTS).map(([key, debt]: [string, any]) => (
              <Card key={key} className={`${getStatusColor(debt.status)} border`}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">
                      {key === "itau" && "Itau"}
                      {key === "picpay" && "PicPay"}
                      {key === "santander" && "Santander (Cheque Especial)"}
                      {key === "cartaoMae" && "Cartão Mãe"}
                      {key === "emprestimoHelder" && "Empréstimo com Helder"}
                    </CardTitle>
                    <span className={`text-xs font-bold px-2 py-1 rounded ${getPriorityColor(debt.priority)}`}>
                      {getStatusLabel(debt.status)}
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Valor</span>
                    <span className="font-bold text-red-700">
                      {formatCurrency(debt.value)}
                    </span>
                  </div>
                  {debt.parcelas && (
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Parcelas</span>
                      <span className="text-sm font-semibold">
                        {debt.parcelas}x
                      </span>
                    </div>
                  )}
                  <div className="pt-2 border-t">
                    <p className="text-xs text-muted-foreground">
                      {debt.status === "negotiation" &&
                        "Aguardando negociação. Use os valores alvo como referência."}
                      {debt.status === "paying" &&
                        "Em processo de pagamento. Continue com as parcelas."}
                      {debt.status === "postponed" &&
                        "Postergada. Priorize as dívidas urgentes primeiro."}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Plano de Ação */}
        <Card className="border-green-200 bg-green-50 dark:border-green-900 dark:bg-green-950">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
              Plano de Ação Recomendado
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex gap-3">
                <div className="w-6 h-6 rounded-full bg-green-600 text-green-50 flex items-center justify-center text-sm font-bold flex-shrink-0">
                  1
                </div>
                <div>
                  <p className="font-semibold text-foreground">Pagar Pendências Urgentes</p>
                  <p className="text-sm text-muted-foreground">
                    Priorize IPVA, Seguro Carro, Dalila, Escola e Coren. Total: R${" "}
                    {formatCurrency(totalUrgent)}
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-6 h-6 rounded-full bg-green-600 text-green-50 flex items-center justify-center text-sm font-bold flex-shrink-0">
                  2
                </div>
                <div>
                  <p className="font-semibold text-foreground">Negociar Dívidas Bancárias</p>
                  <p className="text-sm text-muted-foreground">
                    Após eliminar pendências, inicie contato com Itau, Picpay e Santander
                    usando os valores alvo como base.
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-6 h-6 rounded-full bg-green-600 text-green-50 flex items-center justify-center text-sm font-bold flex-shrink-0">
                  3
                </div>
                <div>
                  <p className="font-semibold text-foreground">Postergar Empréstimo Helder</p>
                  <p className="text-sm text-muted-foreground">
                    Mantenha este empréstimo postergado até que as outras dívidas sejam
                    negociadas e você tenha um plano de pagamento claro.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}

