
const express = require("express");
const router = express.Router();
const supabase = require("../config/supabase");

// Get all customers
router.get("/", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("customers")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;

    res.json({ success: true, customers: data });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Add a customer
router.post("/", async (req, res) => {
  try {
    const { name, phone, email } = req.body;

    if (!name) {
      return res.status(400).json({
        success: false,
        error: "Customer name is required"
      });
    }

    const { data, error } = await supabase
      .from("customers")
      .insert([{ name, phone, email }])
      .select()
      .single();

    if (error) throw error;

    res.status(201).json({ success: true, customer: data });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

module.exports = router;
