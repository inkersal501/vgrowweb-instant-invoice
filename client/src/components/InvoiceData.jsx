import InvoiceTable from "./InvoiceTable"; 

function InvoiceData({ invoice }) {
  return (
    <div className="mt-6 p-6 border rounded-lg bg-white max-w-3xl mx-auto print:p-2">
      {/* Header */}
      <div className="flex justify-between items-center border-b pb-4 mb-4 print:border-b-2">
        <div>
          <h1 className="text-2xl font-bold text-blue-900">VGrowWeb</h1>
          <p className="text-sm text-gray-500">Web Solutions for Growth</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-500">
            Invoice No: <span className="font-semibold text-black">{invoice.invoiceNo}</span>
          </p>
          <p className="text-sm text-gray-500">
            Date: <span className="font-semibold text-black">{invoice.date}</span>
          </p>
        </div>
      </div>

      {/* Client Info */}
      <div className="mb-4">
        <p className="text-sm text-gray-500">Bill To:</p>
        <p className="font-semibold">{invoice.clientName}</p>
      </div>

      {/* Items Table */}
      <InvoiceTable items={invoice.items} />

      {/* Total */}
      <div className="flex justify-end mt-4">
        <p className="font-semibold text-lg">Total: Rs.{invoice.total}</p>
      </div>

      {/* Legal/Notes */}
      <div className="mt-6 flex justify-between text-sm text-gray-500 print:text-black flex-wrap">
        
        <div className="max-w-xs">
          <p>Thank you for your business!</p>
          <p>Please make the payment within 15 days.</p>
          <p>All rights reserved © {new Date().getFullYear()} VGrowWeb</p>
        </div>

        <div className="max-w-xs text-right mt-4 sm:mt-0">
          <p className="font-semibold">Payment:</p>
          <p>Online Payment</p>
        </div>
      </div>
    </div>
  );
}

export default InvoiceData