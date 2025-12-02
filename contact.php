<?php
require_once __DIR__ . '/common.php';

$pdo = db();
$method = $_SERVER['REQUEST_METHOD'];

if ($method !== 'POST') {
    respond_error('Only POST allowed', 405);
}

$data = json_input();
$name = trim($data['name'] ?? '');
$email = trim($data['email'] ?? '');
$phone = trim($data['phone'] ?? '');
$message = trim($data['message'] ?? '');

if ($name === '' || $email === '' || $message === '') {
    respond_error('Name, email and message are required', 400);
}

$stmt = $pdo->prepare('INSERT INTO students (name, email, phone, source, notes, status) VALUES (?, ?, ?, ?, ?, ?)');
$stmt->execute([$name, $email, $phone, 'contact', $message, 'new']);

respond(['success' => true], 201);


