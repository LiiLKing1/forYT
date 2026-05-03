import { Navbar } from "./Navbar.jsx";

export function PageShell({ children }) {
  return (
    <div className="app-shell">
      <Navbar />
      <main>{children}</main>
    </div>
  );
}

