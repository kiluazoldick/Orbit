"use client";

import { useState } from "react";
import {
  Activity,
  ArrowUpRight,
  CircleDashed,
  CreditCard,
  LayoutDashboard,
  Package,
  Settings2,
  ShoppingBag,
  UsersRound,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type Period = "7j" | "30j" | "12m";
type ChartPoint = { label: string; amount: number };

const chartData: Record<Period, ChartPoint[]> = {
  "7j": [
    { label: "Lun", amount: 4200 },
    { label: "Mar", amount: 5350 },
    { label: "Mer", amount: 4680 },
    { label: "Jeu", amount: 6900 },
    { label: "Ven", amount: 6180 },
    { label: "Sam", amount: 7920 },
    { label: "Dim", amount: 8640 },
  ],
  "30j": [
    { label: "1 juin", amount: 22500 },
    { label: "5 juin", amount: 27800 },
    { label: "9 juin", amount: 25400 },
    { label: "13 juin", amount: 33600 },
    { label: "17 juin", amount: 30200 },
    { label: "21 juin", amount: 41200 },
    { label: "25 juin", amount: 38900 },
    { label: "30 juin", amount: 48920 },
  ],
  "12m": [
    { label: "Jan", amount: 28600 },
    { label: "Fév", amount: 31400 },
    { label: "Mar", amount: 29800 },
    { label: "Avr", amount: 35200 },
    { label: "Mai", amount: 38100 },
    { label: "Juin", amount: 36200 },
    { label: "Juil", amount: 41900 },
    { label: "Août", amount: 39400 },
    { label: "Sep", amount: 45800 },
    { label: "Oct", amount: 43200 },
    { label: "Nov", amount: 46500 },
    { label: "Déc", amount: 48920 },
  ],
};

const products = [
  { name: "Orbit One · Graphite", units: 486, share: 88 },
  { name: "Orbit One · Silver", units: 372, share: 69 },
  { name: "Orbit Mini · Graphite", units: 298, share: 55 },
  { name: "Orbit Studio", units: 214, share: 40 },
  { name: "Orbit Dock", units: 162, share: 30 },
];

const orders = [
  {
    id: "#OR-2849",
    initials: "SL",
    customer: "Sarah Laurent",
    product: "Orbit One · Graphite",
    date: "31 déc. 2026",
    amount: "€ 249,00",
    status: "Expédiée",
    complete: true,
  },
  {
    id: "#OR-2848",
    initials: "MD",
    customer: "Mathis Dubois",
    product: "Orbit Mini · Silver",
    date: "31 déc. 2026",
    amount: "€ 189,00",
    status: "En préparation",
    complete: false,
  },
  {
    id: "#OR-2847",
    initials: "AL",
    customer: "Amélie Leroy",
    product: "Orbit Studio",
    date: "30 déc. 2026",
    amount: "€ 429,00",
    status: "Livrée",
    complete: true,
  },
  {
    id: "#OR-2846",
    initials: "NB",
    customer: "Noah Bernard",
    product: "Orbit One · Silver",
    date: "30 déc. 2026",
    amount: "€ 249,00",
    status: "Livrée",
    complete: true,
  },
];

const navItems = [
  {
    label: "Vue d’ensemble",
    href: "#overview",
    icon: LayoutDashboard,
    active: true,
  },
  { label: "Commandes", href: "#orders", icon: ShoppingBag, active: false },
  { label: "Produits", href: "#products", icon: Package, active: false },
  { label: "Clients", href: "#orders", icon: UsersRound, active: false },
  { label: "Paiements", href: "#overview", icon: CreditCard, active: false },
];

const euro = new Intl.NumberFormat("fr-FR", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

function RevenueTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ value?: number }>;
  label?: string;
}) {
  if (!active || !payload?.length) return null;

  return (
    <div className="chart-tooltip">
      <p className="chart-tooltip-label">{label}</p>
      <p className="chart-tooltip-value">
        {euro.format(Number(payload[0].value))}
      </p>
    </div>
  );
}

