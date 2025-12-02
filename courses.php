<?php
require_once __DIR__ . '/common.php';

$pdo = db();
$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $stmt = $pdo->query('SELECT * FROM courses ORDER BY name');
    $courses = $stmt->fetchAll();
    respond($courses);
}

// All write operations require admin
require_admin();
$data = json_input();

// We simplify writes using an "action" field: create or delete
$action = isset($data['action']) ? $data['action'] : '';

if ($method === 'POST' && $action === 'create') {
    $name = trim($data['name'] ?? '');
    if ($name === '') {
        respond_error('Name is required', 400);
    }
    $category = $data['category'] ?? null;
    $description = $data['description'] ?? null;
    $duration = $data['duration'] ?? null;
    $price = $data['price'] ?? null;
    $mode = $data['mode'] ?? null;
    $tags = $data['tags'] ?? null;

    $stmt = $pdo->prepare('INSERT INTO courses (name, category, description, duration, price, mode, tags) VALUES (?, ?, ?, ?, ?, ?, ?)');
    $stmt->execute([$name, $category, $description, $duration, $price, $mode, $tags]);
    respond(['id' => $pdo->lastInsertId()] + $data, 201);
}

if ($method === 'POST' && $action === 'delete') {
    $id = (int)($data['id'] ?? 0);
    if ($id <= 0) {
        respond_error('Invalid id', 400);
    }
    $stmt = $pdo->prepare('DELETE FROM courses WHERE id = ?');
    $stmt->execute([$id]);
    respond(['success' => true]);
}

respond_error('Unsupported operation', 400);


