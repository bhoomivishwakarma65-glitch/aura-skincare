
import { useEffect, useRef, useState } from "react";
import {
  LayoutDashboard, Users, ShoppingBag, Phone, Settings,
  Menu, Bell, Search, Sparkles, Mic, ArrowUpRight,
  TrendingUp, Clock3, Headset, ChevronDown, PhoneOff
} from "lucide-react";
import "./App.css";
import React from "react";
const API_BASE_URL =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.PROD
    ? "https://aura-skincare-51s6.onrender.com"
    : "http://localhost:5000");

const navigation = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "AI Assistant", icon: Headset },
  { label: "Customers", icon: Users },
  { label: "Orders", icon: ShoppingBag },
  { label: "Call History", icon: Phone },
  { label: "Settings", icon: Settings },
];

const metrics = [
  { label: "Total conversations", value: "1,284", change: "+18.6%", icon: Phone },
  { label: "Orders verified", value: "846", change: "+12.4%", icon: ShoppingBag },
  { label: "Active customers", value: "592", change: "+8.2%", icon: Users },
  { label: "Avg. response time", value: "24 sec", change: "-6.4%", icon: Clock3 },
];

const activity = [
  { name: "Priya Sharma", detail: "Order verification completed", time: "2 min ago", status: "Completed" },
  { name: "Ananya Patel", detail: "Product enquiry · Hindi", time: "12 min ago", status: "Completed" },
  { name: "Riya Mehta", detail: "Human support requested", time: "28 min ago", status: "Transferred" },
  { name: "Sneha Kapoor", detail: "Order cancellation enquiry", time: "45 min ago", status: "Pending" },
];

function App() {
  const [activePage, setActivePage] = useState("Overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="app-shell">
      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark"><Sparkles size={22} /></div>
          <div>
            <h2>AURA</h2>
            <span>SKINCARE STUDIO</span>
          </div>
        </div>

        <div className="workspace-label">WORKSPACE</div>

        <nav className="navigation">
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                className={`nav-item ${activePage === item.label ? "active" : ""}`}
                onClick={() => {
                  setActivePage(item.label);
                  setSidebarOpen(false);
                }}
              >
                <Icon size={19} />
                <span>{item.label}</span>
                {item.label === "AI Assistant" && <span className="live-dot" />}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="assistant-mini">
            <div className="mini-icon"><Sparkles size={18} /></div>
            <div>
              <strong>Aria AI is ready</strong>
              <p>Your assistant is online</p>
            </div>
            <span className="online-dot" />
          </div>
          <div className="profile">
            <div className="avatar">BV</div>
            <div className="profile-info">
              <strong>Studio Manager</strong>
              <span>Administrator</span>
            </div>
            <ChevronDown size={16} />
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <button className="menu-button" onClick={() => setSidebarOpen(!sidebarOpen)}>
            <Menu size={22} />
          </button>
          <div className="breadcrumb">Workspace <span>/</span> {activePage}</div>
          <div className="topbar-actions">
            <div className="search-box">
              <Search size={17} />
              <input placeholder="Search anything..." />
              <kbd>⌘ K</kbd>
            </div>
            <button className="notification-button"><Bell size={19} /><i /></button>
            <div className="top-avatar">BV</div>
          </div>
        </header>

        {activePage === "Overview" && (
          <Dashboard onOpenAssistant={() => setActivePage("AI Assistant")} />
        )}

        {activePage === "AI Assistant" && <Assistant />}

        {!["Overview", "AI Assistant"].includes(activePage) && (
          <Placeholder page={activePage} />
        )}
      </main>
    </div>
  );
}

