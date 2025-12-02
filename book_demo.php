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
$course_id = (int)($data['course_id'] ?? 0);
$preferred_datetime = $data['preferred_datetime'] ?? null;
$mode = $data['mode'] ?? 'online';
$notes = $data['notes'] ?? '';

if ($name === '' || $email === '' || $course_id <= 0) {
    respond_error('Name, email and course are required', 400);
}

// Create student as lead
$stmt = $pdo->prepare('INSERT INTO students (name, email, phone, interested_course_id, source, notes, status) VALUES (?, ?, ?, ?, ?, ?, ?)');
$stmt->execute([$name, $email, $phone, $course_id, 'demo', $notes, 'new']);
$studentId = $pdo->lastInsertId();

// Create demo booking
$stmt2 = $pdo->prepare('INSERT INTO demo_bookings (student_id, name, email, phone, course_id, preferred_datetime, mode, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)');
$stmt2->execute([$studentId, $name, $email, $phone, $course_id, $preferred_datetime, $mode, 'pending']);

respond(['success' => true], 201);


