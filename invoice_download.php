<?php
require_once __DIR__ . '/config.php';

// Simple HTML invoice view. Admin token is not enforced here so that
// a link can be shared with clients directly.

try {
    $id = isset($_GET['id']) ? (int)$_GET['id'] : 0;
    if ($id <= 0) {
        throw new RuntimeException('Invalid invoice id');
    }

    $dsn = 'mysql:host=' . DB_HOST . ';dbname=' . DB_NAME . ';charset=utf8mb4';
    $pdo = new PDO($dsn, DB_USER, DB_PASS, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]);

    $stmt = $pdo->prepare('SELECT * FROM invoices WHERE id = ?');
    $stmt->execute([$id]);
    $invoice = $stmt->fetch();
    if (!$invoice) {
        throw new RuntimeException('Invoice not found');
    }
} catch (Throwable $e) {
    http_response_code(404);
    echo '<!DOCTYPE html><html><body><h3>Invoice not found</h3></body></html>';
    exit;
}

?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Invoice #<?php echo htmlspecialchars($invoice['id']); ?> – VISION TECHNOLOGY</title>
  <style>
    body { font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; background:#0b1020; color:#e5e7eb; padding:24px; }
    .wrapper { max-width:700px; margin:0 auto; background:#020617; border-radius:16px; padding:24px 24px 32px; box-shadow:0 18px 40px rgba(15,23,42,.8); }
    h1 { margin-top:0; font-size:20px; letter-spacing:.12em; text-transform:uppercase; }
    .muted { color:#9ca3af; font-size:12px; }
    .row { display:flex; justify-content:space-between; gap:16px; margin-top:16px; }
    .box { padding:12px 0; }
    table { width:100%; border-collapse:collapse; margin-top:20px; font-size:14px; }
    th,td { border-bottom:1px solid rgba(55,65,81,.7); padding:8px 4px; text-align:left; }
    th { color:#e5e7eb; }
    .right { text-align:right; }
    .total { font-size:16px; font-weight:600; }
  </style>
</head>
<body>
  <div class="wrapper">
    <div class="row">
      <div>
        <h1>VISION TECHNOLOGY</h1>
        <div class="muted">Robotics • Networking • Ethical Hacking • AI/ML • Python & Coding</div>
        <div class="muted">Founder: Santhosh Kottiswaran</div>
      </div>
      <div style="text-align:right;">
        <div style="font-size:14px;font-weight:600;">Invoice</div>
        <div class="muted">Invoice ID: <?php echo htmlspecialchars($invoice['id']); ?></div>
        <div class="muted">Status: <?php echo htmlspecialchars($invoice['status']); ?></div>
        <div class="muted">Date: <?php echo htmlspecialchars(substr($invoice['created_at'], 0, 10)); ?></div>
      </div>
    </div>

    <div class="row">
      <div class="box">
        <div class="muted">Bill To</div>
        <div><?php echo htmlspecialchars($invoice['client_name']); ?></div>
        <?php if (!empty($invoice['client_email'])): ?>
          <div class="muted"><?php echo htmlspecialchars($invoice['client_email']); ?></div>
        <?php endif; ?>
      </div>
    </div>

    <table>
      <thead>
        <tr>
          <th>Description</th>
          <th class="right">Amount</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><?php echo nl2br(htmlspecialchars($invoice['service_description'])); ?></td>
          <td class="right"><?php echo htmlspecialchars(($invoice['currency'] ?: 'INR') . ' ' . $invoice['amount']); ?></td>
        </tr>
        <tr>
          <td class="right total">Total</td>
          <td class="right total"><?php echo htmlspecialchars(($invoice['currency'] ?: 'INR') . ' ' . $invoice['amount']); ?></td>
        </tr>
      </tbody>
    </table>

    <p class="muted" style="margin-top:24px;">You can use your browser's “Print → Save as PDF” option to download and share a PDF copy of this invoice with clients.</p>
  </div>
</body>
</html>