function Dashboard({ onOpenAssistant }) {
  return (
    <div className="page-content">
      <section className="welcome-row">
        <div>
          <div className="eyebrow"><span /> YOUR BUSINESS AT A GLANCE</div>
          <h1>Good morning, <em>Manager.</em></h1>
          <p>Here’s what’s happening with your skincare studio today.</p>
        </div>
        <button className="date-button">December 27, 2026 <ChevronDown size={16} /></button>
      </section>

      <section className="hero-card">
        <div className="hero-content">
          <div className="hero-tag"><Sparkles size={14} /> MEET YOUR AI ASSISTANT</div>
          <h2>Say hello to <span>Aria.</span></h2>
          <p>Your intelligent skincare companion. Ready to help customers, verify orders and create delightful experiences — in every language.</p>
          <button className="hero-button" onClick={onOpenAssistant}>
            Explore AI Assistant <ArrowUpRight size={17} />
          </button>
        </div>
        <div className="hero-art">
          <div className="orb orb-one" />
          <div className="orb orb-two" />
          <div className="aria-orb"><Sparkles size={43} /></div>
          <div className="floating-label"><span className="online-dot" /> Aria is online</div>
          <div className="floating-caption">Your 24/7 AI companion</div>
        </div>
      </section>

      <section className="section-heading">
        <div><h2>Performance overview</h2><p>Your studio's activity and engagement</p></div>
        <button className="subtle-button">This month <ChevronDown size={15} /></button>
      </section>

      <section className="metrics-grid">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <article className="metric-card" key={metric.label}>
              <div className="metric-top">
                <span>{metric.label}</span>
                <div className="metric-icon"><Icon size={18} /></div>
              </div>
              <div className="metric-value">{metric.value}</div>
              <div className="metric-foot">
                <span><TrendingUp size={13} /> {metric.change}</span> vs last month
              </div>
            </article>
          );
        })}
      </section>

      <section className="lower-grid">
        <article className="panel chart-panel">
          <div className="panel-heading">
            <div><h3>Conversation activity</h3><p>Customer conversations this week</p></div>
            <span className="chart-total">1,284 <small>total</small></span>
          </div>
          <div className="chart">
            {[42,65,50,82,59,92,70,100,74,88,62,95,78,57,86,68,100,75,91,63,83,56,96,72,88,65,100,79].map((height, i) => (
              <div key={i} className="chart-column"><span style={{ height: `${height}%` }} /></div>
            ))}
          </div>
          <div className="chart-labels">
            <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
          </div>
        </article>

        <article className="panel activity-panel">
          <div className="panel-heading">
            <div><h3>Recent activity</h3><p>Latest customer interactions</p></div>
            <button className="text-button">View all</button>
          </div>
          <div className="activity-list">
            {activity.map((item, i) => (
              <div className="activity-item" key={item.name}>
                <div className={`activity-avatar avatar-${i}`}>{item.name.charAt(0)}</div>
                <div className="activity-info"><strong>{item.name}</strong><p>{item.detail}</p></div>
                <div className="activity-meta">
                  <span className={`status status-${item.status.toLowerCase()}`}>{item.status}</span>
                  <small>{item.time}</small>
                </div>
              </div>
            ))}
          </div>
        </article>
      </section>

      <footer className="footer">
        © 2026 Aura Skincare Studio <span>Made with care and a little AI magic ✨</span>
      </footer>
    </div>
  );
}


