<?php
require_once __DIR__ . '/common.php';

$pdo = db();
$method = $_SERVER['REQUEST_METHOD'];

// All invoice actions are admin-only
require_admin();

if ($method === 'GET') {
    $stmt = $pdo->query('SELECT * FROM invoices ORDER BY created_at DESC');
    $rows = $stmt->fetchAll();
    respond($rows);
}

$data = json_input();
$action = $data['action'] ?? 'create';

if ($method === 'POST' && $action === 'create') {
    $client_name = trim($data['client_name'] ?? '');
    $service_description = trim($data['service_description'] ?? '');
    $amount = $data['amount'] ?? null;

    if ($client_name === '' || $service_description === '' || $amount === null) {
        respond_error('Client, description and amount are required', 400);
    }

    $client_email = $data['client_email'] ?? null;
    $currency = $data['currency'] ?? 'INR';
    $status = $data['status'] ?? 'draft';

    $stmt = $pdo->prepare('INSERT INTO invoices (client_name, client_email, service_description, amount, currency, status) VALUES (?, ?, ?, ?, ?, ?)');
    $stmt->execute([$client_name, $client_email, $service_description, $amount, $currency, $status]);
    respond(['id' => $pdo->lastInsertId()] + $data, 201);
}

respond_error('Unsupported operation', 400);


