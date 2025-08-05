import "./globals.css";

export const metadata = {
  title: "PharmaCare - Pharmacy Management System",
  description: "Comprehensive pharmacy management solution for inventory, sales, and customer management",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 min-h-screen">
        <div className="flex">
          {/* Sidebar Navigation */}
          <nav className="w-64 bg-blue-900 text-white min-h-screen fixed left-0 top-0 z-10">
            <div className="p-6">
              <h1 className="text-2xl font-bold mb-8 text-center">PharmaCare</h1>
              <ul className="space-y-2">
                <li>
                  <a href="/" className="flex items-center p-3 rounded-lg hover:bg-blue-800 transition-colors">
                    <span className="ml-3">Dashboard</span>
                  </a>
                </li>
                <li>
                  <a href="/inventory" className="flex items-center p-3 rounded-lg hover:bg-blue-800 transition-colors">
                    <span className="ml-3">Inventory</span>
                  </a>
                </li>
                <li>
                  <a href="/sales" className="flex items-center p-3 rounded-lg hover:bg-blue-800 transition-colors">
                    <span className="ml-3">Sales</span>
                  </a>
                </li>
                <li>
                  <a href="/customers" className="flex items-center p-3 rounded-lg hover:bg-blue-800 transition-colors">
                    <span className="ml-3">Customers</span>
                  </a>
                </li>
                <li>
                  <a href="/suppliers" className="flex items-center p-3 rounded-lg hover:bg-blue-800 transition-colors">
                    <span className="ml-3">Suppliers</span>
                  </a>
                </li>
                <li>
                  <a href="/reports" className="flex items-center p-3 rounded-lg hover:bg-blue-800 transition-colors">
                    <span className="ml-3">Reports</span>
                  </a>
                </li>
              </ul>
            </div>
          </nav>

          {/* Main Content */}
          <main className="flex-1 ml-64">
            <header className="bg-white shadow-sm border-b border-gray-200 p-4">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold text-gray-800">Pharmacy Management System</h2>
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-gray-600">Welcome, Admin</span>
                  <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-medium">
                    A
                  </div>
                </div>
              </div>
            </header>
            <div className="p-6">
              {children}
            </div>
          </main>
        </div>
      </body>
    </html>
  );
}
