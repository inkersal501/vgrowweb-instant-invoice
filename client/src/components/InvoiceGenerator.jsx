import { useState } from "react";
import axios from "axios"; 
import { useNavigate } from "react-router-dom";
import {baseUrl} from "../js/config";

export default function InvoiceGenerator() { 

  const navigate = useNavigate();

  const [clientName, setClientName] = useState("");
  const [secretKey, setSecretKey] = useState("");
  const [items, setItems] = useState([{ description: "", quantity: 1, price: 0 }]);
  const [total, setTotal] = useState(0); 
  const [message, setMessage] = useState("");

  const handleItemChange = (index, field, value) => {
    const newItems = [...items];
    newItems[index][field] = field === "description" ? value : Number(value);
    setItems(newItems);
    calculateTotal(newItems);
  };

  const calculateTotal = (itemsArr) => {
    const sum = itemsArr.reduce((acc, item) => acc + item.quantity * item.price, 0);
    setTotal(sum);
  };

  const addItem = () => setItems([...items, { description: "", quantity: 1, price: 0 }]);
  const removeItem = (index) => {
    const newItems = items.filter((_, i) => i !== index);
    setItems(newItems);
    calculateTotal(newItems);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if(!secretKey) {
      setMessage("Please enter Secret Key!");
      return;
    }

    if (!clientName) {
      setMessage("Please enter Client Name!");
      return;
    }

    try {
      const res = await axios.post(`${baseUrl}/invoices`, {
        secretKey,
        clientName,
        items,
        total,
      });
 
      setMessage("Invoice saved!");
      // Reset form for next invoice
      setClientName("");
      setItems([{ description: "", quantity: 1, price: 0 }]);
      setTotal(0);
      setTimeout(() => {
        navigate(`/invoice/${res.data._id}`);
      }, 1500);      
    } catch (err) {
      console.error(err);
      setMessage("Error saving invoice!");
    }
  };
  
  return (
    <div className="max-w-3xl mx-auto p-6 bg-white shadow-lg rounded-xl">
      <h2 className="text-2xl font-bold mb-4">Invoice Generator</h2>
      {message && <p className="mb-4">{message}</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex gap-5">
          <div className="w-full">
            <input
              type="text"
              placeholder="Client Name"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              className="w-full p-2 border rounded"
            />
          </div>
          <div className="w-50">
            <input
              type="text"
              placeholder="Secret Key"
              value={secretKey}
              onChange={(e) => setSecretKey(e.target.value)}
              className="w-full p-2 border rounded"
            />            
          </div>
        </div>
        

        <div>
          <h3 className="font-semibold mb-2">Items</h3>
          {items.map((item, idx) => (
            <div key={idx} className="flex gap-2 mb-2">
              <input
                type="text"
                placeholder="Description"
                value={item.description}
                onChange={(e) => handleItemChange(idx, "description", e.target.value)}
                className="flex-1 p-2 border rounded"
              />
              <input
                type="number"
                placeholder="Qty"
                value={item.quantity}
                onChange={(e) => handleItemChange(idx, "quantity", e.target.value)}
                className="w-20 p-2 border rounded"
              />
              <input
                type="number"
                placeholder="Price"
                value={item.price}
                onChange={(e) => handleItemChange(idx, "price", e.target.value)}
                className="w-24 p-2 border rounded"
              />
              <button type="button" onClick={() => removeItem(idx)} className="bg-red-500 text-white px-2 rounded">
                X
              </button>
            </div>
          ))}
          <button type="button" onClick={addItem} className="bg-blue-600 text-white px-4 py-1 rounded">
            + Add Item
          </button>
        </div>

        <p className="font-semibold">Total: Rs.{total}</p>

        <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded">
          Save Invoice
        </button>
      </form>
 
    </div>
  );
}
