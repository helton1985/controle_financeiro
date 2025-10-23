import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Transaction } from "@/hooks/useFinancialData";

interface TransactionFormProps {
  onSubmit: (transaction: Omit<Transaction, "id">) => void;
  defaultType?: "income" | "expense";
}

const EXPENSE_CATEGORIES = [
  "Casa",
  "Condomínio",
  "Água",
  "Luz",
  "Carro",
  "Internet",
  "Celular",
  "Academia",
  "Mercado",
  "Gasolina",
  "Fralda",
  "Leite",
  "Cartão",
  "Outro",
];

const INCOME_CATEGORIES = ["Salário", "Freelancer", "Bônus", "Outro"];

export function TransactionForm({
  onSubmit,
  defaultType = "expense",
}: TransactionFormProps) {
  const [type, setType] = useState<"income" | "expense">(defaultType);
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);

  const categories =
    type === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!category || !description || !amount) {
      alert("Por favor, preencha todos os campos");
      return;
    }

    onSubmit({
      date,
      category,
      description,
      amount: parseFloat(amount),
      type,
    });

    // Limpar formulário
    setCategory("");
    setDescription("");
    setAmount("");
    setDate(new Date().toISOString().split("T")[0]);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          {type === "income" ? "Adicionar Receita" : "Adicionar Despesa"}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Tipo */}
          <div className="grid grid-cols-2 gap-2">
            <Button
              type="button"
              variant={type === "income" ? "default" : "outline"}
              onClick={() => {
                setType("income");
                setCategory("");
              }}
              className={
                type === "income"
                  ? "bg-green-600 hover:bg-green-700"
                  : "border-green-600 text-green-600 hover:bg-green-50"
              }
            >
              Receita
            </Button>
            <Button
              type="button"
              variant={type === "expense" ? "default" : "outline"}
              onClick={() => {
                setType("expense");
                setCategory("");
              }}
              className={
                type === "expense"
                  ? "bg-red-600 hover:bg-red-700"
                  : "border-red-600 text-red-600 hover:bg-red-50"
              }
            >
              Despesa
            </Button>
          </div>

          {/* Data */}
          <div>
            <Label htmlFor="date">Data</Label>
            <Input
              id="date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          {/* Categoria */}
          <div>
            <Label htmlFor="category">Categoria</Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger id="category">
                <SelectValue placeholder="Selecione uma categoria" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Descrição */}
          <div>
            <Label htmlFor="description">Descrição</Label>
            <Input
              id="description"
              placeholder="Ex: Pagamento da conta de água"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          {/* Valor */}
          <div>
            <Label htmlFor="amount">Valor (R$)</Label>
            <Input
              id="amount"
              type="number"
              placeholder="0.00"
              step="0.01"
              min="0"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>

          {/* Botão Submit */}
          <Button
            type="submit"
            className={
              type === "income"
                ? "w-full bg-green-600 hover:bg-green-700"
                : "w-full bg-red-600 hover:bg-red-700"
            }
          >
            {type === "income" ? "Adicionar Receita" : "Adicionar Despesa"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

