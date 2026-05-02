const express = require('express');
const session = require('express-session');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(session({
  secret: 'shopify-secret-key',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false, maxAge: 7 * 24 * 60 * 60 * 1000 }
}));

app.use(express.static(path.join(__dirname, 'public')));

// ─── TEST USER ────────────────────────────────────────────────────────────────
const TEST_USER = {
  id: 'a9ef9453-126f-44f1-a027-b884bdd70173',
  username: 'rofraud',
  email: 'rofraud@rofraud.com',
  hasPaid: 'true',
  storeName: 'My Store',
  createdAt: '2026-01-01T00:00:00.000Z'
};

// ─── DASHBOARD DATA ───────────────────────────────────────────────────────────
const dashboardData = {
  "id": "db1cd4d9-1c8b-4926-96cf-e2f96ea829cd",
  "userId": "a9ef9453-126f-44f1-a027-b884bdd70173",
  "kpiValues": {
    "orders": "99",
    "grossSales": "3,141.83 €",
    "ordersFulfilled": "0",
    "returningCustomerRate": "0%"
  },
  "kpiTrends": {
    "orders": { "value": "20%", "direction": "down" },
    "grossSales": { "value": "0%", "direction": "down" },
    "ordersFulfilled": { "value": "0%", "direction": "down" },
    "returningCustomerRate": { "value": "0%", "direction": "down" }
  },
  "breakdownEditableValues": {
    "taxes": 283.4736,
    "returns": 375.60252,
    "discounts": 626.0042,
    "grossSales": 3141.8324,
    "returnFees": 250.40168,
    "shippingCharges": 188.9824
  },
  "breakdownTrends": {
    "0": { "value": "0%", "direction": "down" },
    "1": { "value": "0%", "direction": "down" },
    "2": { "value": "0%", "direction": "down" },
    "3": { "value": "0%", "direction": "up" },
    "4": { "value": "0%", "direction": "up" },
    "5": { "value": "0%", "direction": "down" },
    "6": { "value": "0%", "direction": "up" },
    "7": { "value": "53%", "direction": "up" }
  },
  "salesChartData":  [267.79, 358.07, 314.71, 362.49, 440.77, 351.51, 266.94],
  "salesChartData2": [252.28, 313.85, 286.38, 197.91, 194.32, 170.52, 124.06],
  "avgOrderData":    [0, 0, 0, 0, 0, 0, 0],
  "avgOrderData2":   [0, 0, 0, 0, 0, 0, 0],
  "sessionsData":    [0, 0, 0, 0, 0, 0, 0],
  "sessionsData2":   [0, 0, 0, 0, 0, 0, 0],
  "conversionData":  [0, 0, 0, 0, 0, 0, 0],
  "conversionData2": [0, 0, 0, 0, 0, 0, 0],
  "conversionRateValues": {
    "sessions": 100, "completed": 0, "addedToCart": 0, "reachedCheckout": 0
  },
  "conversionTrend": { "direction": "down", "percentage": 33 },
  "productBars": [
    { "bars": { "topTrend": "down", "topValue": 500, "bottomValue": 1000, "topPercentage": 0 }, "storeName": "Store", "productName": "Product", "variantName": "None" },
    { "bars": { "topTrend": "down", "topValue": 500, "bottomValue": 1000, "topPercentage": 0 }, "storeName": "Store", "productName": "Product", "variantName": "None" }
  ],
  "currency": "EUR €",
  "timeframe": "Last 7 days",
  "storeName": "My Store",
  "profilePicture": null,
  "ordersPillValue": 0,
  "language": "en"
};

// ─── AUTH MIDDLEWARE ──────────────────────────────────────────────────────────
function requireAuth(req, res, next) {
  if (req.session && req.session.userId) return next();
  res.status(401).json({ message: 'Unauthorized' });
}

// ─── AUTH ROUTES ─────────────────────────────────────────────────────────────

app.get('/api/user', (req, res) => {
  if (req.session && req.session.userId) return res.json(TEST_USER);
  res.status(401).json(null);
});

app.post('/api/login', (req, res) => {
  const { username, password } = req.body || {};
  if (username === 'rofraud' && password === 'rofraud') {
    req.session.userId = TEST_USER.id;
    return res.json(TEST_USER);
  }
  res.status(401).json({ message: 'Invalid username or password' });
});

app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body || {};
  if (username === 'rofraud' && password === 'rofraud') {
    req.session.userId = TEST_USER.id;
    return res.json(TEST_USER);
  }
  res.status(401).json({ message: 'Invalid username or password' });
});

app.post('/api/auth/logout', (req, res) => {
  req.session.destroy(() => res.status(200).json({ ok: true }));
});

app.get('/api/auth/user', (req, res) => {
  if (req.session && req.session.userId) return res.json(TEST_USER);
  res.status(401).json(null);
});

app.post('/api/auth/register', (req, res) => {
  const { username } = req.body || {};
  req.session.userId = TEST_USER.id;
  res.json({ ...TEST_USER, username: username || 'rofraud' });
});

app.post('/api/auth/signup-intent', (req, res) => {
  req.session.userId = TEST_USER.id;
  req.session.save(() => res.json({ url: '/dashboard' }));
});

// /api/auth/session — what the app calls to check if user is logged in
app.get('/api/auth/session', (req, res) => {
  if (req.session && req.session.userId) return res.json(TEST_USER);
  res.status(401).json(null);
});

