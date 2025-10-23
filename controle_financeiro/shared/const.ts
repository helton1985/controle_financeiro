export const COOKIE_NAME = "app_session_id";
export const ONE_YEAR_MS = 1000 * 60 * 60 * 24 * 365;


// Dados Financeiros Iniciais
export const APP_OWNER = "Indira & Helton";

export const INITIAL_INCOME = {
  indira: 7000,
  helton: 0, // Variável
};

export const MONTHLY_EXPENSES = {
  casa: 2000,
  condominio: 420,
  agua: 92.5,
  luz: 251.71,
  carro: 1345,
  internet: 120,
  celularIndi: 70,
  celularHelton: 60,
  academiaHelton: 145,
  futebolHelton: 50,
  mercado: 1600,
  fralda: 288,
  leite: 120,
  gasolina: 1000,
  cartaoSantander: 498.42,
};

export const ANNUAL_EXPENSES = {
  seguroCarro: 1550,
  ipva: 1205.95,
  coren: 650,
  iptu: 550,
};

export const DEBTS = {
  itau: { value: 8000, status: "negotiation", priority: "high" },
  picpay: { value: 4000, status: "negotiation", priority: "high" },
  santander: { value: 4383.31, status: "negotiation", priority: "high" },
  cartaoMae: { value: 4480, parcelas: 4, status: "paying", priority: "medium" },
  emprestimoHelder: { value: 34000, status: "postponed", priority: "low" },
};

export const URGENT_PENDENCIES = {
  ipva: { value: 1205.95, dueDate: "current_month", priority: "critical" },
  seguroCarro: { value: 1550, dueDate: "current_month", priority: "critical" },
  dalila: { value: 500, dueDate: "current_month", priority: "high" },
  escola: { value: 1800, dueDate: "current_month", priority: "high" },
  coren: { value: 650, dueDate: "overdue", priority: "high" },
  carroAtraso: { value: 2690, dueDate: "overdue", priority: "critical" },
};