function Assistant() {
  const [language, setLanguage] = useState("hinglish");
  const [status, setStatus] = useState("Ready");
  const [transcript, setTranscript] = useState([]);
  const [error, setError] = useState("");
  const recognitionRef = useRef(null);

  const isConnected =
    status === "Listening" || status === "Speaking";

  const languageSettings = {
    english: "en-IN",
    hindi: "hi-IN",
    hinglish: "hi-IN",
  };

  const addMessage = (speaker, message) => {
    setTranscript((previous) => [
      ...previous,
      {
        id: Date.now() + Math.random(),
        speaker,
        text: message,
      },
    ]);
  };

  const getAriaReply = (message) => {
    const text = message.toLowerCase();

    if (
      text.includes("hello") ||
      text.includes("hi") ||
      text.includes("नमस्ते") ||
      text.includes("हेलो")
    ) {
      if (language === "hindi") {
        return "नमस्ते! मैं आरिया हूं। Aura Skincare में आपका स्वागत है। मैं आपकी क्या मदद कर सकती हूं?";
      }
      if (language === "english") {
        return "Hello! I am Aria, your Aura Skincare assistant. How can I help you today?";
      }
      return "Hello! Main Aria hoon. Aura Skincare mein aapka welcome hai. Bataiye, main aapki kya help kar sakti hoon?";
    }

    if (
      text.includes("product") ||
      text.includes("cream") ||
      text.includes("skincare") ||
      text.includes("क्रीम")
    ) {
      if (language === "hindi") {
        return "हमारे पास फेस वॉश, मॉइस्चराइज़र और सनस्क्रीन जैसे स्किनकेयर प्रोडक्ट्स हैं।";
      }
      if (language === "english") {
        return "We offer skincare essentials like face wash, moisturizer and sunscreen. Which product interests you?";
      }
      return "Humare paas face wash, moisturizer aur sunscreen jaise skincare products hain. Aapko kis product ke baare mein jaana hai?";
    }

    if (
      text.includes("order") ||
      text.includes("delivery") ||
      text.includes("ऑर्डर")
    ) {
      if (language === "hindi") {
        return "कृपया अपना डेमो ऑर्डर नंबर बताएं।";
      }
      if (language === "english") {
        return "Please tell me your demo order number so I can guide you.";
      }
      return "Please apna demo order number bataiye. Main aapko guide karungi.";
    }

    if (
      text.includes("cancel") ||
      text.includes("कैंसल") ||
      text.includes("रद्द")
    ) {
      if (language === "hindi") {
        return "यह एक डेमो है। आपका असली ऑर्डर कैंसल नहीं होगा।";
      }
      if (language === "english") {
        return "This is a demo. No real order will be cancelled.";
      }
      return "Ye sirf demo hai. Aapka real order cancel nahi hoga.";
    }

    if (
      text.includes("human") ||
      text.includes("manager") ||
      text.includes("agent")
    ) {
      if (language === "hindi") {
        return "मैं समझ गई। इस डेमो में वास्तविक एजेंट ट्रांसफर उपलब्ध नहीं है।";
      }
      if (language === "english") {
        return "I understand. Real human agent transfer is not available in this demo.";
      }
      return "Main samajh gayi. Is demo mein real human agent transfer available nahi hai.";
    }

    if (language === "hindi") {
      return "जी जरूर! कृपया थोड़ा और बताइए। मैं आपकी मदद करने की कोशिश करूंगी।";
    }

    if (language === "english") {
      return "Of course! Please tell me a little more about what you need.";
    }

    return "Ji bilkul! Aap thoda aur explain kijiye. Main aapki help karungi.";
  };

  const speak = (message) => {
    if (!("speechSynthesis" in window)) {
      setError("Speech output is not supported in this browser.");
      setStatus("Ready");
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(message);
    utterance.lang = languageSettings[language];
    utterance.rate = 0.95;
    utterance.pitch = 1.05;

    const voices = window.speechSynthesis.getVoices();
    const preferredVoice = voices.find((voice) =>
      voice.lang.toLowerCase().startsWith(
        language === "english" ? "en" : "hi"
      )
    );

    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    utterance.onstart = () => setStatus("Speaking");
    utterance.onend = () => setStatus("Ready");
    utterance.onerror = () => setStatus("Ready");

    setStatus("Speaking");
    window.speechSynthesis.speak(utterance);
  };

  const stopAssistant = () => {
    if (recognitionRef.current) {
      const recognition = recognitionRef.current;
      recognitionRef.current = null;
      recognition.onend = null;

      try {
        recognition.stop();
      } catch (err) {
        console.log("Recognition already stopped");
      }
    }

    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }

    setStatus("Ready");
  };

  const startListening = () => {
    setError("");

    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setError("Speech recognition is not supported. Please use Chrome or Edge.");
      return;
    }

    stopAssistant();

    const recognition = new SpeechRecognition();

    recognition.lang = languageSettings[language];
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setStatus("Listening");
    };

    recognition.onresult = (event) => {
      const userMessage = event.results[0][0].transcript;

      addMessage("You", userMessage);

      const reply = getAriaReply(userMessage);

      addMessage("Aria", reply);
      speak(reply);
    };

    recognition.onerror = (event) => {
      setStatus("Ready");

      if (event.error === "not-allowed") {
        setError("Please allow microphone permission in your browser.");
      } else if (event.error === "no-speech") {
        setError("No speech detected. Please try again.");
      } else {
        setError("Voice recognition error: " + event.error);
      }
    };

    recognition.onend = () => {
      recognitionRef.current = null;

      setStatus((current) =>
        current === "Listening" ? "Ready" : current
      );
    };

    recognitionRef.current = recognition;

    try {
      recognition.start();
    } catch (err) {
      recognitionRef.current = null;
      setStatus("Ready");
      setError("Could not start microphone. Please try again.");
    }
  };

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }

      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  return (
    <div className="page-content">
      <section className="welcome-row">
        <div>
          <div className="eyebrow">
            <span /> YOUR AI COMPANION
          </div>
          <h1>Meet <em>Aria.</em></h1>
          <p>Talk naturally. Aria is here to help your customers.</p>
        </div>

        <div className="online-pill">
          <span className="online-dot" /> System online
        </div>
      </section>

      <section className="assistant-layout">
        <article className="panel voice-panel">
          <div className="voice-heading">
            <span>ARIA VOICE INTERFACE</span>
            <span className="live-label">
              ● {status.toUpperCase()}
            </span>
          </div>

          <div className={`voice-orb ${isConnected ? "is-listening" : ""}`}>
            <div><Sparkles size={42} /></div>
          </div>

          <h2>
            {status === "Listening"
              ? "I'm listening..."
              : status === "Speaking"
              ? "Aria is speaking..."
              : "Hello, I'm Aria."}
          </h2>

          <p>
            {status === "Listening"
              ? "Speak naturally. I'm listening."
              : status === "Speaking"
              ? "Aria is responding to you."
              : "Your skincare studio's voice assistant."}
          </p>

          <div className="voice-wave">
            {Array.from({ length: 25 }, (_, i) => (
              <i
                key={i}
                style={{ animationDelay: `${i * 0.04}s` }}
              />
            ))}
          </div>

          <button
            className="call-button"
            onClick={startListening}
            disabled={isConnected}
          >
            <Mic size={19} />
            {status === "Listening" ? "Listening..." : "Start Speaking"}
          </button>

          <button
            className="call-button"
            onClick={stopAssistant}
          >
            <PhoneOff size={19} /> Stop
          </button>

          <div className="language-control">
            <label>Conversation language</label>

            <select
              value={language}
              onChange={(e) => {
                stopAssistant();
                setLanguage(e.target.value);
              }}
              disabled={isConnected}
            >
              <option value="english">English</option>
              <option value="hindi">Hindi</option>
              <option value="hinglish">Hinglish</option>
            </select>
          </div>

          {error && (
            <p className="voice-error" role="alert">{error}</p>
          )}

          <div className="demo-note">
            Free browser voice demo · No paid API required
          </div>
        </article>

        <article className="panel transcript-panel">
          <div className="panel-heading">
            <div>
              <h3>Live transcript</h3>
              <p>Your conversation with Aria</p>
            </div>

            <button
              className="text-button"
              onClick={() => setTranscript([])}
            >
              Clear
            </button>
          </div>

          <div className="transcript-messages" aria-live="polite">
            {transcript.length === 0 ? (
              <div className="transcript-empty">
                <div><Headset size={28} /></div>
                <strong>No conversation yet</strong>
                <p>Click Start Speaking to begin.</p>
              </div>
            ) : (
              transcript.map((item) => (
                <div className="transcript-message" key={item.id}>
                  <strong>{item.speaker}</strong>
                  <p>{item.text}</p>
                </div>
              ))
            )}
          </div>

          <div className="guardrail-box">
            <Sparkles size={18} />
            <div>
              <strong>AI safety guardrails</strong>
              <p>
                This is a browser voice demo. It does not access
                real customer orders, cancel orders or transfer calls
                to a real manager.
              </p>
            </div>
          </div>
        </article>
      </section>
    </div>
  );
}






