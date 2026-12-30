
import TransactionHistory from "./pages/TransactionHistory";


import {
  ShieldCheck,
  LayoutDashboard,
  ScanLine,
  MessageSquareWarning,
  History,
  FileWarning,
  Settings,
  Bell,
  Search,
  ArrowUpRight,
  ShieldAlert,
  LockKeyhole,
  Activity
} from "lucide-react";

import "./App.css";

function App() {

  const [activePage, setActivePage] = useState("dashboard");

if (activePage === "history") {
  return (
    <div className="app-layout">
      <main className="main-content">
              <TransactionHistory
          onBack={() => setActivePage("dashboard")}
        />
      </main>
    </div>
  );
}

if (activePage === "transaction") {
  return (
    <div className="app-layout">
      <main className="main-content">
        <TransactionCheck
          onBack={() => setActivePage("dashboard")}
        />
      </main>
    </div>
  );
}

  const features = [
    {
      title: "Transaction Safety Check",
      description: "Analyse payment details before completing a transaction.",
      icon: ShieldCheck,
      color: "blue",
      action: "Check Transaction"
    },
    {
      title: "QR Code Scanner",
      description: "Inspect QR codes and identify suspicious payment details.",
      icon: ScanLine,
      color: "purple",
      action: "Scan QR Code"
    },
    {
      title: "Scam Message Detector",
      description: "Check suspicious SMS messages and payment links.",
      icon: MessageSquareWarning,
      color: "orange",
      action: "Check Message"
    },
    {
      title: "Fraud Reporting",
      description: "Report suspicious recipients and digital payment activity.",
      icon: FileWarning,
      color: "green",
      action: "Report Fraud"
    }
  ];

  return (
    <div className="app-layout">

      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">
            <ShieldCheck size={27} />
          </div>
          <div>
            <h2>SurakshitPay</h2>
            <span>Digital Payment Safety</span>
          </div>
        </div>

        <p className="menu-label">MAIN MENU</p>

        <nav>
          <a className="nav-item active" href="#">
            <LayoutDashboard size={19} /> Dashboard
          </a>
          <a className="nav-item" href="#features">
            <ShieldCheck size={19} /> Security Services
          </a>
         <button
  className="nav-item"
  onClick={() => setActivePage("history")}
  style={{
    width: "100%",
    border: "none",
    background: "transparent",
    cursor: "pointer",
    textAlign: "left"
  }}
>
  <History size={19} />
  Transaction History
</button>
          <a className="nav-item" href="#features">
            <FileWarning size={19} /> Report Fraud
          </a>
        </nav>

        <div className="sidebar-bottom">
          <a className="nav-item" href="#features">
            <Settings size={19} /> Settings
          </a>
          <div className="user-profile">
            <div className="avatar">U</div>
            <div>
              <strong>Guest User</strong>
              <span>Welcome to SurakshitPay</span>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-content">

        <header className="topbar">
          <div>
            <h3>Security Dashboard</h3>
            <p>Your digital payment safety centre</p>
          </div>

          <div className="top-actions">
            <button className="icon-button" aria-label="Notifications">
              <Bell size={20} />
            </button>
            <div className="avatar">U</div>
          </div>
        </header>

        <section className="welcome-section">
          <div>
            <span className="eyebrow">WELCOME TO SURAKSHITPAY</span>
            <h1>Your payments.<br />
              <span>Your protection.</span>
            </h1>
            <p>
              Check potential risks before making digital payments.
              Stay informed, alert and financially secure.
            </p>
          </div>

          <div className="hero-shield">
            <ShieldCheck size={110} strokeWidth={1.2} />
            <div className="shield-lock">
              <LockKeyhole size={25} />
            </div>
          </div>
        </section>

        <section className="security-banner">
          <div className="banner-icon">
            <ShieldAlert size={27} />
          </div>
          <div>
            <strong>Stay alert before every payment</strong>
            <p>Never share your UPI PIN or OTP with anyone.</p>
          </div>
        </section>

        <section className="services-section" id="features">
          <div className="section-heading">
            <div>
              <h2>Security Services</h2>
              <p>Choose a service to assess potential digital payment risks.</p>
            </div>
            <span className="service-count">04 SERVICES</span>
          </div>

          <div className="feature-grid">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div className="feature-card" key={feature.title}>
                  <div className={`feature-icon ${feature.color}`}>
                    <Icon size={25} />
                  </div>

                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>

                 <button
  className="feature-button"
  onClick={() => {
    if (feature.title === "Transaction Safety Check") {
      setActivePage("transaction");
    }
  }}
>
  {feature.action}
  <ArrowUpRight size={16} />
</button>
                </div>
              );
            })}
          </div>
        </section>

        <section className="bottom-section">
          <div className="info-card">
            <div className="info-heading">
              <Activity size={20} />
              <h3>Security Intelligence</h3>
            </div>
            <p>
              AI-powered transaction risk assessment and fraud
              detection capabilities are part of our development roadmap.
            </p>
            <span className="development-tag">
            </span>
          </div>

          <div className="info-card">
            <div className="info-heading">
              <Search size={20} />
              <h3>Safety Reminder</h3>
            </div>
            <p>
              Always verify the recipient and payment amount
              before authorising a digital transaction.
            </p>
            <span className="development-tag">
              Stay Protected
            </span>
          </div>
        </section>

        <footer>
          <span>© 2026 SurakshitPay</span>
          <span>Think Before You Pay. Stay Safe Every Day.</span>
        </footer>

      </main>
    </div>
  );
}

export default App;

import { useState } from "react";
import TransactionCheck from "./pages/TransactionCheck";