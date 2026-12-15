// Creates a one-time Stripe Checkout link for an invoice. No packages needed.
// Setup: in Netlify, add the environment variable STRIPE_SECRET_KEY (use a restricted key with Checkout Sessions write access).
exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return { statusCode: 405, body: 'POST only' };
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return { statusCode: 500, body: JSON.stringify({ error: 'STRIPE_SECRET_KEY is not set' }) };
  let d; try { d = JSON.parse(event.body || '{}'); } catch { return { statusCode: 400, body: '{}' }; }
  const cents = Math.round(Number(d.amount) * 100);
  if (!(cents >= 50)) return { statusCode: 400, body: JSON.stringify({ error: 'Bad amount' }) };
  const origin = (event.headers.origin || process.env.URL || '').replace(/\/$/, '');
  const p = new URLSearchParams({
    mode: 'payment',
    'line_items[0][quantity]': '1',
    'line_items[0][price_data][currency]': 'usd',
    'line_items[0][price_data][unit_amount]': String(cents),
    'line_items[0][price_data][product_data][name]': String(d.description || 'Detailing service').slice(0, 120),
    success_url: origin + '/index.html?paid=1',
    cancel_url: origin + '/index.html'
  });
  if (d.invoice) p.set('client_reference_id', String(d.invoice).slice(0, 60));
  const r = await fetch('https://api.stripe.com/v1/checkout/sessions', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/x-www-form-urlencoded' },
    body: p
  });
  const s = await r.json();
  if (!r.ok) return { statusCode: 502, body: JSON.stringify({ error: (s.error && s.error.message) || 'Stripe error' }) };
  return { statusCode: 200, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ url: s.url }) };
};
