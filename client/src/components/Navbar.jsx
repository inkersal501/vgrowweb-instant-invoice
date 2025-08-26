import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 flex justify-between items-center h-14">
        {/* Heading */}
        <h1 className="text-xl font-bold tracking-wide">Instant Invoice</h1>

        {/* Links */}
        <div className="space-x-6">
          <Link to="/" className="hover:underline">
            Create Invoice
          </Link>
          <Link to="/invoices" className="hover:underline">
            View Invoices
          </Link>
        </div>
      </div>
    </nav>
  );
}
