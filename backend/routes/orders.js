
const express = require("express");
const router = express.Router();
const supabase = require("../config/supabase");

// 1. Get all orders
router.get("/", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;

    res.status(200).json({
      success: true,
      orders: data || []
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// 2. Verify order using Order ID and phone last 4 digits
router.post("/verify", async (req, res) => {
  try {
    const { orderId, phoneLast4 } = req.body;

    if (!orderId || !/^\d{4}$/.test(String(phoneLast4 || ""))) {
      return res.status(400).json({
        success: false,
        error: "Valid Order ID and 4-digit phone number are required."
      });
    }

    const { data, error } = await supabase
      .from("orders")
      .select("order_id, customer_name, product, amount, status, payment_method, tracking_carrier, tracking_number, delivery_note")
      .eq("order_id", String(orderId).trim().toUpperCase())
      .eq("phone_last4", String(phoneLast4))
      .maybeSingle();

    if (error) throw error;

    if (!data) {
      return res.status(404).json({
        success: false,
        error: "Order not found or verification failed."
      });
    }

    res.status(200).json({
      success: true,
      verified: true,
      order: data
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// 3. Cancel only eligible Processing orders
router.post("/cancel", async (req, res) => {
  try {
    const {
      orderId,
      phoneLast4,
      confirmed,
      confirmationText
    } = req.body;

    const normalizedId = String(orderId || "").trim().toUpperCase();

    if (!normalizedId || !/^\d{4}$/.test(String(phoneLast4 || ""))) {
      return res.status(400).json({
        success: false,
        error: "Valid Order ID and phone verification are required."
      });
    }

    if (
      confirmed !== true ||
      confirmationText !== `CANCEL ${normalizedId}`
    ) {
      return res.status(400).json({
        success: false,
        error: `Please confirm by entering CANCEL ${normalizedId}.`
      });
    }

    const { data, error } = await supabase
      .from("orders")
      .update({ status: "Cancelled" })
      .eq("order_id", normalizedId)
      .eq("phone_last4", String(phoneLast4))
      .eq("status", "Processing")
      .select("order_id, customer_name, product, status")
      .maybeSingle();

    if (error) throw error;

    if (!data) {
      return res.status(409).json({
        success: false,
        error: "Order cannot be cancelled. Only Processing orders are eligible."
      });
    }

    res.status(200).json({
      success: true,
      message: "Order cancelled successfully.",
      order: data
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

module.exports = router;
