// Import packages
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const fs = require("fs-extra");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

// JSON file paths
const ordersFile = path.join(__dirname, "data", "orders.json");
const contactsFile = path.join(__dirname, "data", "contacts.json");

// Ensure files exist
fs.ensureFileSync(ordersFile);
fs.ensureFileSync(contactsFile);

// ================= CONTACT API =================
app.post("/api/contact", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // Validation
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    let contacts = [];

    try {
      contacts = await fs.readJson(contactsFile);
    } catch {
      contacts = [];
    }

    contacts.push({
      id: Date.now(),
      name,
      email,
      message,
      createdAt: new Date()
    });

    await fs.writeJson(contactsFile, contacts, { spaces: 2 });

    res.json({
      success: true,
      message: "Message sent successfully!"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error"
    });
  }
});

// ================= ORDER API =================
app.post("/api/order", async (req, res) => {
  try {
    const { customer, items, total } = req.body;

    if (!customer || !items || !total) {
      return res.status(400).json({
        success: false,
        message: "Missing order data"
      });
    }

    let orders = [];

    try {
      orders = await fs.readJson(ordersFile);
    } catch {
      orders = [];
    }

    orders.push({
      id: Date.now(),
      customer,
      items,
      total,
      createdAt: new Date()
    });

    await fs.writeJson(ordersFile, orders, { spaces: 2 });

    res.json({
      success: true,
      message: "Order placed successfully!"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error"
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});