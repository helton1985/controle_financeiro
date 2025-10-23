import { ReactNode } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingDown, TrendingUp, AlertCircle } from "lucide-react";

interface FinancialCardProps {
  title: string;
  value: number;
  type?: "income" | "expense" | "debt" | "neutral";
  icon?: ReactNode;
  subtitle?: string;
  trend?: "up" | "down" | "stable";
  trendValue?: string;
}

export function FinancialCard({
  title,
  value,
  type = "neutral",
  icon,
  subtitle,
  trend,
  trendValue,
}: FinancialCardProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(amount);
  };

  const getColorClasses = () => {
    switch (type) {
      case "income":
        return "border-green-200 bg-green-50 dark:border-green-900 dark:bg-green-950";
      case "expense":
        return "border-red-200 bg-red-50 dark:border-red-900 dark:bg-red-950";
      case "debt":
        return "border-amber-200 bg-amber-50 dark:border-amber-900 dark:bg-amber-950";
      default:
        return "border-border";
    }
  };

  const getTextColorClasses = () => {
    switch (type) {
      case "income":
        return "text-green-700 dark:text-green-300";
      case "expense":
        return "text-red-700 dark:text-red-300";
      case "debt":
        return "text-amber-700 dark:text-amber-300";
      default:
        return "text-foreground";
    }
  };

  return (
    <Card className={getColorClasses()}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        {icon || (type === "income" && <TrendingUp className="w-4 h-4 text-green-600" />)}
        {type === "expense" && <TrendingDown className="w-4 h-4 text-red-600" />}
        {type === "debt" && <AlertCircle className="w-4 h-4 text-amber-600" />}
      </CardHeader>
      <CardContent>
        <div className={`text-2xl font-bold ${getTextColorClasses()}`}>
          {formatCurrency(value)}
        </div>
        {subtitle && (
          <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>
        )}
        {trend && trendValue && (
          <div className="flex items-center gap-1 mt-2">
            {trend === "up" && <TrendingUp className="w-3 h-3 text-green-600" />}
            {trend === "down" && <TrendingDown className="w-3 h-3 text-red-600" />}
            <span className="text-xs font-medium">{trendValue}</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

