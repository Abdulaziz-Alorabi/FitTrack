<?php
require 'db.php';
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    errorMessage('Use POST.', 405);
}
$conn->exec('UPDATE site_stats SET visits = visits + 1 WHERE id = 1');
$stmt = $conn->query('SELECT visits FROM site_stats WHERE id = 1');
echo json_encode(['visits' => $stmt->fetchColumn()]);