function Placeholder({ page }) {
  const [search, setSearch] = useState("");
  const [selectedCall, setSelectedCall] = useState(null);

  // Customer states
  const [customers, setCustomers] = useState([]);
  const [loadingCustomers, setLoadingCustomers] = useState(false);
  const [customerError, setCustomerError] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [addingCustomer, setAddingCustomer] = useState(false);

  // Orders states
  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [orderError, setOrderError] = useState("");

  // Order verification states
const [verifyOrderId, setVerifyOrderId] = useState("");
const [verifyPhoneLast4, setVerifyPhoneLast4] = useState("");
const [verifiedOrder, setVerifiedOrder] = useState(null);
const [verifyError, setVerifyError] = useState("");
const [verifying, setVerifying] = useState(false);

// Order cancellation states
const [cancelOrderId, setCancelOrderId] = useState("");
const [cancelPhoneLast4, setCancelPhoneLast4] = useState("");
const [cancelConfirmation, setCancelConfirmation] = useState("");
const [cancelError, setCancelError] = useState("");
const [cancelSuccess, setCancelSuccess] = useState("");
const [cancelling, setCancelling] = useState(false);

  // Settings states
  const [notifications, setNotifications] = useState(true);
  const [autoGreeting, setAutoGreeting] = useState(true);
  const [managerApproval, setManagerApproval] = useState(true);
  const [assistantEnabled, setAssistantEnabled] = useState(true);

  // Fetch customers
  // Fetch customers
useEffect(() => {
  if (page !== "Customers") return;

  const fetchCustomers = async () => {
    setLoadingCustomers(true);
    setCustomerError("");

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/customers`
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || "Could not load customers");
      }

      setCustomers(result.customers || []);
    } catch (error) {
      setCustomerError(error.message);
    } finally {
      setLoadingCustomers(false);
    }
  };

  fetchCustomers();
}, [page]);
  // Fetch orders from Supabase
  // Fetch orders from Supabase
useEffect(() => {
  if (page !== "Orders") return;

  const fetchOrders = async () => {
    setLoadingOrders(true);
    setOrderError("");

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/orders`
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || "Could not load orders");
      }

      setOrders(result.orders || []);
    } catch (error) {
      setOrderError(error.message);
    } finally {
      setLoadingOrders(false);
    }
  };

  fetchOrders();
}, [page]);

// Verify customer order
// Verify customer order
const handleVerifyOrder = async (e) => {
  e.preventDefault();

  setVerifying(true);
  setVerifyError("");
  setVerifiedOrder(null);

  try {
    const response = await fetch(
      `${API_BASE_URL}/api/orders/verify`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          orderId: verifyOrderId.trim(),
          phoneLast4: verifyPhoneLast4.trim(),
        }),
      }
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(
        result.error || "Order verification failed."
      );
    }

    setVerifiedOrder(
      result.order || result.data?.order || result.data || null
    );
  } catch (error) {
    setVerifyError(error.message);
  } finally {
    setVerifying(false);
  }
};

// Cancel customer order
// Cancel customer order
const handleCancelOrder = async (e) => {
  e.preventDefault();

  setCancelling(true);
  setCancelError("");
  setCancelSuccess("");

  const normalizedId = cancelOrderId.trim().toUpperCase();

  try {
    const response = await fetch(
      `${API_BASE_URL}/api/orders/cancel`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          orderId: normalizedId,
          phoneLast4: cancelPhoneLast4,
          confirmed: true,
          confirmationText: cancelConfirmation.trim(),
        }),
      }
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(
        result.error || "Order cancellation failed."
      );
    }

    setCancelSuccess(result.message);

    setOrders((previousOrders) =>
      previousOrders.map((order) =>
        order.order_id === normalizedId
          ? { ...order, status: "Cancelled" }
          : order
      )
    );

    setCancelOrderId("");
    setCancelPhoneLast4("");
    setCancelConfirmation("");
  } catch (error) {
    setCancelError(error.message);
  } finally {
    setCancelling(false);
  }
};

  // Add customer
  // Add customer
