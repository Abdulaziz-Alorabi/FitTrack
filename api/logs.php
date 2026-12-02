<?php
require 'db.php';
$user_id = userId();
$method = $_SERVER['REQUEST_METHOD'];

// Read the current user's records.
if ($method === 'GET') {
    $stmt = $conn->prepare('SELECT * FROM logs WHERE user_id = ? ORDER BY id DESC');
    $stmt->execute([$user_id]);
    echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
    exit;
}

$id = $data['id'] ?? 0;
if ($method === 'PUT' || $method === 'DELETE') {
    if (!validInteger($id, 1, 2147483647)) {
        errorMessage('Invalid record ID.');
    }
    $stmt = $conn->prepare('SELECT id FROM logs WHERE id = ? AND user_id = ?');
    $stmt->execute([$id, $user_id]);
    if (!$stmt->fetch()) {
        errorMessage('Record not found.', 404);
    }
}

// Delete a record.
if ($method === 'DELETE') {
    $stmt = $conn->prepare('DELETE FROM logs WHERE id = ? AND user_id = ?');
    $stmt->execute([$id, $user_id]);
    echo json_encode(['message' => 'Deleted.']);
    exit;
}
if ($method !== 'POST' && $method !== 'PUT') {
    errorMessage('Method not allowed.', 405);
}

// Validate the form on the server.
$exercise = trim($data['exercise'] ?? '');
$date = $data['date'] ?? '';
$weight = $data['weight'] ?? -1;
$sets = $data['sets'] ?? 0;
$reps = $data['reps'] ?? 0;
if ($exercise === '' || strlen($exercise) > 80 || !validDate($date) || !validNumber($weight, 0, 1000) || !validInteger($sets, 1, 30) || !validInteger($reps, 1, 300)) {
    errorMessage('Enter valid training details.');
}

// Create or update a record.
if ($method === 'POST') {
    $stmt = $conn->prepare('INSERT INTO logs (user_id, `exercise`, `date`, `weight`, `sets`, `reps`) VALUES (?, ?, ?, ?, ?, ?)');
    $stmt->execute([$user_id, $exercise, $date, $weight, $sets, $reps]);
} else {
    $stmt = $conn->prepare('UPDATE logs SET `exercise` = ?, `date` = ?, `weight` = ?, `sets` = ?, `reps` = ? WHERE id = ? AND user_id = ?');
    $stmt->execute([$exercise, $date, $weight, $sets, $reps, $id, $user_id]);
}
echo json_encode(['message' => 'Saved.']);
