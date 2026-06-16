import React from 'react';

const Sidebar = () => (
  <div className="w-64 bg-slate-900 text-white h-screen p-6">
    <h1 className="text-2xl font-bold mb-10">Clicky Admin</h1>
    <nav>
      <ul className="space-y-4">
        <li className="hover:text-sky-400 cursor-pointer">Dashboard</li>
        <li className="hover:text-sky-400 cursor-pointer">Menus</li>
        <li className="hover:text-sky-400 cursor-pointer">Orders</li>
        <li className="hover:text-sky-400 cursor-pointer">Analytics</li>
      </ul>
    </nav>
  </div>
);

const StatCard = ({ title, value }) => (
  <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
    <h3 className="text-slate-500 text-sm font-medium">{title}</h3>
    <p className="text-3xl font-bold mt-2">{value}</p>
  </div>
);

const App = () => {
  return (
    <div className="flex bg-slate-50 min-h-screen">
      <Sidebar />
      <div className="flex-1 p-8">
        <header className="mb-8">
          <h2 className="text-3xl font-bold text-slate-800">Overview</h2>
        </header>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard title="Total Sales" value="2,450" />
          <StatCard title="Active Menus" value="14" />
          <StatCard title="Pending Orders" value="8" />
        </div>
        <div className="mt-8 bg-white p-6 rounded-lg shadow-sm border border-slate-200">
          <h3 className="text-xl font-semibold mb-4">Recent Orders</h3>
          <table className="w-full text-left">
            <thead>
              <tr className="border-b">
                <th className="pb-3 text-slate-600">Customer</th>
                <th className="pb-3 text-slate-600">Menu</th>
                <th className="pb-3 text-slate-600">Total</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="py-4">John Doe</td>
                <td className="py-4">Burger King Set</td>
                <td className="py-4">4.00</td>
              </tr>
              <tr>
                <td className="py-4">Jane Smith</td>
                <td className="py-4">Vegan Pizza</td>
                <td className="py-4">8.50</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default App;