const addCustomer = async (e) => {
  e.preventDefault();

  if (!customerName.trim()) return;

  setAddingCustomer(true);
  setCustomerError("");

  try {
    const response = await fetch(
      `${API_BASE_URL}/api/customers`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: customerName.trim(),
          email: customerEmail.trim(),
          phone: customerPhone.trim(),
        }),
      }
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.error || "Could not add customer");
    }

    setCustomers((previous) => [
      result.customer,
      ...previous,
    ]);

    setCustomerName("");
    setCustomerEmail("");
    setCustomerPhone("");
  } catch (error) {
    setCustomerError(error.message);
  } finally {
    setAddingCustomer(false);
  }
};
  // Demo calls
  const calls = [
    {
      id: "CALL001",
      name: "Priya Sharma",
      type: "Order verification",
      language: "Hindi",
      time: "10:30 AM",
      status: "Completed",
    },
    {
      id: "CALL002",
      name: "Ananya Patel",
      type: "Product enquiry",
      language: "English",
      time: "11:15 AM",
      status: "Completed",
    },
    {
      id: "CALL003",
      name: "Riya Mehta",
      type: "Human support request",
      language: "Hinglish",
      time: "11:45 AM",
      status: "Transferred",
    },
    {
      id: "CALL004",
      name: "Sneha Kapoor",
      type: "Cancellation enquiry",
      language: "Hindi",
      time: "12:10 PM",
      status: "Pending",
    },
  ];

  // Search helper
   
