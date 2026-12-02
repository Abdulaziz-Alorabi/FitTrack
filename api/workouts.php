<?php
require 'db.php';
$user_id = userId();
$method = $_SERVER['REQUEST_METHOD'];

// Read the current user's records.
if ($method === 'GET') {
    $stmt = $conn->prepare('SELECT * FROM workouts WHERE user_id = ? ORDER BY id DESC');
    $stmt->execute([$user_id]);
    echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
    exit;
}

$id = $data['id'] ?? 0;
if ($method === 'PUT' || $method === 'DELETE') {
    if (!validInteger($id, 1, 2147483647)) {
        errorMessage('Invalid record ID.');
    }
    $stmt = $conn->prepare('SELECT id FROM workouts WHERE id = ? AND user_id = ?');
    $stmt->execute([$id, $user_id]);
    if (!$stmt->fetch()) {
        errorMessage('Record not found.', 404);
    }
}

// Delete a record.
if ($method === 'DELETE') {
    $stmt = $conn->prepare('DELETE FROM workouts WHERE id = ? AND user_id = ?');
    $stmt->execute([$id, $user_id]);
    echo json_encode(['message' => 'Deleted.']);
    exit;
}
if ($method !== 'POST' && $method !== 'PUT') {
    errorMessage('Method not allowed.', 405);
}

// Validate the form on the server.
$day = $data['day'] ?? '';
$name = trim($data['name'] ?? '');
$exercise = trim($data['exercise'] ?? '');
$sets = $data['sets'] ?? 0;
$reps = $data['reps'] ?? 0;
$days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
if (!in_array($day, $days) || $name === '' || strlen($name) > 80 || $exercise === '' || strlen($exercise) > 80 || !validInteger($sets, 1, 30) || !validInteger($reps, 1, 300)) {
    errorMessage('Enter valid workout details.');
}

// Create or update a record.
if ($method === 'POST') {
    $stmt = $conn->prepare('INSERT INTO workouts (user_id, `day`, `name`, `exercise`, `sets`, `reps`) VALUES (?, ?, ?, ?, ?, ?)');
    $stmt->execute([$user_id, $day, $name, $exercise, $sets, $reps]);
} else {
    $stmt = $conn->prepare('UPDATE workouts SET `day` = ?, `name` = ?, `exercise` = ?, `sets` = ?, `reps` = ? WHERE id = ? AND user_id = ?');
    $stmt->execute([$day, $name, $exercise, $sets, $reps, $id, $user_id]);
}
echo json_encode(['message' => 'Saved.']);
