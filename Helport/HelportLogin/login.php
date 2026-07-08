<?php
/* ============================================
   Helport Login Handler API
   Validates username and password via MySQL DB
   ============================================ */

// Start session securely
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

header('Content-Type: application/json');

// Check request method
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['status' => 'error', 'message' => 'Method Not Allowed']);
    exit;
}

// Decode input payload (accepts both application/x-www-form-urlencoded and application/json)
$inputData = json_decode(file_get_contents('php://input'), true);
$username = isset($inputData['username']) ? trim($inputData['username']) : (isset($_POST['username']) ? trim($_POST['username']) : '');
$password = isset($inputData['password']) ? trim($inputData['password']) : (isset($_POST['password']) ? trim($_POST['password']) : '');

if (empty($username) || empty($password)) {
    http_response_code(400);
    echo json_encode(['status' => 'error', 'message' => 'Username and password are required.']);
    exit;
}

// Load database connection
require_once 'db.php';

try {
    // Find the user record
    $stmt = $pdo->prepare('SELECT * FROM users WHERE username = :username OR email = :username LIMIT 1');
    $stmt->execute(['username' => $username]);
    $user = $stmt->fetch();

    if ($user && password_verify($password, $user['password'])) {
        // Successful login: store session context
        $_SESSION['user_id'] = $user['id'];
        $_SESSION['username'] = $user['username'];
        $_SESSION['phone'] = $user['phone'];
        $_SESSION['email'] = $user['email'];

        echo json_encode([
            'status' => 'success',
            'message' => 'Login successful.',
            'redirectUrl' => '../HelportHomepage/index.html'
        ]);
        exit;
    } else {
        http_response_code(401);
        echo json_encode([
            'status' => 'error',
            'message' => 'Invalid username or password.'
        ]);
        exit;
    }

} catch (\PDOException $e) {
    http_response_code(500);
    echo json_encode([
        'status' => 'error',
        'message' => 'Database query failure: ' . $e->getMessage()
    ]);
    exit;
}
