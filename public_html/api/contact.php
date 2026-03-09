<?php
// Include database configuration
require_once 'config.php';

// Handle POST request for contact form
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Get JSON data from request body
    $json_data = file_get_contents('php://input');
    $data = json_decode($json_data, true);
    
    // Validate required fields
    if (!isset($data['full_name']) || !isset($data['email']) || !isset($data['message'])) {
        sendResponse(['error' => 'Missing required fields'], 400);
    }
    
    // Sanitize and validate input
    $full_name = validateInput($data['full_name']);
    $email = validateInput($data['email']);
    $phone = isset($data['phone']) ? validateInput($data['phone']) : '';
    $message = validateInput($data['message']);
    
    // Validate email
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        sendResponse(['error' => 'Invalid email address'], 400);
    }
    
    // Validate name (only letters and spaces)
    if (!preg_match("/^[a-zA-Z\s]+$/", $full_name)) {
        sendResponse(['error' => 'Invalid name format'], 400);
    }
    
    // Prepare SQL statement to prevent SQL injection
    $stmt = $conn->prepare("INSERT INTO contacts (full_name, email, phone, message) VALUES (?, ?, ?, ?)");
    
    if ($stmt === false) {
        sendResponse(['error' => 'Database prepare failed'], 500);
    }
    
    // Bind parameters and execute
    $stmt->bind_param("ssss", $full_name, $email, $phone, $message);
    
    if ($stmt->execute()) {
        sendResponse([
            'success' => true,
            'message' => 'Contact form submitted successfully',
            'id' => $conn->insert_id
        ]);
    } else {
        sendResponse(['error' => 'Failed to save contact form'], 500);
    }
    
    $stmt->close();
    

}

// Handle GET request (optional - to retrieve contacts)
elseif ($_SERVER['REQUEST_METHOD'] === 'GET') {
    // Prepare SQL statement
    $stmt = $conn->prepare("SELECT * FROM contacts ORDER BY created_at DESC");
    
    if ($stmt === false) {
        sendResponse(['error' => 'Database prepare failed'], 500);
    }
    
    $stmt->execute();
    $result = $stmt->get_result();
    
    $contacts = [];
    while ($row = $result->fetch_assoc()) {
        $contacts[] = [
            'id' => $row['id'],
            'full_name' => $row['full_name'],
            'email' => $row['email'],
            'phone' => $row['phone'],
            'message' => $row['message'],
            'created_at' => $row['created_at']
        ];
    }
    
    sendResponse(['contacts' => $contacts]);
    
    $stmt->close();
}

// Handle other methods
else {
    sendResponse(['error' => 'Method not allowed'], 405);
}

// Close database connection
$conn->close();
?>
