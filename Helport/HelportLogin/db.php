<?php
/* ============================================
   Helport Database Connection
   Configured for MySQL connection via PDO
   ============================================ */

$host = 'localhost';
$db   = 'Helport';
$user = 'root';
$pass = '@kurumi02!@#';
$charset = 'utf8mb4';

$dsn = "mysql:host=$host;dbname=$db;charset=$charset";
$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => false,
];

try {
     $pdo = new PDO($dsn, $user, $pass, $options);
} catch (\PDOException $e) {
     // Return structured JSON error for AJAX requests
     header('Content-Type: application/json');
     echo json_encode([
         'status' => 'error',
         'message' => 'Database connection failed: ' . $e->getMessage()
     ]);
     exit;
}
