<?php
require_once __DIR__ . '/common.php';

$pdo = db();
$method = $_SERVER['REQUEST_METHOD'];

// Admin only for listing
require_admin();

if ($method === 'GET') {
    $stmt = $pdo->query('SELECT * FROM demo_bookings ORDER BY preferred_datetime DESC');
    $rows = $stmt->fetchAll();
    respond($rows);
}

respond_error('Unsupported operation', 400);


