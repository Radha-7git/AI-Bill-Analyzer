import { useEffect, useMemo, useState } from "react";

const tokenKey = "smartBillAnalyzerToken";
const starterItems = [
  { productName: "Milk", quantity: 1, unitPrice: 68 },
  { productName: "Rice", quantity: 2, unitPrice: 82 },
];

function money(value) {
  const number = Number(value || 0);
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(number);
}

function emptyItem() {
  return { productName: "", quantity: "", unitPrice: "" };
}

async function parseResponse(response) {
  const contentType = response.headers.get("content-type") || "";
  const payload = contentType.includes("application/json")
    ? await response.json()
    : await response.text();

  if (!response.ok) {
    const message = typeof payload === "string" ? payload : payload.message || "Request failed";
    throw new Error(message);
  }

  return payload;
}

function PreviewVideo() {
  return (
    <section className="preview-video" id="preview" aria-label="Product preview">
      <div className="video-frame">
        <div className="video-header">
          <span className="record-dot" />
          <span>Receipt review</span>
          <span className="video-time">00:32</span>
        </div>
        <div className="scene">
          <div className="person" aria-hidden="true">
            <div className="head" />
            <div className="body" />
            <div className="arm left-arm" />
            <div className="arm right-arm" />
          </div>
          <div className="bill-paper" aria-hidden="true">
            <span />
            <span />
            <span />
            <strong>₹ 2,840</strong>
          </div>
          <div className="question-bubble">Does this total look right?</div>
          <div className="scan-panel">
            <span className="scan-line" />
            <p>Checking line items</p>
            <strong>Comparison ready</strong>
          </div>
        </div>
        <div className="video-caption">Review the bill, confirm the items, then compare the prices.</div>
      </div>
    </section>
  );
}

function AuthPanel({ title, mode, buttonClass, buttonText, onSubmit, initialEmail = "" }) {
  const [email, setEmail] = useState(initialEmail);
  const [password, setPassword] = useState("");

  function submit(event) {
    event.preventDefault();
    onSubmit(mode, { email, password }).then(() => {
      setPassword("");
    });
  }

  return (
    <form className="auth-panel" onSubmit={submit}>
      <h3>{title}</h3>
      <label>
        Email
        <input
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          type="email"
          autoComplete="email"
          required
          placeholder="you@example.com"
        />
      </label>
      <label>
        Password
        <input
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          type="password"
          autoComplete={mode === "login" ? "current-password" : "new-password"}
          required
          minLength={mode === "register" ? 6 : undefined}
          placeholder={mode === "login" ? "Enter password" : "Create password"}
        />
      </label>
      <button className={`${buttonClass} full-width`} type="submit">
        {buttonText}
      </button>
    </form>
  );
}

