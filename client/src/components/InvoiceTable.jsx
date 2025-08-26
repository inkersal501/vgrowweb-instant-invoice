function InvoiceTable({ items }) {
  return (
    <div className="mt-6 p-1 print:p-2 bg-white max-w-3xl mx-auto overflow-x-auto print:overflow-x-visible">
    
        <table className="w-full table-auto border-collapse print:w-full">
            <thead>
            <tr className="bg-blue-900 text-white">
                <th className="p-2 border border-blue-900 text-sm">#</th>
                <th className="p-2 border border-blue-900 text-sm">Description</th>
                <th className="p-2 border border-blue-900 text-sm">Quantity</th>
                <th className="p-2 border border-blue-900 text-sm">Price (Rs)</th>
                <th className="p-2 border border-blue-900 text-sm">Total (Rs)</th>
            </tr>
            </thead>
            <tbody>
            {items.map((item, idx) => (
                <tr key={idx} className="hover:bg-gray-50">
                <td className="p-2 border text-sm">{idx + 1}</td>
                <td className="p-2 border text-sm">{item.description}</td>
                <td className="p-2 border text-sm text-center">{item.quantity}</td>
                <td className="p-2 border text-sm text-end">{item.price.toFixed(2)}</td>
                <td className="p-2 border text-sm text-end">{(item.quantity * item.price).toFixed(2)}</td>
                </tr>
            ))}
            </tbody>
        </table>
 
        </div>
  );
}
export default InvoiceTable;