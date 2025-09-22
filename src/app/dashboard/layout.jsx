export default function DashboardLayout({ children }) {
  return (
    <div className="dashboard-layout">
      <aside>Sidebar Navigation</aside>
      <div className="dashboard-content">
        <header>Dashboard Header</header>
        <main>{children}</main>
      </div>
    </div>
  );
}
