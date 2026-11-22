const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');
const nodemailer = require('nodemailer');

const ordersPath = path.join(__dirname, '..', 'data', 'orders.json');

// Ensure orders file exists
if (!fs.existsSync(ordersPath)) {
  fs.writeFileSync(ordersPath, '[]', 'utf-8');
}

// Email config
const OWNER_EMAIL = 'adham.mfathy2@gmail.com';

// Create transporter — uses Gmail SMTP
// Set env vars: GMAIL_USER and GMAIL_APP_PASSWORD
// Or falls back to saving order to file only
function createTransporter() {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;

  if (user && pass) {
    return nodemailer.createTransport({
      service: 'gmail',
      auth: { user, pass },
    });
  }
  return null;
}

// Build a beautiful HTML email for the order
function buildOrderEmail(order) {
  const itemRows = order.items.map(item => `
    <tr>
      <td style="padding:12px;border-bottom:1px solid #2a2a2a">
        <strong style="color:#f5f5f0">${item.name}</strong><br/>
        <span style="color:#888;font-size:13px">Size: ${item.size} &middot; Qty: ${item.qty}</span>
      </td>
      <td style="padding:12px;border-bottom:1px solid #2a2a2a;text-align:right;color:#c9a84c;font-weight:600">
        ${(item.price * item.qty).toLocaleString()} EGP
      </td>
    </tr>
  `).join('');

  return `
  <div style="max-width:600px;margin:0 auto;background:#111;font-family:Arial,sans-serif;color:#f5f5f0;border:1px solid #2a2a2a">
    <!-- Header -->
    <div style="background:#c9a84c;padding:24px;text-align:center">
      <h1 style="margin:0;font-size:28px;letter-spacing:6px;color:#0a0a0a;font-family:Georgia,serif">JEALOUSY</h1>
      <p style="margin:4px 0 0;font-size:12px;letter-spacing:3px;color:#0a0a0a">NEW ORDER RECEIVED</p>
    </div>

    <!-- Order Info -->
    <div style="padding:28px">
      <p style="color:#888;font-size:13px;margin:0 0 4px">Order ID</p>
      <p style="font-size:18px;font-weight:bold;margin:0 0 20px;color:#c9a84c">#${order.orderId}</p>

      <p style="color:#888;font-size:13px;margin:0 0 4px">Date</p>
      <p style="font-size:14px;margin:0 0 24px">${new Date(order.createdAt).toLocaleString('en-EG', { dateStyle: 'full', timeStyle: 'short' })}</p>

      <!-- Customer -->
      <div style="background:#1a1a1a;padding:20px;margin-bottom:24px;border-left:3px solid #c9a84c">
        <h3 style="margin:0 0 12px;font-size:14px;letter-spacing:2px;color:#c9a84c">CUSTOMER INFO</h3>
        <p style="margin:4px 0;font-size:14px"><strong>Name:</strong> ${order.customer.name}</p>
        <p style="margin:4px 0;font-size:14px"><strong>Phone:</strong> ${order.customer.phone}</p>
        <p style="margin:4px 0;font-size:14px"><strong>Email:</strong> ${order.customer.email || 'N/A'}</p>
      </div>

      <!-- Delivery -->
      <div style="background:#1a1a1a;padding:20px;margin-bottom:24px;border-left:3px solid #c9a84c">
        <h3 style="margin:0 0 12px;font-size:14px;letter-spacing:2px;color:#c9a84c">DELIVERY ADDRESS</h3>
        <p style="margin:4px 0;font-size:14px">${order.customer.address}</p>
        <p style="margin:4px 0;font-size:14px">${order.customer.city}${order.customer.governorate ? ', ' + order.customer.governorate : ''}</p>
        ${order.customer.notes ? `<p style="margin:12px 0 0;font-size:13px;color:#888"><strong>Notes:</strong> ${order.customer.notes}</p>` : ''}
      </div>

      <!-- Items -->
      <h3 style="font-size:14px;letter-spacing:2px;color:#c9a84c;margin:0 0 12px">ORDER ITEMS</h3>
      <table style="width:100%;border-collapse:collapse">
        ${itemRows}
        <tr>
          <td style="padding:16px 12px;font-size:16px;font-weight:bold">Total</td>
          <td style="padding:16px 12px;text-align:right;font-size:20px;font-weight:bold;color:#c9a84c">${order.total.toLocaleString()} EGP</td>
        </tr>
      </table>
    </div>

    <!-- Footer -->
    <div style="background:#0a0a0a;padding:20px;text-align:center">
      <p style="margin:0;font-size:12px;color:#888;letter-spacing:1px">&copy; 2026 Jealousy — Wear Your Desire</p>
    </div>
  </div>
  `;
}

// POST /api/orders — place a new order
router.post('/', async (req, res) => {
  try {
    const { customer, items } = req.body;

    // Validation
    if (!customer || !items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Customer info and items are required.' });
    }

    const { name, phone, address, city } = customer;
    if (!name || !phone || !address || !city) {
      return res.status(400).json({ error: 'Name, phone, address and city are required.' });
    }

    // Build order
    const total = items.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const order = {
      orderId: 'JLY-' + Date.now().toString(36).toUpperCase(),
      customer,
      items,
      total,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    // Save to file
    const orders = JSON.parse(fs.readFileSync(ordersPath, 'utf-8'));
    orders.push(order);
    fs.writeFileSync(ordersPath, JSON.stringify(orders, null, 2), 'utf-8');

    // Send email
    let emailSent = false;
    const transporter = createTransporter();
    if (transporter) {
      try {
        await transporter.sendMail({
          from: `"Jealousy Store" <${process.env.GMAIL_USER}>`,
          to: OWNER_EMAIL,
          subject: `🛍️ New Order #${order.orderId} — ${total.toLocaleString()} EGP`,
          html: buildOrderEmail(order),
        });
        emailSent = true;
        console.log(`✦ Email sent for order #${order.orderId}`);
      } catch (emailErr) {
        console.error('Email send failed:', emailErr.message);
      }
    } else {
      console.log(`✦ Order #${order.orderId} saved (email not configured — set GMAIL_USER & GMAIL_APP_PASSWORD)`);
    }

    res.status(201).json({
      success: true,
      orderId: order.orderId,
      emailSent,
      message: `Order #${order.orderId} placed successfully!`,
    });
  } catch (err) {
    console.error('Order error:', err.message);
    res.status(500).json({ error: 'Failed to place order.' });
  }
});

// GET /api/orders — list all orders (admin)
router.get('/', (_req, res) => {
  try {
    const orders = JSON.parse(fs.readFileSync(ordersPath, 'utf-8'));
    res.json({ count: orders.length, orders: orders.reverse() });
  } catch (err) {
    res.status(500).json({ error: 'Failed to load orders.' });
  }
});

module.exports = router;
