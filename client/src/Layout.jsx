
import { NavLink, Outlet } from 'react-router-dom';
import './Layout.css';
function Layout() {
  const menuItems = [
    { name: "Dashboard", path: "/", icon: "bi-grid-1x2-fill" },
    { name: "Products", path: "/products", icon: "bi-box-seam" },
    { name: "Add Product", path: "/add-product", icon: "bi-plus-square" },
    { name: "Create Invoice", path: "/create-invoice", icon: "bi-receipt" },
    { name: "Invoice History", path: "/invoices", icon: "bi-clock-history" }
  ];

  return (
    <div className="app-layout">

      <aside className="app-sidebar">
        <div className="sidebar-brand">
          <div className="brand-icon">
            <i className="bi bi-receipt-cutoff"></i>
          </div>
          <span>GST BILLING</span>
        </div>

        <p className="sidebar-label">WORKSPACE</p>

        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? "active" : ""}`
              }
            >
              <i className={`bi ${item.icon}`}></i>
              <span>{item.name}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-version">
            <i className="bi bi-shield-check"></i>
            <span>Inventory & Billing System</span>
          </div>
        </div>
      </aside>

      <main className="app-main">

        <header className="app-topbar">
          <div>
            <h6>GST Invoice & Inventory Management</h6>
            <small>Manage your business efficiently</small>
          </div>

          <div className="topbar-icon">
            <i className="bi bi-person-circle"></i>
          </div>
        </header>

        <section className="app-content">
          <Outlet />
        </section>

      </main>
    </div>
  );
}

export default Layout;
