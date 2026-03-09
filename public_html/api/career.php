<?php
// Include database configuration
require_once 'config.php';

// Handle POST request for career form
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Handle both JSON and form data
    $content_type = $_SERVER['CONTENT_TYPE'] ?? '';
    
    if (strpos($content_type, 'application/json') !== false) {
        // JSON data
        $json_data = file_get_contents('php://input');
        $data = json_decode($json_data, true);
    } else {
        // Form data (for file uploads)
        $data = $_POST;
    }
    
    // Validate required fields
    $required_fields = ['full_name', 'email', 'position'];
    foreach ($required_fields as $field) {
        if (!isset($data[$field]) || empty($data[$field])) {
            sendResponse(['error' => "Missing required field: $field"], 400);
        }
    }
    
    // Sanitize and validate input
    $full_name = validateInput($data['full_name']);
    $email = validateInput($data['email']);
    $phone = isset($data['phone']) ? validateInput($data['phone']) : '';
    $position = validateInput($data['position']);
    $experience = isset($data['experience']) ? validateInput($data['experience']) : '';
    $message = isset($data['message']) ? validateInput($data['message']) : '';
    
    // Validate email
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        sendResponse(['error' => 'Invalid email address'], 400);
    }
    
    // Handle file upload (resume)
    $resume_path = '';
    if (isset($_FILES['resume']) && $_FILES['resume']['error'] === UPLOAD_ERR_OK) {
        $upload_dir = 'uploads/resumes/';
        
        // Create directory if it doesn't exist
        if (!file_exists($upload_dir)) {
            mkdir($upload_dir, 0755, true);
        }
        
        $file_name = $_FILES['resume']['name'];
        $file_tmp = $_FILES['resume']['tmp_name'];
        $file_size = $_FILES['resume']['size'];
        $file_ext = strtolower(pathinfo($file_name, PATHINFO_EXTENSION));
        
        // Validate file type (PDF, DOC, DOCX)
        $allowed_extensions = ['pdf', 'doc', 'docx'];
        if (!in_array($file_ext, $allowed_extensions)) {
            sendResponse(['error' => 'Invalid file type. Only PDF, DOC, DOCX allowed'], 400);
        }
        
        // Validate file size (5MB max)
        if ($file_size > 5 * 1024 * 1024) {
            sendResponse(['error' => 'File size too large. Maximum 5MB allowed'], 400);
        }
        
        // Generate unique filename
        $new_file_name = 'resume_' . time() . '_' . uniqid() . '.' . $file_ext;
        $upload_path = $upload_dir . $new_file_name;
        
        // Move uploaded file
        if (move_uploaded_file($file_tmp, $upload_path)) {
            $resume_path = $upload_path;
        } else {
            sendResponse(['error' => 'Failed to upload resume'], 500);
        }
    }
    
    // Prepare SQL statement
    $stmt = $conn->prepare("INSERT INTO career_applications (full_name, email, phone, position, experience, message, resume_path) VALUES (?, ?, ?, ?, ?, ?, ?)");
    
    if ($stmt === false) {
        sendResponse(['error' => 'Database prepare failed'], 500);
    }
    
    // Bind parameters and execute
    $stmt->bind_param("sssssss", $full_name, $email, $phone, $position, $experience, $message, $resume_path);
    
    if ($stmt->execute()) {
        sendResponse([
            'success' => true,
            'message' => 'Career application submitted successfully',
            'id' => $conn->insert_id,
            'resume_uploaded' => !empty($resume_path)
        ]);
    } else {
        sendResponse(['error' => 'Failed to save career application'], 500);
    }
    
    $stmt->close();
}

// Handle GET request (to retrieve applications)
elseif ($_SERVER['REQUEST_METHOD'] === 'GET') {
    // Prepare SQL statement
    $stmt = $conn->prepare("SELECT * FROM career_applications ORDER BY created_at DESC");
    
    if ($stmt === false) {
        sendResponse(['error' => 'Database prepare failed'], 500);
    }
    
    $stmt->execute();
    $result = $stmt->get_result();
    
    $applications = [];
    while ($row = $result->fetch_assoc()) {
        $applications[] = [
            'id' => $row['id'],
            'full_name' => $row['full_name'],
            'email' => $row['email'],
            'phone' => $row['phone'],
            'position' => $row['position'],
            'experience' => $row['experience'],
            'message' => $row['message'],
            'resume_path' => $row['resume_path'],
            'created_at' => $row['created_at']
        ];
    }
    
    sendResponse(['applications' => $applications]);
    
    $stmt->close();
}

// Handle other methods
else {
    sendResponse(['error' => 'Method not allowed'], 405);
}

// Close database connection
$conn->close();
?>
