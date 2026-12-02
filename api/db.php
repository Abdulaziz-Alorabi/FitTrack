<?php
header('Content-Type: application/json; charset=utf-8');
// Keep unexpected PHP errors out of the JSON response.
ini_set('display_errors', '0');
set_exception_handler(function ($e) {
    error_log($e->getMessage());
    http_response_code(500);
    echo json_encode(['error' => 'Server error. Check the PHP log.']);
});
date_default_timezone_set('Asia/Riyadh');
$secure = !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off';
session_set_cookie_params(['httponly' => true, 'samesite' => 'Lax', 'secure' => $secure]);
session_start();

// Local XAMPP defaults. A host can override these values in config.local.php.
$dbHost = '127.0.0.1';
$dbPort = '3306';
$dbName = 'fittrack';
$dbUser = 'root';
$dbPassword = '';
if (file_exists(__DIR__ . '/config.local.php')) {
    require __DIR__ . '/config.local.php';
}
try {
    $conn = new PDO("mysql:host=$dbHost;port=$dbPort;dbname=$dbName;charset=utf8mb4", $dbUser, $dbPassword);
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Could not connect to MySQL.']);
    exit;
}

function errorMessage($message, $status = 400) {
    http_response_code($status);
    echo json_encode(['error' => $message]);
    exit;
}

function userId() {
    if (!isset($_SESSION['user'])) {
        errorMessage('Please log in first.', 401);
    }
    return $_SESSION['user']['id'];
}

function validNumber($value, $min, $max) {
    return is_numeric($value) && $value >= $min && $value <= $max;
}

function validInteger($value, $min, $max) {
    return validNumber($value, $min, $max) && floor((float)$value) == (float)$value;
}

function validDate($value) {
    if (!is_string($value)) { return false; }
    $date = DateTime::createFromFormat('!Y-m-d', $value);
    return $date && $date->format('Y-m-d') === $value && $value <= date('Y-m-d');
}

// Only JSON requests can change data; cross-origin form posts are rejected.
if (in_array($_SERVER['REQUEST_METHOD'], ['POST', 'PUT', 'DELETE'])) {
    $contentType = $_SERVER['CONTENT_TYPE'] ?? '';
    if (strpos($contentType, 'application/json') !== 0) {
        errorMessage('Send JSON data.', 415);
    }
}
// Read JSON sent by fetch().
$data = json_decode(file_get_contents('php://input'), true);
if (!is_array($data)) {
    $data = [];
}
