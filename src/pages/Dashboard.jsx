import CustomerList from "../components/Customers/CustomerList";
import { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";

export default function Dashboard() {
  const { user, logout } = useContext(AuthContext);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Header */}
      <header className="bg-blue-600 text-white p-4 flex justify-between items-center shadow-md">
        <h1 className="text-2xl font-bold">CRM Dashboard</h1>
        <div className="flex items-center gap-4">
          {user && (
            <span className="font-medium">
              Welcome, {user.name || user.email}
            </span>
          )}
          <button
            onClick={logout}
            className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded-lg"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-6">
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h2 className="text-xl font-semibold mb-4">Manage Customers</h2>
          <CustomerList />
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-200 text-center p-3 text-sm">
        © {new Date().getFullYear()} CRM System. All rights reserved.
      </footer>
    </div>
  );
}