app.post('/api/auth/signup', (req, res) => {
  const { username } = req.body || {};
  req.session.userId = TEST_USER.id;
  req.session.save(() => res.json({ ...TEST_USER, username: username || 'rofraud' }));
});

app.post('/api/auth/pre-signup-checkout', (req, res) => {
  req.session.userId = TEST_USER.id;
  req.session.save(() => res.json({ url: '/dashboard' }));
});

app.post('/api/auth/verify-checkout', (req, res) => {
  req.session.userId = TEST_USER.id;
  req.session.save(() => res.json({ verified: true, user: TEST_USER }));
});

app.get('/api/auth/verify-checkout', (req, res) => {
  req.session.userId = TEST_USER.id;
  req.session.save(() => res.json({ verified: true, user: TEST_USER }));
});

// /api/account/* — subscription management
app.get('/api/account/subscription', requireAuth, (req, res) => {
  res.json({ id: 'sub_test', status: 'active', planType: 'lifetime', cancelAtPeriodEnd: false });
});

app.post('/api/account/cancel-subscription', requireAuth, (req, res) => {
  res.json({ ok: true });
});

app.post('/api/account/upgrade-to-lifetime', (req, res) => {
  req.session.userId = TEST_USER.id;
  req.session.save(() => res.json({ url: '/dashboard' }));
});

app.post('/api/logout', (req, res) => {
  req.session.destroy(() => res.status(200).json({ ok: true }));
});

app.post('/api/register', (req, res) => {
  const { username } = req.body || {};
  req.session.userId = TEST_USER.id;
  res.json({ ...TEST_USER, username: username || 'test' });
});

// ─── SIGNUP — bypass Stripe ───────────────────────────────────────────────────

app.post('/api/signup-intent', (req, res) => {
  req.session.userId = TEST_USER.id;
  req.session.save(() => res.json({ url: '/dashboard' }));
});

app.post('/api/signup-finalize', (req, res) => {
  req.session.userId = TEST_USER.id;
  res.json(TEST_USER);
});

// ─── DASHBOARD ────────────────────────────────────────────────────────────────

// The app calls /api/dashboard-state
app.get('/api/dashboard-state', requireAuth, (req, res) => {
  res.json(dashboardData);
});

app.post('/api/dashboard-state', requireAuth, (req, res) => {
  res.json(dashboardData);
});

app.put('/api/dashboard-state', requireAuth, (req, res) => {
  Object.assign(dashboardData, req.body);
  res.json(dashboardData);
});

// Also keep /api/dashboard as alias
app.get('/api/dashboard', requireAuth, (req, res) => {
  res.json(dashboardData);
});

app.post('/api/dashboard', requireAuth, (req, res) => {
  res.json(dashboardData);
});

app.put('/api/dashboard', requireAuth, (req, res) => {
  Object.assign(dashboardData, req.body);
  res.json(dashboardData);
});

// ─── SUBSCRIPTION ─────────────────────────────────────────────────────────────

app.get('/api/subscription', requireAuth, (req, res) => {
  res.json({ id: 'sub_test', status: 'active', planType: 'lifetime', cancelAtPeriodEnd: false });
});

app.post('/api/create-subscription', (req, res) => {
  req.session.userId = TEST_USER.id;
  req.session.save(() => res.json({ url: '/dashboard' }));
});

app.post('/api/create-checkout', (req, res) => {
  req.session.userId = TEST_USER.id;
  req.session.save(() => res.json({ url: '/dashboard' }));
});

app.post('/api/subscription/cancel', requireAuth, (req, res) => {
  res.json({ ok: true });
});

app.post('/api/subscription/upgrade', (req, res) => {
  req.session.userId = TEST_USER.id;
  req.session.save(() => res.json({ url: '/dashboard' }));
});

app.post('/api/upgrade-finalize', requireAuth, (req, res) => {
  res.json({ ok: true, user: TEST_USER });
});

app.post('/api/verify-payment', (req, res) => {
  req.session.userId = TEST_USER.id;
  req.session.save(() => res.json({ verified: true, user: TEST_USER }));
});

app.get('/api/verify-payment', (req, res) => {
  req.session.userId = TEST_USER.id;
  req.session.save(() => res.json({ verified: true, user: TEST_USER }));
});

// ─── ADMIN ────────────────────────────────────────────────────────────────────

app.get('/api/admin/users', requireAuth, (req, res) => res.json([TEST_USER]));
app.post('/api/admin/verify', requireAuth, (req, res) => res.json({ ok: true }));
app.post('/api/admin/reset-password', requireAuth, (req, res) => res.json({ ok: true }));

app.delete('/api/user', requireAuth, (req, res) => {
  req.session.destroy(() => res.json({ ok: true }));
});

// ─── ROOT REDIRECT ────────────────────────────────────────────────────────────
app.get('/', (req, res) => {
  if (req.session && req.session.userId) {
    res.redirect('/dashboard');
  } else {
    res.redirect('/authentication');
  }
});

app.get('/landing', (req, res) => {
  res.redirect('/authentication');
});

// ─── SPA FALLBACK ─────────────────────────────────────────────────────────────
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`\n✅ Shopify Dashboard running at http://localhost:${PORT}`);
  console.log(`   Login: username = test | password = test\n`);
});
