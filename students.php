<?php
require_once __DIR__ . '/common.php';

$pdo = db();
$method = $_SERVER['REQUEST_METHOD'];

// Admin only for now (read-only listing)
require_admin();

if ($method === 'GET') {
    $stmt = $pdo->query('SELECT * FROM students ORDER BY created_at DESC');
    $rows = $stmt->fetchAll();
    respond($rows);
}

respond_error('Unsupported operation', 400);


