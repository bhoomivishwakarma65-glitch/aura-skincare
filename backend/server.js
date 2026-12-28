
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;
const customersRouter = require("./routes/customers");
const ordersRouter = require("./routes/orders");

const allowedOrigins = [
  "http://localhost:5173",
  "https://aura-skincare-drab.vercel.app",
];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
  })
);
app.use(express.json({ limit: "1mb" }));

app.use("/api/customers", customersRouter);

app.use("/api/orders", ordersRouter);

// Backend status
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Aura Skincare Backend is running!",
    assistant: "Aria AI",
    status: "online",
  });
});

// API health check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    backend: "connected",
    openaiConfigured: Boolean(process.env.OPENAI_API_KEY),
    supabaseConfigured: Boolean(
      process.env.SUPABASE_URL &&
      process.env.SUPABASE_SERVICE_ROLE_KEY
    ),
  });
});

// Create a secure, temporary Realtime token
app.post("/api/realtime/token", async (req, res) => {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({
        success: false,
        error: "OpenAI API key is missing in backend .env",
      });
    }

    const response = await fetch(
      "https://api.openai.com/v1/realtime/client_secrets",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          expires_after: {
            anchor: "created_at",
            seconds: 600,
          },
          session: {
            type: "realtime",
            model: "gpt-realtime-2.1-mini",
            instructions: `
You are Aria, a friendly and professional AI voice assistant
for Aura Skincare.

Help customers with skincare products, order questions,
delivery information and general customer support.

Speak naturally and politely.
Understand and respond in English, Hindi and Hinglish.
Try to respond in the language the customer uses.

Never invent order details, payment status, refund status
or delivery information.
Never claim an order is cancelled unless the backend
confirms the cancellation.
For sensitive or uncertain requests, offer human support.
Do not request passwords, OTPs or full payment card details.
`,
            audio: {
              output: {
                voice: "marin",
              },
            },
          },
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("OpenAI error:", data);
      return res.status(response.status).json({
        success: false,
        error: data.error?.message || "Could not create voice session",
      });
    }

    res.set("Cache-Control", "no-store");

    return res.json({
      success: true,
      token: data.value,
      expiresAt: data.expires_at,
    });
  } catch (error) {
    console.error("Realtime token error:", error.message);

    return res.status(500).json({
      success: false,
      error: "Server could not create an AI voice session",
    });
  }
});

app.listen(PORT, () => {
  console.log("--------------------------------");
  console.log("AURA SKINCARE BACKEND");
  console.log(`Server running: http://localhost:${PORT}`);
  console.log("--------------------------------");
});
