import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import {baseUrl} from "../js/config";

export default function InvoiceList() { 
  
  const [invoices, setInvoices] = useState([]);

  useEffect(() => {
    fetchInvoices();
  }, []);

  const fetchInvoices = async () => {
    try {
      const res = await axios.get(`${baseUrl}/invoices`);
      setInvoices(res.data);
    } catch (err) {
      console.error("Error fetching invoices:", err);
    }
  };

  return (
    <div className="max-w-5xl mx-auto my-10 p-4">
      <h2 className="text-2xl font-bold mb-6">Invoices List</h2>
      {invoices.length === 0 ? (
        <p>No invoices available.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="p-2 border">Invoice No</th>
                <th className="p-2 border">Date</th>
                <th className="p-2 border">Client Name</th>
                <th className="p-2 border">Total (Rs)</th>
                <th className="p-2 border">View</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((inv) => (
                <tr key={inv._id} className="hover:bg-gray-100">
                  <td className="p-2 border text-center">{inv.invoiceNo}</td>
                  <td className="p-2 border text-center">{inv.date}</td>
                  <td className="p-2 border">{inv.clientName}</td>
                  <td className="p-2 border text-end">{inv.total.toFixed(2)}</td>
                  <td className="p-2 border text-center">
                    <Link to={`/invoice/${inv._id}`} className="text-blue-500">View</Link>
                  </td>
                 </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
