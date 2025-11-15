import express from "express";
import axios from "axios";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();
app.use(cors());

const { SAP_API_URL, SAP_USER, SAP_PASS } = process.env;
const PORT = process.env.PORT || 5000;

app.get("/api/purchase-orders", async (_req, res) => {
  try {
    const response = await axios.get(SAP_API_URL, {
      auth: { username: SAP_USER, password: SAP_PASS },
      headers: { Accept: "application/json" }
    });

    const sapData = response.data.value;

    // ⭐ MAP SAP → FRONTEND
    const mapped = sapData.map((po) => ({
      PurchaseOrderNumber: po.PurchaseOrder || "",
      Vendor: po.Supplier || "",
      Material: po.Material || "",
      PODate: po.CreationDate || "",
      Status: po.LifecycleStatus || ""
    }));

    res.json(mapped);
  } catch (err) {
    console.error("❌ SAP fetch failed:", err.message);
    res.status(500).json({ error: "Failed to fetch purchase orders" });
  }
});

app.listen(PORT, () =>
  console.log(`Backend running → http://localhost:${PORT}`)
);