// Search helper
const filtered = (items) => {
  const query = search.trim().toLowerCase();

  return items.filter((item) => {
    const searchableText = [
      item.order_id,
      item.id,
      item.customer_name,
      item.name,
      item.product,
      item.status,
      item.email,
      item.phone,
    ];

    return searchableText.some((value) =>
      String(value ?? "").toLowerCase().includes(query)
    );
  });
};


  // Styles
  const cardStyle = {
    background: "#fff",
    border: "1px solid #eee7f5",
    borderRadius: 16,
    padding: 20,
    minWidth: 0,
  };

  const headingStyle = {
    fontSize: 24,
    fontWeight: 700,
    color: "#282039",
    marginBottom: 8,
  };

  const thStyle = {
    textAlign: "left",
    padding: "15px 12px",
    color: "#81778e",
    fontSize: 12,
    fontWeight: 600,
    whiteSpace: "nowrap",
  };

  const tdStyle = {
    padding: "16px 12px",
    borderTop: "1px solid #f0ebf5",
    color: "#51475f",
    fontSize: 13,
    whiteSpace: "nowrap",
  };

  const searchStyle = {
    padding: 12,
    border: "1px solid #e8e0ef",
    borderRadius: 10,
    width: "100%",
    maxWidth: 320,
    marginBottom: 20,
    outline: "none",
  };

  const badge = (status) => ({
    display: "inline-block",
    padding: "6px 10px",
    borderRadius: 20,
    fontSize: 11,
    fontWeight: 600,
    background: [
      "Active",
      "Verified",
      "Completed",
      "Delivered",
    ].includes(status)
      ? "#e7f8ef"
      : status === "Transferred"
      ? "#eee8ff"
      : ["Cancelled", "Inactive"].includes(status)
      ? "#ffeded"
      : "#fff4df",
    color: [
      "Active",
      "Verified",
      "Completed",
      "Delivered",
    ].includes(status)
      ? "#218653"
      : status === "Transferred"
      ? "#8053c5"
      : ["Cancelled", "Inactive"].includes(status)
      ? "#d65b5b"
      : "#b47a20",
  });

  const renderTable = (headers, rows) => (
    <div style={{ overflowX: "auto", width: "100%" }}>
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
        }}
      >
        <thead>
          <tr>
            {headers.map((header) => (
              <th key={header} style={thStyle}>
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{rows}</tbody>
      </table>
    </div>
  );

  const metricCards = (items) => (
    <div
      className="metrics-grid"
      style={{ marginBottom: 25 }}
    >
      {items.map(([label, value]) => (
        <div className="metric-card" key={label}>
          <div className="metric-top">{label}</div>
          <div className="metric-value">{value}</div>
          <div className="metric-foot">
            Workspace overview
          </div>
        </div>
      ))}
    </div>
  );

  const pageInfo = {
    Customers: {
      title: "Customer Management",
      description:
        "Manage your skincare customers and relationships.",
      icon: Users,
    },
    Orders: {
      title: "Order Management",
      description:
        "Track, verify and monitor customer orders.",
      icon: ShoppingBag,
    },
    "Call History": {
      title: "Call History",
      description:
        "Review customer conversations handled by Aria.",
      icon: Phone,
    },
    Settings: {
      title: "Studio Settings",
      description:
        "Manage your assistant preferences.",
      icon: Settings,
    },
  };

  const info = pageInfo[page] || pageInfo.Customers;
  const PageIcon = info.icon;

  const toggleItems = [
    {
      title: "Enable Aria Assistant",
      desc: "Turn the browser demo assistant on or off.",
      value: assistantEnabled,
      change: setAssistantEnabled,
    },
    {
      title: "Notifications",
      desc: "Enable manager dashboard notifications.",
      value: notifications,
      change: setNotifications,
    },
    {
      title: "Automatic Greeting",
      desc: "Enable automatic greeting preference.",
      value: autoGreeting,
      change: setAutoGreeting,
    },
    {
      title: "Manager Approval",
      desc: "Require manager approval in the demo workflow.",
      value: managerApproval,
      change: setManagerApproval,
    },
  ];

  return (
    <div className="page-content">
      <section className="welcome-row">
        <div>
          <div className="eyebrow">
            AURA SKINCARE / WORKSPACE
          </div>
          <h1>{info.title}</h1>
          <p>{info.description}</p>
        </div>

        <div
          style={{
            width: 55,
            height: 55,
            borderRadius: 17,
            background: "#f0e7ff",
            color: "#9861d7",
            display: "grid",
            placeItems: "center",
          }}
        >
          <PageIcon size={27} />
        </div>
      </section>

      {/* CUSTOMERS PAGE */}
      {page === "Customers" && (
        <>
          {metricCards([
            ["Total Customers", customers.length],
            ["New Customers", customers.length],
            ["Database", "Connected"],
          ])}

          <section style={cardStyle}>
            <h2 style={headingStyle}>Add New Customer</h2>

            <form
              onSubmit={addCustomer}
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(180px, 1fr))",
                gap: 12,
                marginTop: 18,
                marginBottom: 25,
              }}
            >
              <input
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Customer name"
                required
                style={searchStyle}
              />

              <input
                type="email"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                placeholder="Email address"
                style={searchStyle}
              />

              <input
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="Phone number"
                style={searchStyle}
              />

              <button
                type="submit"
                disabled={addingCustomer}
                style={{
                  background: "#9861d7",
                  color: "#fff",
                  border: "none",
                  borderRadius: 10,
                  padding: 12,
                  cursor: "pointer",
                  height: 45,
                  opacity: addingCustomer ? 0.6 : 1,
                }}
              >
                {addingCustomer ? "Adding..." : "+ Add Customer"}
              </button>
            </form>

            {customerError && (
              <p style={{ color: "#d65b5b", marginBottom: 15 }}>
                {customerError}
              </p>
            )}

            <h2 style={headingStyle}>All Customers</h2>

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search customers..."
              style={{ ...searchStyle, marginTop: 20 }}
            />

            {loadingCustomers ? (
              <p>Loading customers...</p>
            ) : (
              renderTable(
                [
                  "Customer ID",
                  "Customer",
                  "Email",
                  "Phone",
                  "Orders",
                  "Status",
                ],
                filtered(customers).map((c) => (
                  <tr key={c.id}>
                    <td style={tdStyle}>CUS{c.id}</td>
                    <td style={{ ...tdStyle, fontWeight: 600 }}>
                      {c.name}
                    </td>
                    <td style={tdStyle}>{c.email || "-"}</td>
                    <td style={tdStyle}>{c.phone || "-"}</td>
                    <td style={tdStyle}>-</td>
                    <td style={tdStyle}>
                      <span style={badge("Active")}>Active</span>
                    </td>
                  </tr>
                ))
              )
            )}

            {!loadingCustomers &&
              customers.length === 0 &&
              !customerError && (
                <p style={{ marginTop: 15, color: "#8a8195" }}>
                  No customers found. Add your first customer above.
                </p>
              )}
          </section>
        </>
      )}

      {/* ORDERS PAGE */}
      {page === "Orders" && (
        <>
          {metricCards([
            ["Total Orders", orders.length],
            [
              "Processing Orders",
              orders.filter((o) => o.status === "Processing").length,
            ],
            [
              "Delivered Orders",
              orders.filter((o) => o.status === "Delivered").length,
            ],
          ])}

          <section style={cardStyle}>
            <h2 style={headingStyle}>Order Management</h2>


{/* ORDER VERIFICATION */}
<div
  style={{
    background: "#faf7ff",
    border: "1px solid #eadcf8",
    borderRadius: 14,
    padding: 20,
    marginTop: 20,
    marginBottom: 25,
  }}
>
  <h2 style={headingStyle}>Verify Customer Order</h2>

  <p style={{ color: "#8a8195", fontSize: 13 }}>
    Verify an order securely using the Order ID and
    customer's registered phone number.
  </p>

  <form
    onSubmit={handleVerifyOrder}
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
      gap: 12,
      marginTop: 18,
    }}
  >
    <input
      value={verifyOrderId}
      onChange={(e) => setVerifyOrderId(e.target.value)}
      placeholder="Order ID (e.g. ORD-101)"
      required
      style={searchStyle}
    />

    <input
      value={verifyPhoneLast4}
      onChange={(e) =>
        setVerifyPhoneLast4(
          e.target.value.replace(/\D/g, "").slice(0, 4)
        )
      }
      placeholder="Last 4 phone digits"
      inputMode="numeric"
      maxLength={4}
      pattern="[0-9]{4}"
      required
      style={searchStyle}
    />

    <button
      type="submit"
      disabled={verifying}
      style={{
        background: "#9861d7",
        color: "#fff",
        border: "none",
        borderRadius: 10,
        padding: 12,
        cursor: "pointer",
        height: 45,
      }}
    >
      {verifying ? "Verifying..." : "Verify Order"}
    </button>
  </form>

  {verifyError && (
    <p style={{ color: "#d65b5b", marginTop: 15 }}>
      {verifyError}
    </p>
  )}

  {verifiedOrder && (
    <div
      style={{
        background: "#e7f8ef",
        padding: 16,
        borderRadius: 10,
        marginTop: 18,
        color: "#218653",
      }}
    >
      <strong>Order Verified Successfully!</strong>
      <p style={{ marginTop: 8 }}>
        Order ID: {verifiedOrder.order_id || verifiedOrder.id || verifyOrderId}
      </p>
      <p>Customer: {verifiedOrder.customer_name || "-"}</p>
      <p>Product: {verifiedOrder.product || "-"}</p>
      <p>Status: {verifiedOrder.status || "-"}</p>
    </div>
  )}
