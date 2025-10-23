export { COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";

export const APP_TITLE = import.meta.env.VITE_APP_TITLE || "App";

export const APP_LOGO =
  import.meta.env.VITE_APP_LOGO ||
  "https://placehold.co/128x128/E1E7EF/1F2937?text=App";

// Generate login URL at runtime so redirect URI reflects the current origin.
export const getLoginUrl = () => {
  const oauthPortalUrl = import.meta.env.VITE_OAUTH_PORTAL_URL;
  const appId = import.meta.env.VITE_APP_ID;
  const redirectUri = `${window.location.origin}/api/oauth/callback`;
  const state = btoa(redirectUri);

  const url = new URL(`${oauthPortalUrl}/app-auth`);
  url.searchParams.set("appId", appId);
  url.searchParams.set("redirectUri", redirectUri);
  url.searchParams.set("state", state);
  url.searchParams.set("type", "signIn");

  return url.toString();
};


// Dados Financeiros Iniciais
export const APP_OWNER = "Indira & Helton";

export const INITIAL_INCOME = {
  indira: 7000,
  helton: 0, // Variável
};

export const INCOME_FORECAST = {
  december: 7000, // Pagamento adicional em dezembro
  indiraNewSalary: 8000, // Nova renda de Indira a partir de janeiro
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
  cartaoMae: 280,
  faxineira: 600,
};

export const ANNUAL_EXPENSES = {
  seguroCarro: 1550,
  ipva: 1205.95,
  coren: 650,
  iptu: 550,
};

export const LOGIN_CREDENTIALS = {
  username: "Santos.bastos",
  password: "Heitor2024",
};

export const PAYMENT_FORECAST = {
  december: {
    amount: 7000,
    description: "Pagamento adicional para Indira",
    dueDate: "2024-12",
  },
};

export const DEBTS = {
  itau: { value: 8000, status: "negotiation", priority: "high" },
  picpay: { value: 4000, status: "negotiation", priority: "high" },
  santander: { value: 4383.31, status: "negotiation", priority: "high" },
  cartaoMae: { value: 1120, parcelas: 4, status: "paying", priority: "medium" },
  emprestimoHelder: { value: 34000, status: "postponed", priority: "low" },
};

export const URGENT_PENDENCIES = {
  ipva: { value: 1205.95, dueDate: "current_month", priority: "critical" },
  seguroCarro: { value: 1550, dueDate: "current_month", priority: "critical" },
  dalila: { value: 500, dueDate: "current_month", priority: "high" },
  escola: { value: 1800, dueDate: "current_month", priority: "high" },
  coren: { value: 650, dueDate: "overdue", priority: "high" },
  carroAtraso: { value: 2690, dueDate: "overdue", priority: "critical" },
  cartaoMae: { value: 280, dueDate: "current_month", priority: "high" },
  faxineira: { value: 600, dueDate: "current_month", priority: "medium" },
};

