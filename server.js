import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;
const ADMIN_PIN = process.env.ADMIN_PIN || '1107'; // Chirag's PIN

// File paths
const DATA_DIR = path.join(__dirname, 'data');
const ORDERS_FILE = path.join(DATA_DIR, 'orders.json');
const DOWNLOADS_FILE = path.join(DATA_DIR, 'downloads.json');

// Ensure data folder and files exist
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}
if (!fs.existsSync(ORDERS_FILE)) {
  fs.writeFileSync(ORDERS_FILE, '[]', 'utf8');
}
if (!fs.existsSync(DOWNLOADS_FILE)) {
  fs.writeFileSync(DOWNLOADS_FILE, '{}', 'utf8');
}

// Helpers for thread-safe JSON file access
function readJson(file, fallback) {
  try {
    const raw = fs.readFileSync(file, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    console.error(`Error reading ${file}:`, err.message);
    return fallback;
  }
}

function writeJson(file, data) {
  try {
    fs.writeFileSync(file, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (err) {
    console.error(`Error writing ${file}:`, err.message);
    return false;
  }
}

function generateLicenseKey() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const seg = () => Array.from({ length: 4 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
  return `VX${seg().substring(2)}-${seg()}-${seg()}-${seg()}`;
}

// Middleware
app.use(cors());
app.use(express.json({ limit: '25mb' }));
app.use(express.urlencoded({ extended: true, limit: '25mb' }));

// Serve static frontend files
app.use(express.static(__dirname));

// ==========================================
// PUBLIC STORE & CHECKOUT APIS
// ==========================================

// Config endpoint
app.get('/api/config', (req, res) => {
  res.json({
    vpa: 'chiragpatil1106@fam',
    payeeName: 'Chirag Patil',
    usdToInrRate: 85,
    currency: 'INR'
  });
});

// Create Order (Initiate checkout)
app.post('/api/orders/create', (req, res) => {
  const { customer, items, subtotal, discount, coupon, totalInr, totalUsd } = req.body;

  if (!items || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Order must contain at least one game.' });
  }

  const orders = readJson(ORDERS_FILE, []);
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  const orderId = `VX-${Date.now().toString(36).toUpperCase()}-${randomSuffix}`;

  const newOrder = {
    orderId,
    customer: {
      name: (customer?.name || 'Anonymous Gamer').trim(),
      email: (customer?.email || '').trim().toLowerCase(),
      phone: (customer?.phone || '').trim()
    },
    items: items.map(item => ({
      gameId: item.gameId || item.id,
      title: item.title,
      price: item.price,
      quantity: item.quantity || 1,
      cover: item.cover || ''
    })),
    subtotal: subtotal || 0,
    discount: discount || 0,
    coupon: coupon || null,
    totalInr: Math.round(totalInr || 0),
    totalUsd: Number((totalUsd || 0).toFixed(2)),
    status: 'AWAITING_PAYMENT', // AWAITING_PAYMENT -> PENDING_VERIFICATION -> APPROVED / REJECTED
    utr: null,
    paymentProof: null,
    createdAt: new Date().toISOString(),
    submittedAt: null,
    verifiedAt: null,
    adminNote: '',
    downloadPackages: []
  };

  orders.unshift(newOrder);
  writeJson(ORDERS_FILE, orders);

  res.status(201).json({
    success: true,
    orderId,
    order: newOrder
  });
});

// Submit Payment Proof (Customer entered UTR + uploaded screenshot)
app.post('/api/orders/submit-payment', (req, res) => {
  const { orderId, utr, paymentProof, customer } = req.body;

  if (!orderId) {
    return res.status(400).json({ error: 'Order ID is required' });
  }
  if (!utr || String(utr).trim().length < 6) {
    return res.status(400).json({ error: 'Valid UPI Reference (UTR) number is required' });
  }

  const orders = readJson(ORDERS_FILE, []);
  const orderIndex = orders.findIndex(o => o.orderId === orderId);

  if (orderIndex === -1) {
    return res.status(404).json({ error: 'Order not found' });
  }

  const cleanUtr = String(utr).trim().toUpperCase();

  // Check if this UTR was already used on another order to prevent duplicate fraud
  const duplicate = orders.find(o => o.utr === cleanUtr && o.orderId !== orderId);
  if (duplicate) {
    return res.status(400).json({ error: 'This UTR has already been submitted for another order. Please check your transaction receipt.' });
  }

  orders[orderIndex].utr = cleanUtr;
  if (paymentProof) {
    orders[orderIndex].paymentProof = paymentProof;
  }
  if (customer) {
    orders[orderIndex].customer = {
      ...orders[orderIndex].customer,
      ...customer
    };
  }
  orders[orderIndex].status = 'PENDING_VERIFICATION';
  orders[orderIndex].submittedAt = new Date().toISOString();

  writeJson(ORDERS_FILE, orders);

  res.json({
    success: true,
    message: 'Payment details submitted successfully. Verification in progress.',
    order: orders[orderIndex]
  });
});

// Get Single Order Status (Customer polling / viewing)
app.get('/api/orders/:orderId', (req, res) => {
  const { orderId } = req.params;
  const orders = readJson(ORDERS_FILE, []);
  const order = orders.find(o => o.orderId === orderId);

  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }

  // Safe public view
  const safeOrder = {
    orderId: order.orderId,
    status: order.status,
    customer: order.customer,
    items: order.items,
    totalInr: order.totalInr,
    totalUsd: order.totalUsd,
    utr: order.utr,
    createdAt: order.createdAt,
    submittedAt: order.submittedAt,
    verifiedAt: order.verifiedAt,
    adminNote: order.adminNote
  };

  // If approved, attach direct digital download links and license keys!
  if (order.status === 'APPROVED') {
    safeOrder.downloadPackages = order.downloadPackages || [];
  }

  res.json({ success: true, order: safeOrder });
});

// Customer Track Orders by Email or Order ID
app.get('/api/orders/track/search', (req, res) => {
  const query = (req.query.q || '').trim().toLowerCase();
  if (!query) {
    return res.status(400).json({ error: 'Please provide an Email or Order ID to search.' });
  }

  const orders = readJson(ORDERS_FILE, []);
  const matched = orders.filter(o => 
    o.orderId.toLowerCase() === query || 
    (o.customer?.email && o.customer.email.toLowerCase() === query) ||
    (o.customer?.phone && o.customer.phone.includes(query)) ||
    (o.utr && o.utr.toLowerCase() === query)
  );

  res.json({
    success: true,
    count: matched.length,
    orders: matched.map(order => ({
      orderId: order.orderId,
      status: order.status,
      customer: order.customer,
      items: order.items,
      totalInr: order.totalInr,
      totalUsd: order.totalUsd,
      createdAt: order.createdAt,
      verifiedAt: order.verifiedAt,
      downloadPackages: order.status === 'APPROVED' ? order.downloadPackages : []
    }))
  });
});

// ==========================================
// ADMIN DASHBOARD APIS (Secured with PIN)
// ==========================================

function verifyAdminAuth(req, res, next) {
  const pin = req.headers['x-admin-pin'] || req.query.pin || req.body?.pin;
  if (!pin || String(pin).trim() !== ADMIN_PIN) {
    return res.status(401).json({ error: 'Unauthorized: Invalid Admin PIN' });
  }
  next();
}

// Admin PIN check
app.post('/api/admin/login', (req, res) => {
  const { pin } = req.body;
  if (String(pin).trim() === ADMIN_PIN) {
    return res.json({ success: true, message: 'Admin authenticated successfully' });
  }
  return res.status(401).json({ success: false, error: 'Incorrect Admin PIN' });
});

// Get Admin Stats
app.get('/api/admin/stats', verifyAdminAuth, (req, res) => {
  const orders = readJson(ORDERS_FILE, []);
  
  let totalRevenueInr = 0;
  let totalRevenueUsd = 0;
  let pendingCount = 0;
  let approvedCount = 0;
  let rejectedCount = 0;
  let totalGamesSold = 0;

  orders.forEach(order => {
    if (order.status === 'APPROVED') {
      totalRevenueInr += (order.totalInr || 0);
      totalRevenueUsd += (order.totalUsd || 0);
      totalGamesSold += (order.items?.length || 0);
      approvedCount++;
    } else if (order.status === 'PENDING_VERIFICATION') {
      pendingCount++;
    } else if (order.status === 'REJECTED') {
      rejectedCount++;
    }
  });

  res.json({
    success: true,
    stats: {
      totalRevenueInr,
      totalRevenueUsd,
      totalOrders: orders.length,
      pendingCount,
      approvedCount,
      rejectedCount,
      totalGamesSold
    }
  });
});

// Get All Orders for Admin
app.get('/api/admin/orders', verifyAdminAuth, (req, res) => {
  const statusFilter = req.query.status;
  let orders = readJson(ORDERS_FILE, []);

  if (statusFilter && statusFilter !== 'ALL') {
    orders = orders.filter(o => o.status === statusFilter);
  }

  res.json({
    success: true,
    count: orders.length,
    orders
  });
});

// Admin Approve or Reject Order
app.post('/api/admin/orders/:orderId/action', verifyAdminAuth, (req, res) => {
  const { orderId } = req.params;
  const { action, adminNote } = req.body; // action: 'APPROVE' | 'REJECT'

  const orders = readJson(ORDERS_FILE, []);
  const orderIndex = orders.findIndex(o => o.orderId === orderId);

  if (orderIndex === -1) {
    return res.status(404).json({ error: 'Order not found' });
  }

  const downloadsConfig = readJson(DOWNLOADS_FILE, {});
  const order = orders[orderIndex];

  if (action === 'APPROVE') {
    order.status = 'APPROVED';
    order.verifiedAt = new Date().toISOString();
    order.adminNote = adminNote || 'Payment verified in Chirag Patil UPI account.';

    // Generate/Attach digital download package & license key for each game
    order.downloadPackages = order.items.map(item => {
      const gameConfig = downloadsConfig[item.gameId] || {};
      const licenseKey = generateLicenseKey();

      return {
        gameId: item.gameId,
        title: item.title,
        licenseKey: licenseKey,
        downloadUrl: gameConfig.downloadUrl || `https://direct-cdn.vexoragaming.net/packages/${item.gameId}-retail-setup.zip`,
        mirrorUrl: gameConfig.mirrorUrl || `https://drive.google.com/drive/folders/vexora-${item.gameId}-mirror`,
        fileSize: gameConfig.fileSize || '45.0 GB',
        version: gameConfig.version || 'v1.0 (Full Official Release)',
        instructions: gameConfig.instructions || '1. Download the game setup files.\n2. Run Setup.exe.\n3. Enter your license key when requested.\n4. Enjoy gaming!'
      };
    });
  } else if (action === 'REJECT') {
    order.status = 'REJECTED';
    order.verifiedAt = new Date().toISOString();
    order.adminNote = adminNote || 'Payment could not be verified in UPI account. Please verify your UTR.';
  } else {
    return res.status(400).json({ error: 'Invalid action. Must be APPROVE or REJECT.' });
  }

  orders[orderIndex] = order;
  writeJson(ORDERS_FILE, orders);

  res.json({
    success: true,
    message: `Order ${orderId} has been ${order.status}.`,
    order
  });
});

// Get Download Configurations
app.get('/api/admin/downloads', verifyAdminAuth, (req, res) => {
  const downloads = readJson(DOWNLOADS_FILE, {});
  res.json({ success: true, downloads });
});

// Update or Add Download Link for a Game
app.post('/api/admin/downloads/save', verifyAdminAuth, (req, res) => {
  const { gameId, title, downloadUrl, mirrorUrl, fileSize, version, instructions } = req.body;

  if (!gameId || !downloadUrl) {
    return res.status(400).json({ error: 'gameId and downloadUrl are required.' });
  }

  const downloads = readJson(DOWNLOADS_FILE, {});
  downloads[gameId] = {
    title: title || gameId,
    downloadUrl: downloadUrl.trim(),
    mirrorUrl: (mirrorUrl || '').trim(),
    fileSize: (fileSize || '50 GB').trim(),
    version: (version || 'v1.0').trim(),
    instructions: (instructions || 'Run setup.exe to install.').trim()
  };

  writeJson(DOWNLOADS_FILE, downloads);

  res.json({
    success: true,
    message: `Download configuration saved for ${title || gameId}`,
    config: downloads[gameId]
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`===============================================`);
  console.log(`🚀 Vexora Gaming Store Backend Running!`);
  console.log(`🌐 Storefront: http://localhost:${PORT}`);
  console.log(`🛡️  Admin Panel: http://localhost:${PORT}/admin.html`);
  console.log(`🔑 Admin Default PIN: ${ADMIN_PIN}`);
  console.log(`💳 UPI Payee: Chirag Patil (chiragpatil1106@fam)`);
  console.log(`===============================================`);
});
