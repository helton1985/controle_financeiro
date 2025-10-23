# Sistema de Controle Financeiro

Um aplicativo web completo para gestão financeira pessoal, desenvolvido com React 19, Tailwind CSS e shadcn/ui.

## 🎯 Funcionalidades

- **Dashboard**: Resumo executivo com indicadores principais (renda, despesas, saldo, pendências)
- **Receitas**: Registre receitas extras e renda variável com persistência em localStorage
- **Despesas**: Registre despesas adicionais com categorização automática
- **Dívidas**: Visualização completa de dívidas a negociar e pendências urgentes
- **Análise**: Relatórios financeiros com índices, fluxo de caixa e recomendações
- **Responsivo**: Design mobile-first que funciona em todos os dispositivos

## 🚀 Começando

### Pré-requisitos

- Node.js 18+ e npm/pnpm
- Git

### Instalação Local

```bash
# Clonar o repositório
git clone <seu-repositorio>
cd controle_financeiro

# Instalar dependências
pnpm install

# Iniciar servidor de desenvolvimento
pnpm dev
```

O aplicativo estará disponível em `http://localhost:5173`

## 📊 Dados Financeiros

O sistema vem pré-configurado com os seguintes dados:

### Receitas Mensais
- **Indira (Renda Fixa)**: R$ 7.000,00
- **Helton (Renda Variável)**: Registre conforme receber

### Despesas Mensais Fixas
- Casa: R$ 2.000,00
- Carro: R$ 1.345,00
- Mercado: R$ 1.600,00
- Gasolina: R$ 1.000,00
- E outras despesas essenciais

### Dívidas a Negociar
- Itau: R$ 8.000,00 (negociação)
- PicPay: R$ 4.000,00 (negociação)
- Santander: R$ 4.383,31 (negociação)
- Cartão Mãe: R$ 1.120,00 (4 parcelas)
- Empréstimo Helder: R$ 34.000,00 (postergado)

### Pendências Urgentes
- IPVA: R$ 1.205,95
- Seguro Carro: R$ 1.550,00
- Escola: R$ 1.800,00
- Dalila: R$ 500,00
- Coren: R$ 650,00
- Carro (atraso): R$ 2.690,00

## 💾 Armazenamento de Dados

O aplicativo utiliza **localStorage** para persistir dados:
- Todas as transações registradas (receitas e despesas)
- Renda variável de Helton
- Os dados são salvos automaticamente e recuperados ao recarregar a página

## 🎨 Design

- **Tema**: Claro (padrão) com suporte a tema escuro
- **Cores**: Verde para receitas, vermelho para despesas, âmbar para pendências
- **Componentes**: shadcn/ui para consistência e acessibilidade
- **Responsividade**: Mobile-first com breakpoints em sm, md, lg

## 📱 Páginas

### Dashboard
- Resumo executivo com 4 indicadores principais
- Alertas de déficit e pendências urgentes
- Resumo de receitas e despesas principais
- Ações recomendadas

### Receitas
- Formulário para registrar receitas extras
- Campo para renda variável de Helton
- Listagem de todas as receitas registradas
- Cálculo automático do total

### Despesas
- Formulário para registrar despesas adicionais
- Categorização automática
- Listagem de despesas registradas
- Comparação com despesas fixas

### Dívidas
- Visualização de pendências urgentes
- Listagem de dívidas a negociar
- Plano de ação recomendado
- Status de cada dívida

### Análise
- Fluxo de caixa visual
- Índices financeiros (taxa de despesa, margem de segurança)
- Top 5 despesas e receitas
- Recomendações personalizadas

## 🔧 Configuração

Para modificar os dados financeiros, edite o arquivo `client/src/const.ts`:

```typescript
export const INITIAL_INCOME = {
  indira: 7000,
  helton: 0,
};

export const MONTHLY_EXPENSES = {
  casa: 2000,
  // ... outras despesas
};

export const DEBTS = {
  itau: { value: 8000, status: "negotiation", priority: "high" },
  // ... outras dívidas
};
```

## 🌐 Deploy no Netlify

### Opção 1: Conectar GitHub

1. Faça push do código para um repositório GitHub
2. Acesse [Netlify](https://netlify.com)
3. Clique em "New site from Git"
4. Selecione seu repositório
5. Configure:
   - **Build command**: `pnpm build`
   - **Publish directory**: `dist`
6. Clique em "Deploy"

### Opção 2: Deploy Manual

```bash
# Fazer build do projeto
pnpm build

# Instalar Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

## 📝 Estrutura do Projeto

```
controle_financeiro/
├── client/
│   ├── src/
│   │   ├── pages/          # Páginas da aplicação
│   │   ├── components/     # Componentes reutilizáveis
│   │   ├── hooks/          # Custom hooks
│   │   ├── contexts/       # React contexts
│   │   ├── lib/            # Utilitários
│   │   ├── const.ts        # Constantes financeiras
│   │   ├── App.tsx         # Roteamento
│   │   └── main.tsx        # Entry point
│   ├── public/             # Arquivos estáticos
│   └── index.html          # HTML principal
├── shared/                 # Código compartilhado
└── package.json
```

## 🔐 Segurança

- Dados sensíveis são armazenados localmente no navegador (localStorage)
- Nenhuma informação é enviada para servidores externos
- Para informações sensíveis, considere usar um backend seguro

## 🐛 Troubleshooting

### Dados não aparecem após recarregar
- Verifique se o localStorage está habilitado no navegador
- Limpe o cache do navegador e recarregue

### Estilos não carregam corretamente
- Limpe o cache: `pnpm clean`
- Reinstale dependências: `pnpm install`
- Reinicie o servidor: `pnpm dev`

## 📞 Suporte

Para dúvidas ou problemas, consulte a documentação do projeto ou entre em contato.

## 📄 Licença

Este projeto é fornecido como está para uso pessoal.

---

**Desenvolvido com ❤️ para ajudar na organização financeira**

