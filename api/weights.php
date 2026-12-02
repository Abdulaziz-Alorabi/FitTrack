<?php
require 'db.php';
$user_id = userId();
$method = $_SERVER['REQUEST_METHOD'];

// Read the current user's records.
if ($method === 'GET') {
    $stmt = $conn->prepare('SELECT * FROM weights WHERE user_id = ? ORDER BY id DESC');
    $stmt->execute([$user_id]);
    echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
    exit;
}

$id = $data['id'] ?? 0;
if ($method === 'PUT' || $method === 'DELETE') {
    if (!validInteger($id, 1, 2147483647)) {
        errorMessage('Invalid record ID.');
    }
    $stmt = $conn->prepare('SELECT id FROM weights WHERE id = ? AND user_id = ?');
    $stmt->execute([$id, $user_id]);
    if (!$stmt->fetch()) {
        errorMessage('Record not found.', 404);
    }
}

// Delete a record.
if ($method === 'DELETE') {
    $stmt = $conn->prepare('DELETE FROM weights WHERE id = ? AND user_id = ?');
    $stmt->execute([$id, $user_id]);
    echo json_encode(['message' => 'Deleted.']);
    exit;
}
if ($method !== 'POST' && $method !== 'PUT') {
    errorMessage('Method not allowed.', 405);
}

// Validate the form on the server.
$date = $data['date'] ?? '';
$weight = $data['weight'] ?? 0;
if (!validDate($date) || !validNumber($weight, 20, 350)) {
    errorMessage('Enter a valid date and body weight.');
}

// Create or update a record.
if ($method === 'POST') {
    $stmt = $conn->prepare('INSERT INTO weights (user_id, `date`, `weight`) VALUES (?, ?, ?)');
    $stmt->execute([$user_id, $date, $weight]);
} else {
    $stmt = $conn->prepare('UPDATE weights SET `date` = ?, `weight` = ? WHERE id = ? AND user_id = ?');
    $stmt->execute([$date, $weight, $id, $user_id]);
}
echo json_encode(['message' => 'Saved.']);
