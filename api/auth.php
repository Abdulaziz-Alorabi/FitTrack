<?php
require 'db.php';
$action = $_GET['action'] ?? 'session';

if ($action === 'session' && $_SERVER['REQUEST_METHOD'] === 'GET') {
    echo json_encode(['user' => $_SESSION['user'] ?? null]);
    exit;
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    errorMessage('Use POST.', 405);
}
if ($action === 'logout') {
    $_SESSION = [];
    session_destroy();
    echo json_encode(['message' => 'Logged out.']);
    exit;
}
$email = strtolower(trim($data['email'] ?? ''));
$password = $data['password'] ?? '';
if (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 254 || strlen($password) < 8 || strlen($password) > 72) {
    errorMessage('Enter a valid email and password (8–72 characters).');
}
$stmt = $conn->prepare('SELECT * FROM users WHERE email = ?');
$stmt->execute([$email]);
$user = $stmt->fetch(PDO::FETCH_ASSOC);

if ($action === 'register') {
    $name = trim($data['name'] ?? '');
    if ($name === '' || strlen($name) > 80) {
        errorMessage('Enter your name (up to 80 characters).');
    }
    if ($user) {
        errorMessage('Email already registered.');
    }
    $hash = password_hash($password, PASSWORD_DEFAULT);
    $stmt = $conn->prepare('INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)');
    $stmt->execute([$name, $email, $hash]);
    $user = ['id' => $conn->lastInsertId(), 'name' => $name, 'email' => $email];
} elseif ($action === 'login') {
    if (!$user || !password_verify($password, $user['password_hash'])) {
        errorMessage('Incorrect email or password.', 401);
    }
} else {
    errorMessage('Unknown action.', 404);
}
session_regenerate_id(true);
$_SESSION['user'] = ['id' => $user['id'], 'name' => $user['name'], 'email' => $user['email']];
echo json_encode(['user' => $_SESSION['user']]);
