import {BrowserRouter, Routes, Route} from "react-router-dom";
import CreateInvoice from "./pages/CreateInvoice";
import ViewInvoice from "./pages/ViewInvoice";
import Navbar from "./components/Navbar";
import ViewInvoicesList from "./pages/ViewInvoicesList";
import "./App.css";

function App() { 

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<CreateInvoice />} />
        <Route path="/invoices" element={<ViewInvoicesList />} />
        <Route path="/invoice/:id" element={<ViewInvoice />} />
      </Routes> 
    </BrowserRouter>
  );
}

export default App;