export default function Dashboard() {
  const [period, setPeriod] = useState<Period>("30j");

  return (
    <div className="dashboard-shell" id="overview">
      <aside className="sidebar">
        <a
          className="brand-mark"
          href="#overview"
          aria-label="Orbit, vue d’ensemble"
        >
          <CircleDashed size={19} strokeWidth={1.8} aria-hidden="true" />
        </a>
        <nav className="side-nav" aria-label="Navigation principale">
          {navItems.map(({ label, href, icon: Icon, active }) => (
            <a
              key={label}
              className="side-link"
              href={href}
              aria-label={label}
              aria-current={active ? "page" : undefined}
              title={label}
            >
              <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
            </a>
          ))}
        </nav>
        <div className="side-spacer" />
        <a
          className="side-link"
          href="#overview"
          aria-label="Paramètres"
          title="Paramètres"
        >
          <Settings2 size={18} strokeWidth={1.7} aria-hidden="true" />
        </a>
        <div
          className="profile-mark"
          aria-label="Profil Orbit"
          title="Profil Orbit"
        >
          OR
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="page-topline">
          <div>
            <p className="eyebrow">Orbit / Performance</p>
            <h1 className="page-title">Ventes</h1>
          </div>
          <div className="topline-meta">
            <span className="live-dot" aria-hidden="true" />
            Données de démonstration
          </div>
        </header>

        <section className="revenue-row" aria-label="Chiffre d’affaires">
          <div className="revenue-copy">
            <div>
              <p className="revenue-label">Chiffre d’affaires net</p>
              <p className="revenue-value">48 920 €</p>
            </div>
            <span className="revenue-trend">
              <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
              +12,4 %
            </span>
          </div>
          <div
            className="period-switch"
            role="group"
            aria-label="Période du graphique"
          >
            {(["7j", "30j", "12m"] as const).map((value) => (
              <button
                className="period-button"
                type="button"
                key={value}
                aria-pressed={period === value}
                onClick={() => setPeriod(value)}
              >
                {value === "12m" ? "12 mois" : value.replace("j", " j")}
              </button>
            ))}
          </div>
        </section>

        <div className="content-grid">
          <section
            className="panel chart-panel"
            aria-labelledby="sales-chart-heading"
          >
            <div className="panel-heading">
              <div>
                <h2 className="panel-title" id="sales-chart-heading">
                  Évolution des ventes
                </h2>
                <p className="panel-subtitle">
                  Chiffre d’affaires sur la période sélectionnée
                </p>
              </div>
              <div className="chart-legend">
                <span className="legend-line" aria-hidden="true" /> Revenus
              </div>
            </div>
            <div
              className="chart-plot"
              role="img"
              aria-label="Graphique du chiffre d’affaires, survoler pour consulter les valeurs"
            >
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={chartData[period]}
                  margin={{ top: 10, right: 5, left: 0, bottom: 0 }}
                >
                  <defs>
                    <linearGradient
                      id="orbitRevenueFill"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor="#2EE6C5"
                        stopOpacity={0.23}
                      />
                      <stop offset="96%" stopColor="#2EE6C5" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    vertical={false}
                    stroke="#26262A"
                    strokeDasharray="3 6"
                  />
                  <XAxis
                    dataKey="label"
                    axisLine={false}
                    tickLine={false}
                    tick={{
                      fill: "rgba(242, 242, 240, .42)",
                      fontSize: 10,
                      fontFamily: "var(--font-jetbrains)",
                    }}
                    dy={10}
                    minTickGap={18}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(value: number) =>
                      `${Math.round(value / 1000)}k`
                    }
                    tick={{
                      fill: "rgba(242, 242, 240, .38)",
                      fontSize: 10,
                      fontFamily: "var(--font-jetbrains)",
                    }}
                    width={34}
                    domain={[0, "auto"]}
                  />
                  <Tooltip
                    content={<RevenueTooltip />}
                    cursor={{
                      stroke: "rgba(242, 242, 240, .24)",
                      strokeDasharray: "3 4",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="amount"
                    stroke="#2EE6C5"
                    strokeWidth={2}
                    fill="url(#orbitRevenueFill)"
                    activeDot={{
                      r: 4,
                      fill: "#2EE6C5",
                      stroke: "#0A0A0B",
                      strokeWidth: 2,
                    }}
                    isAnimationActive={false}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </section>

          <section
            className="panel products-panel"
            id="products"
            aria-labelledby="products-heading"
          >
            <div className="panel-heading products-heading">
              <div>
                <h2 className="panel-title" id="products-heading">
                  Meilleures ventes
                </h2>
                <p className="panel-subtitle">Unités vendues</p>
              </div>
              <Activity
                size={16}
                strokeWidth={1.6}
                color="rgba(242, 242, 240, .46)"
                aria-hidden="true"
              />
            </div>
            <div className="product-list">
              {products.map((product) => (
                <div className="product-row" key={product.name}>
                  <div className="product-meta">
                    <span className="product-name">{product.name}</span>
                    <span className="product-count">{product.units}</span>
                  </div>
                  <div
                    className="product-track"
                    aria-label={`${product.share} % du produit le plus vendu`}
                  >
                    <div
                      className="product-fill"
                      style={{ width: `${product.share}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="products-footer">
              <span>Total produits</span>
              <strong>1 532 unités</strong>
            </div>
          </section>
        </div>

        <section
          className="panel orders-panel"
          id="orders"
          aria-labelledby="orders-heading"
        >
          <div className="panel-heading orders-heading">
            <div>
              <h2 className="panel-title" id="orders-heading">
                Commandes récentes
              </h2>
              <p className="panel-subtitle">
                Les dernières transactions de la boutique
              </p>
            </div>
            <span className="orders-count">04 commandes</span>
          </div>
          <div className="orders-scroll">
            <table className="orders-table">
              <caption className="sr-only">Commandes récentes Orbit</caption>
              <thead>
                <tr>
                  <th scope="col">Commande</th>
                  <th scope="col">Client</th>
                  <th scope="col">Produit</th>
                  <th scope="col">Date</th>
                  <th scope="col">Montant</th>
                  <th scope="col">Statut</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id}>
                    <td className="order-id">{order.id}</td>
                    <td>
                      <span className="customer-cell">
                        <span className="customer-initials" aria-hidden="true">
                          {order.initials}
                        </span>
                        {order.customer}
                      </span>
                    </td>
                    <td>{order.product}</td>
                    <td>{order.date}</td>
                    <td className="order-amount">{order.amount}</td>
                    <td>
                      <span
                        className={`status${order.complete ? " status-complete" : ""}`}
                      >
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <p className="sr-only">
          Tableau de démonstration avec des données de vente fictives.
        </p>
      </main>
    </div>
  );
}
