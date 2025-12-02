<?php
require_once __DIR__ . '/common.php';

$method = $_SERVER['REQUEST_METHOD'];
if ($method !== 'POST') {
    respond_error('Only POST allowed', 405);
}

$data = json_input();
$password = $data['password'] ?? '';

if ($password !== ADMIN_PASSWORD) {
    respond_error('Invalid password', 401);
}

respond(['token' => ADMIN_TOKEN]);