</div>


            <p style={{ color: "#8a8195", fontSize: 13 }}>
              Live orders loaded from the Supabase database.
            </p>

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search order ID or customer..."
              style={{ ...searchStyle, marginTop: 20 }}
            />

            {orderError && (
              <p style={{ color: "#d65b5b", marginBottom: 15 }}>
                {orderError}
              </p>
            )}

            {loadingOrders ? (
              <p>Loading orders from database...</p>
            ) : orderError ? (
              <p>Orders could not be loaded. Check backend connection.</p>
            ) : orders.length === 0 ? (
              <p>No orders found in database.</p>
            ) : (
              renderTable(
                [
                  "Order ID",
                  "Customer",
                  "Product",
                  "Amount",
                  "Status",
                ],
                filtered(orders).map((o) => (
                  <tr key={o.id}>
                    <td style={tdStyle}>
                      {o.order_id || o.id}
                    </td>
                    <td style={{ ...tdStyle, fontWeight: 600 }}>
                      {o.customer_name || "-"}
                    </td>
                    <td style={tdStyle}>{o.product || "-"}</td>
                    <td style={tdStyle}>
                      ₹{Number(o.amount || 0).toLocaleString("en-IN")}
                    </td>
                    <td style={tdStyle}>
                      <span style={badge(o.status)}>
                        {o.status || "Unknown"}
                      </span>
                    </td>
                  </tr>
                ))
              )
            )}

            <p
              style={{
                color: "#958a9f",
                fontSize: 12,
                marginTop: 18,
              }}
            >
              Order information is read directly from the database.
                       </p>
          </section>

          {/* CANCEL ORDER */}
          <div
            style={{
              background: "#fff8f7",
              border: "1px solid #f3d8d5",
              borderRadius: 14,
              padding: 20,
              marginBottom: 25,
            }}
          >
            <h2 style={headingStyle}>Cancel Customer Order</h2>

            <p style={{ color: "#8a8195", fontSize: 13 }}>
              Only Processing orders can be cancelled.
              Customer verification and confirmation are required.
            </p>

            <form
              onSubmit={handleCancelOrder}
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                gap: 12,
                marginTop: 18,
              }}
            >
              <input
                value={cancelOrderId}
                onChange={(e) => setCancelOrderId(e.target.value)}
                placeholder="Order ID"
                required
                style={searchStyle}
              />

              <input
                value={cancelPhoneLast4}
                onChange={(e) =>
                  setCancelPhoneLast4(
                    e.target.value.replace(/\D/g, "").slice(0, 4)
                  )
                }
                placeholder="Last 4 phone digits"
                inputMode="numeric"
                maxLength={4}
                pattern="[0-9]{4}"
                required
                style={searchStyle}
              />

              <input
                value={cancelConfirmation}
                onChange={(e) => setCancelConfirmation(e.target.value)}
                placeholder="Type CANCEL ORD-103"
                required
                style={searchStyle}
              />

              <button
                type="submit"
                disabled={cancelling}
                style={{
                  background: "#d65b5b",
                  color: "#fff",
                  border: "none",
                  borderRadius: 10,
                  padding: 12,
                  cursor: "pointer",
                  height: 45,
                }}
              >
                {cancelling ? "Cancelling..." : "Confirm Cancellation"}
              </button>
            </form>

            {cancelError && (
              <p style={{ color: "#d65b5b", marginTop: 15 }}>
                {cancelError}
              </p>
            )}

            {cancelSuccess && (
              <p style={{ color: "#218653", marginTop: 15 }}>
                <strong>{cancelSuccess}</strong>
              </p>
            )}
          </div>
        </>
      )}

      {/* CALL HISTORY PAGE */}
      {page === "Call History" && (
        <>
          {metricCards([
            ["Total Calls", calls.length],
            [
              "Completed Calls",
              calls.filter((c) => c.status === "Completed").length,
            ],
            [
              "Transferred Calls",
              calls.filter((c) => c.status === "Transferred").length,
            ],
          ])}

          <section style={cardStyle}>
            <h2 style={headingStyle}>Customer Conversations</h2>

            <p style={{ color: "#8a8195", fontSize: 13 }}>
              Review sample calls handled by Aria.
            </p>

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search customer or call..."
              style={{ ...searchStyle, marginTop: 20 }}
            />

            {renderTable(
              [
                "Call ID",
                "Customer",
                "Call Type",
                "Language",
                "Time",
                "Status",
                "Action",
              ],
              filtered(calls).map((c) => (
                <tr key={c.id}>
                  <td style={tdStyle}>{c.id}</td>
                  <td style={tdStyle}>{c.name}</td>
                  <td style={tdStyle}>{c.type}</td>
                  <td style={tdStyle}>{c.language}</td>
                  <td style={tdStyle}>{c.time}</td>
                  <td style={tdStyle}>
                    <span style={badge(c.status)}>
                      {c.status}
                    </span>
                  </td>
                  <td style={tdStyle}>
                    <button
                      onClick={() => setSelectedCall(c)}
                      style={{
                        background: "#f0e7ff",
                        color: "#8053c5",
                        border: "none",
                        padding: "8px 12px",
                        borderRadius: 8,
                        cursor: "pointer",
                      }}
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))
            )}
          </section>

          {selectedCall && (
            <section
              style={{
                ...cardStyle,
                marginTop: 22,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <h2 style={headingStyle}>Conversation Details</h2>
                <button onClick={() => setSelectedCall(null)}>
                  Close
                </button>
              </div>

              <p><strong>Customer:</strong> {selectedCall.name}</p>
              <p><strong>Call ID:</strong> {selectedCall.id}</p>
              <p><strong>Language:</strong> {selectedCall.language}</p>
              <p><strong>Purpose:</strong> {selectedCall.type}</p>
              <p><strong>Status:</strong> {selectedCall.status}</p>

              <div
                style={{
                  marginTop: 20,
                  padding: 18,
                  background: "#f8f4fc",
                  borderRadius: 12,
                }}
              >
                <strong>Sample Conversation Transcript</strong>
                <p style={{ marginTop: 12, color: "#8053c5" }}>
                  Customer: Hello, I need help with my skincare enquiry.
                </p>
                <p style={{ marginTop: 10 }}>
                  Aria: Welcome to Aura Skincare. How can I help you?
                </p>
                <p style={{ marginTop: 10, color: "#8053c5" }}>
                  Customer: I want to know more about my request.
                </p>
                <p style={{ marginTop: 10 }}>
                  Aria: Certainly! I am happy to assist you.
                </p>
              </div>

              <p style={{ color: "#968a9e", fontSize: 12, marginTop: 14 }}>
                Sample transcript, not an actual recorded call.
              </p>
            </section>
          )}
        </>
      )}

      {/* SETTINGS PAGE */}
      {page === "Settings" && (
        <>
          <section style={cardStyle}>
            <h2 style={headingStyle}>Aria AI Configuration</h2>

            <p
              style={{
                color: "#8a8195",
                fontSize: 13,
                marginBottom: 20,
              }}
            >
              Manage your assistant preferences.
            </p>

            {toggleItems.map((item) => (
              <div
                key={item.title}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 15,
                  padding: "18px 0",
                  borderBottom: "1px solid #f0ebf5",
                }}
              >
                <div>
                  <strong>{item.title}</strong>
                  <p
                    style={{
                      color: "#8a8195",
                      fontSize: 12,
                      marginTop: 5,
                    }}
                  >
                    {item.desc}
                  </p>
                </div>

                <button
                  onClick={() => item.change(!item.value)}
                  aria-pressed={item.value}
                  style={{
                    width: 52,
                    height: 29,
                    border: "none",
                    borderRadius: 30,
                    padding: 3,
                    cursor: "pointer",
                    background: item.value ? "#9b68d5" : "#d9d4df",
                    flexShrink: 0,
                  }}
                >
                  <span
                    style={{
                      display: "block",
                      width: 23,
                      height: 23,
                      borderRadius: "50%",
                      background: "#fff",
                      transform: item.value
                        ? "translateX(23px)"
                        : "translateX(0)",
                      transition: "transform 0.2s",
                    }}
                  />
                </button>
              </div>
            ))}
          </section>

          <section style={{ ...cardStyle, marginTop: 20 }}>
            <h2 style={headingStyle}>Language & Safety</h2>
            <p><strong>Assistant:</strong> Aria AI</p>
            <p style={{ marginTop: 12 }}>
              <strong>Languages:</strong> English, Hindi, Hinglish
            </p>
            <p style={{ marginTop: 12 }}>
              <strong>Voice:</strong> Browser speech demo
            </p>
            <p style={{ marginTop: 12 }}>
              <strong>Order processing:</strong> Database order listing connected
            </p>
            <p style={{ marginTop: 12 }}>
              <strong>Human transfer:</strong> Not connected to a real agent
            </p>
          </section>
        </>
      )}
    </div>
  );
}


export default App;