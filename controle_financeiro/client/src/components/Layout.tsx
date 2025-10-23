import { ReactNode } from "react";
import { Link } from "wouter";
import {
    BarChart3,
    CreditCard,
    DollarSign,
    Home,
    Menu,
    TrendingDown,
    TrendingUp,
    X,
    FileText,
  } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface LayoutProps {
  children: ReactNode;
  currentPage?: string;
}

export function Layout({ children, currentPage = "dashboard" }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems = [
    { href: "/", label: "Dashboard", icon: Home, page: "dashboard" },
    { href: "/receitas", label: "Receitas", icon: TrendingUp, page: "receitas" },
    { href: "/despesas", label: "Despesas", icon: TrendingDown, page: "despesas" },
    { href: "/dividas", label: "Dívidas", icon: CreditCard, page: "dividas" },
    { href: "/analise", label: "Análise", icon: BarChart3, page: "analise" },
    { href: "/relatorios", label: "Relatórios", icon: FileText, page: "relatorios" },
  ];

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-sidebar border-r border-sidebar-border transition-transform duration-300 ease-in-out lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-between p-6 border-b border-sidebar-border">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-sidebar-primary rounded-lg flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-sidebar-primary-foreground" />
              </div>
              <h1 className="text-lg font-bold text-sidebar-foreground">
                Financeiro
              </h1>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-sidebar-foreground hover:text-sidebar-accent"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.page;
              return (
                <Link key={item.page} href={item.href}>
                  <a
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      isActive
                        ? "bg-sidebar-primary text-sidebar-primary-foreground"
                        : "text-sidebar-foreground hover:bg-sidebar-accent"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{item.label}</span>
                  </a>
                </Link>
              );
            })}
          </nav>

          {/* Footer */}
          <div className="p-6 border-t border-sidebar-border">
            <p className="text-xs text-sidebar-foreground/70">
              Indira & Helton
            </p>
            <p className="text-xs text-sidebar-foreground/50 mt-1">
              Sistema de Controle Financeiro
            </p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-card border-b border-border px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden text-foreground hover:text-muted-foreground"
          >
            <Menu className="w-6 h-6" />
          </button>
          <h2 className="text-2xl font-bold text-foreground">
            Controle Financeiro
          </h2>
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold">
            IH
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-auto bg-background">
          <div className="container py-8">
            {children}
          </div>
        </main>
      </div>

      {/* Overlay para mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}

