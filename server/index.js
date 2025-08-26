import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import morgan from "morgan";

dotenv.config();
const secretKey = (process.env.SECRET_KEY).toString();
 
const app = express();
app.use(cors());
app.use(express.json());

// MongoDB Connect
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB connected"))
.catch((err) => console.error(err));

// Invoice Schema
const invoiceSchema = mongoose.Schema({
  invoiceNo: { type: Number, required: true, unique: true },
  date: { type: String, required: true },
  clientName: { type: String, required: true },
  items: [
    {
      description: String,
      quantity: Number,
      price: Number,
    },
  ],
  total: Number,
}, {timestamps: true});

const Invoice = mongoose.model("Invoice", invoiceSchema);

// Routes
app.use(morgan('combined'));

// GET all invoices
app.get("/api/invoices", async (req, res) => {
  try {
    const invoices = await Invoice.find();
    res.json(invoices);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST create invoice
app.post("/api/invoices", async (req, res) => {
 
  if(req.body.secretKey !== secretKey){
    res.status(401).json({ message: "Secret Key is wrong/invalid" });
  }
  try {
    // Get last invoice
    const lastInvoice = await Invoice.findOne().sort({ invoiceNo: -1 }); 

    let newNumber = 1;
    if (lastInvoice && lastInvoice.invoiceNo) {
      newNumber = lastInvoice.invoiceNo + 1;  
    }
 
    const today = new Date();
    const formattedDate = `${String(today.getDate()).padStart(2, "0")}/${
      String(today.getMonth() + 1).padStart(2, "0")
    }/${today.getFullYear()}`;
 
    const invoice = await Invoice.create({
      invoiceNo: newNumber,
      date: formattedDate,
      clientName: req.body.clientName,
      items: req.body.items,
      total: req.body.total,
    });
 
    
    const responseInvoice = {
      ...invoice._doc,
      invoiceNo: `VGW-INV-${invoice._doc.invoiceNo}`,
    };

    res.status(201).json(responseInvoice);
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: err.message });
  }
});

// GET invoice by id
app.get("/api/invoices/:id", async (req, res) => {
  try {
    const invoice = await Invoice.findById(req.params.id);
    if (!invoice) return res.status(404).json({ message: "Invoice not found" });
    const responseInvoice = {
      ...invoice._doc,
      invoiceNo: `VGW-INV-${invoice._doc.invoiceNo.toString().padStart(4, "0")}`,
    };
    res.json(responseInvoice);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