function EntryPage({ authMode, setAuthMode, loginEmail, onAuth, status }) {
  function openAuth(mode) {
    setAuthMode(mode);
    window.setTimeout(() => {
      document.getElementById("auth")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 0);
  }

  const features = [
    "Upload a receipt image or PDF and convert it into a structured bill record.",
    "Enter items manually when a receipt is unclear or when you want to verify a purchase by hand.",
    "Compare each product against online prices and review the best available matches.",
    "Use a secure account session so bill actions stay tied to the signed-in user.",
  ];
  const tips = [
    "Photograph the full receipt in even lighting so item names and prices are readable.",
    "Use specific product names before comparing, especially for groceries and packaged goods.",
    "Create or upload the bill first, then use the generated bill ID to run a comparison.",
  ];

  return (
    <main className="app-shell">
      <section className="hero-section entry-hero" id="home">
        <nav className="topbar" aria-label="Primary navigation">
          <a className="brand" href="#home" aria-label="Smart Bill Analyzer home">
            <span className="brand-mark">S</span>
            <span>Smart Bill Analyzer</span>
          </a>
          <div className="nav-actions">
            <a href="#features">Features</a>
            <a href="#tips">Tips</a>
            <button className="ghost-button" type="button" onClick={() => openAuth("login")}>
              Login
            </button>
          </div>
        </nav>

        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Receipt analysis</p>
            <h1>Review bills clearly and compare prices with confidence.</h1>
            <p className="hero-text">
              Smart Bill Analyzer turns receipts into organized records, helps verify totals, and compares products online so everyday purchases are easier to evaluate.
            </p>
            <div className="hero-actions">
              <button className="primary-button" type="button" onClick={() => openAuth("login")}>
                Login
              </button>
              <button className="secondary-button" type="button" onClick={() => openAuth("register")}>
                Register
              </button>
            </div>
          </div>
          <PreviewVideo />
        </div>
      </section>

      <section className="info-section" id="features">
        <div className="section-heading">
          <p className="eyebrow">What it does</p>
          <h2>A practical workspace for receipt review</h2>
        </div>
        <div className="info-grid">
          {features.map((feature, index) => (
            <article className="info-card" key={feature}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{feature}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="info-section tips-section" id="tips">
        <div className="section-heading">
          <p className="eyebrow">Better results</p>
          <h2>Simple ways to improve accuracy</h2>
        </div>
        <div className="tips-list">
          {tips.map((tip) => (
            <div className="tip-row" key={tip}>
              <strong>Tip</strong>
              <span>{tip}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="auth-section" id="auth">
        <div className="section-heading">
          <p className="eyebrow">Account access</p>
          <h2>{authMode === "register" ? "Create your account" : "Login to continue"}</h2>
        </div>
        <div className="auth-switch">
          <button className={authMode === "login" ? "primary-button" : "ghost-button"} type="button" onClick={() => setAuthMode("login")}>
            Login
          </button>
          <button className={authMode === "register" ? "primary-button" : "ghost-button"} type="button" onClick={() => setAuthMode("register")}>
            Register
          </button>
        </div>
        <div className="single-auth-layout">
          <AuthPanel
            key={`${authMode}-${loginEmail}`}
            title={authMode === "register" ? "Register" : "Login"}
            mode={authMode}
            buttonClass={authMode === "register" ? "secondary-button" : "primary-button"}
            buttonText={authMode === "register" ? "Create account" : "Login"}
            onSubmit={onAuth}
            initialEmail={loginEmail}
          />
        </div>
        <div className="status-line entry-status">{status}</div>
      </section>
    </main>
  );
}

function DashboardPage({
  onLogout,
  isAuthed,
  status,
  latestBill,
  comparison,
  billId,
  setBillId,
  handleManualBill,
  handleUpload,
  handleCompare,
}) {
  return (
    <main className="app-shell">
      <section className="dashboard-hero" id="workspace">
        <nav className="topbar" aria-label="Workspace navigation">
          <a className="brand" href="#workspace" aria-label="Smart Bill Analyzer workspace">
            <span className="brand-mark">S</span>
            <span>Smart Bill Analyzer</span>
          </a>
          <div className="nav-actions">
            <a href="#analyzer">Analyzer</a>
            <a href="#compare">Compare</a>
            <button className="ghost-button" type="button" onClick={onLogout}>
              Logout
            </button>
          </div>
        </nav>
        <div className="dashboard-intro">
          <p className="eyebrow">Workspace</p>
          <h1>Manage receipts, review totals, and compare product prices.</h1>
          <p className="hero-text">Use the manual form or receipt upload, then run a comparison from the saved bill ID.</p>
        </div>
      </section>

      <section className="workspace-section" id="analyzer">
        <div className="section-heading">
          <p className="eyebrow">Bill workspace</p>
          <h2>Create a bill record</h2>
        </div>
        <div className="feature-grid">
          <ManualBillForm onSubmit={handleManualBill} isAuthed={isAuthed} />
          <UploadBillForm onSubmit={handleUpload} isAuthed={isAuthed} />
        </div>
      </section>

      <section className="results-section" id="compare">
        <div className="section-heading">
          <p className="eyebrow">Online comparison</p>
          <h2>Review price matches</h2>
        </div>

        <div className="compare-controls">
          <label>
            Bill ID
            <input value={billId} onChange={(event) => setBillId(event.target.value)} placeholder="Saved bill id appears here" />
          </label>
          <button className="primary-button" type="button" onClick={handleCompare}>
            Compare prices
          </button>
        </div>

        <div className="status-line">{status}</div>

        <div className="result-grid">
          <section className="result-panel">
            <h3>Bill result</h3>
            <BillResult bill={latestBill} />
          </section>
          <section className="result-panel">
            <h3>Comparison report</h3>
            <CompareResult report={comparison} />
          </section>
        </div>
      </section>
    </main>
  );
}

function ManualBillForm({ onSubmit, isAuthed }) {
  const [storeName, setStoreName] = useState("");
  const [items, setItems] = useState(starterItems);

  function updateItem(index, field, value) {
    setItems((current) =>
      current.map((item, itemIndex) => (itemIndex === index ? { ...item, [field]: value } : item))
    );
  }

  function removeItem(index) {
    setItems((current) => (current.length === 1 ? current : current.filter((_, itemIndex) => itemIndex !== index)));
  }

  function submit(event) {
    event.preventDefault();
    onSubmit({
      storeName,
      items: items.map((item) => ({
        productName: item.productName.trim(),
        quantity: Number(item.quantity),
        unitPrice: Number(item.unitPrice),
      })),
    });
  }

  return (
    <form className="tool-panel" onSubmit={submit}>
      <div className="panel-title">
        <h3>Manual bill</h3>
        <p>Enter receipt items when you want to review the purchase yourself.</p>
      </div>
      <label>
        Store name
        <input value={storeName} onChange={(event) => setStoreName(event.target.value)} required placeholder="Reliance Fresh" />
      </label>
      <div className="items-header">
        <strong>Items</strong>
        <button className="ghost-button" type="button" onClick={() => setItems((current) => [...current, emptyItem()])}>
          Add item
        </button>
      </div>
      <div className="items-list">
        {items.map((item, index) => (
          <div className="item-row" key={index}>
            <input
              value={item.productName}
              onChange={(event) => updateItem(index, "productName", event.target.value)}
              required
              placeholder="Product name"
            />
            <input
              value={item.quantity}
              onChange={(event) => updateItem(index, "quantity", event.target.value)}
              required
              type="number"
              min="0"
              step="0.01"
              placeholder="Qty"
            />
            <input
              value={item.unitPrice}
              onChange={(event) => updateItem(index, "unitPrice", event.target.value)}
              required
              type="number"
              min="0"
              step="0.01"
              placeholder="Unit price"
            />
            <button className="remove-button" type="button" onClick={() => removeItem(index)}>
              Remove
            </button>
          </div>
        ))}
      </div>
      <button className="primary-button full-width" type="submit" disabled={!isAuthed}>
        Save manual bill
      </button>
    </form>
  );
}

function UploadBillForm({ onSubmit, isAuthed }) {
  const [file, setFile] = useState(null);

  function submit(event) {
    event.preventDefault();
    if (file) {
      onSubmit(file);
    }
  }

  return (
    <form className="tool-panel" onSubmit={submit}>
      <div className="panel-title">
        <h3>Upload bill</h3>
        <p>Upload a receipt file and let the backend create the bill record.</p>
      </div>
      <label className="drop-zone">
        <input type="file" required accept="image/*,.pdf" onChange={(event) => setFile(event.target.files?.[0] || null)} />
        <span>{file ? file.name : "Drop or choose a bill file"}</span>
        <small>Use a clear image or PDF for the best extraction result</small>
      </label>
      <button className="secondary-button full-width" type="submit" disabled={!isAuthed}>
        Upload and analyze
      </button>
    </form>
  );
}

function BillResult({ bill }) {
  if (!bill) {
    return <div className="empty-state">No bill analyzed yet.</div>;
  }

  const items = Array.isArray(bill.items) ? bill.items : [];
  return (
    <div className="bill-summary">
      <div className="metric-row"><span>Bill ID</span><strong>{bill.id || "Not returned"}</strong></div>
      <div className="metric-row"><span>Store</span><strong>{bill.storeName || "Unknown"}</strong></div>
      <div className="metric-row"><span>Total</span><strong>{money(bill.totalAmount)}</strong></div>
      <div className="metric-row"><span>Source</span><strong>{bill.source || "Manual"}</strong></div>
      {items.map((item, index) => (
        <div className="metric-row" key={`${item.productName || "item"}-${index}`}>
          <span>{item.productName || "Item"}</span>
          <strong>{money(item.totalPrice || item.unitPrice || 0)}</strong>
        </div>
      ))}
    </div>
  );
}

function CompareResult({ report }) {
  const [page, setPage] = useState(1);
  const pageSize = 1;
  const visibleOfferCount = 4;

  useEffect(() => {
    setPage(1);
  }, [report]);

  if (!report) {
    return <div className="empty-state">No comparison run yet.</div>;
  }

  const products = Array.isArray(report.products) ? report.products : [];
  const totalPages = Math.max(1, Math.ceil(products.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const visibleProducts = products.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  return (
    <div className="compare-summary">
      <div className="metric-row"><span>Store</span><strong>{report.storeName || "Unknown"}</strong></div>
      <div className="metric-row"><span>Bill total</span><strong>{money(report.totalBillAmount)}</strong></div>
      <div className="metric-row"><span>Online savings</span><strong>{money(report.totalOnlineSavings)}</strong></div>
      {products.length > 0 && (
        <div className="pager-header">
          <span>{products.length} products found</span>
          <strong>Page {currentPage} of {totalPages}</strong>
        </div>
      )}
      {visibleProducts.map((product, index) => {
        const offers = Array.isArray(product.onlinePrices) ? product.onlinePrices : [];
        const visibleOffers = offers.slice(0, visibleOfferCount);

        return (
        <article className="product-row" key={`${product.productName || "product"}-${index}`}>
          <div className="metric-row">
            <span>{product.productName || "Product"}</span>
            <strong>{money(product.savings)} saved</strong>
          </div>
          <div className="metric-row">
            <span>Bill price: {money(product.billPrice)}</span>
            <strong>{product.cheapestStore || "Best store"}: {money(product.cheapestOnlinePrice)}</strong>
          </div>
          <div className="price-list">
            {visibleOffers.map((price, priceIndex) => (
              <div className="price-row" key={`${price.storeName || "store"}-${priceIndex}`}>
                <span>{price.storeName || "Online store"} - {money(price.price)}</span>
                {price.link ? (
                  <a href={price.link} target="_blank" rel="noreferrer">Open</a>
                ) : (
                  <span>No link</span>
                )}
              </div>
            ))}
            {offers.length > visibleOfferCount && (
              <div className="offer-note">
                Showing {visibleOfferCount} of {offers.length} matches for this product.
              </div>
            )}
          </div>
        </article>
        );
      })}
      {products.length > pageSize && (
        <div className="pagination-controls">
          <button
            className="ghost-button"
            type="button"
            onClick={() => setPage((value) => Math.max(1, value - 1))}
            disabled={currentPage === 1}
          >
            Previous
          </button>
          <span>{currentPage} / {totalPages}</span>
          <button
            className="ghost-button"
            type="button"
            onClick={() => setPage((value) => Math.min(totalPages, value + 1))}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [token, setTokenState] = useState(() => localStorage.getItem(tokenKey) || "");
  const [status, setStatus] = useState(token ? "Logged in. Create or upload a bill to begin." : "Login to begin.");
  const [authMode, setAuthMode] = useState("login");
  const [loginEmail, setLoginEmail] = useState("");
  const [latestBill, setLatestBill] = useState(null);
  const [comparison, setComparison] = useState(null);
  const [billId, setBillId] = useState("");

  const isAuthed = Boolean(token);
  const authHeaders = useMemo(() => (token ? { Authorization: `Bearer ${token}` } : {}), [token]);

  function saveToken(nextToken) {
    setTokenState(nextToken);
    if (nextToken) {
      localStorage.setItem(tokenKey, nextToken);
      setStatus("Logged in. Create or upload a bill to begin.");
    } else {
      localStorage.removeItem(tokenKey);
      setStatus("Login to begin.");
    }
  }

  async function apiRequest(path, options = {}) {
    const headers = new Headers(options.headers || {});
    Object.entries(authHeaders).forEach(([key, value]) => headers.set(key, value));
    if (options.body && !(options.body instanceof FormData)) {
      headers.set("Content-Type", "application/json");
    }

    const response = await fetch(path, { ...options, headers });
    return parseResponse(response);
  }

  async function handleAuth(mode, body) {
    try {
      setStatus(mode === "login" ? "Logging in..." : "Creating account...");
      const result = await apiRequest(`/api/auth/${mode}`, {
        method: "POST",
        body: JSON.stringify(body),
      });
      if (mode === "register") {
        setLoginEmail(body.email);
        setAuthMode("login");
        setStatus("Account created. Login with the same credentials to continue.");
        window.setTimeout(() => {
          document.getElementById("auth")?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 0);
        return;
      }
      saveToken(result.token);
    } catch (error) {
      setStatus(error.message);
    }
  }

  async function handleManualBill(body) {
    if (!isAuthed) {
      setStatus("Please login before saving a bill.");
      return;
    }

    try {
      setStatus("Saving manual bill...");
      const bill = await apiRequest("/api/bills/manual", {
        method: "POST",
        body: JSON.stringify(body),
      });
      setLatestBill(bill);
      setComparison(null);
      setBillId(bill.id || "");
      setStatus("Manual bill saved. Run comparison when you are ready.");
    } catch (error) {
      setStatus(error.message);
    }
  }

  async function handleUpload(file) {
    if (!isAuthed) {
      setStatus("Please login before uploading a bill.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setStatus("Uploading bill...");
      const bill = await apiRequest("/api/bills/upload", {
        method: "POST",
        body: formData,
      });
      setLatestBill(bill);
      setComparison(null);
      setBillId(bill.id || "");
      setStatus("Bill uploaded and reviewed. Run comparison when you are ready.");
    } catch (error) {
      setStatus(error.message);
    }
  }

  async function handleCompare() {
    if (!isAuthed) {
      setStatus("Please login before comparing prices.");
      return;
    }
    if (!billId.trim()) {
      setStatus("Enter or analyze a bill ID first.");
      return;
    }

    try {
      setStatus("Comparing online prices...");
      const report = await apiRequest(`/api/compare/${encodeURIComponent(billId.trim())}`);
      setComparison(report);
      setStatus("Comparison complete.");
    } catch (error) {
      setStatus(error.message);
    }
  }

  if (!isAuthed) {
    return (
      <EntryPage
        authMode={authMode}
        setAuthMode={setAuthMode}
        loginEmail={loginEmail}
        onAuth={handleAuth}
        status={status}
      />
    );
  }

  return (
    <DashboardPage
      onLogout={() => saveToken("")}
      isAuthed={isAuthed}
      status={status}
      latestBill={latestBill}
      comparison={comparison}
      billId={billId}
      setBillId={setBillId}
      handleManualBill={handleManualBill}
      handleUpload={handleUpload}
      handleCompare={handleCompare}
    />
  );
}
