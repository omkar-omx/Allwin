<?php
header('Content-Type: text/plain; charset=utf-8');
include("../serive/samparka.php");
$config = include("../pay/config.php");
date_default_timezone_set('Asia/Kolkata');
error_reporting(E_ALL);
ini_set('display_errors', 1);

// Signature generator
function generate_signature(array $params, string $secretKey): string {
    $filtered = array_filter($params, fn($v) => $v !== null && $v !== '');
    ksort($filtered);
    return strtoupper(md5(http_build_query($filtered) . '&key=' . $secretKey));
}

// Read POST data
$post = $_POST;
file_put_contents("lgpay_callback_log.txt", json_encode($post) . PHP_EOL, FILE_APPEND);

// Required fields
$order_sn = $post['order_sn'] ?? '';
$money    = $post['money'] ?? '';
$status   = $post['status'] ?? '';
$pay_time = $post['pay_time'] ?? '';
$msg      = $post['msg'] ?? '';
$remark   = $post['remark'] ?? '';
$sign     = $post['sign'] ?? '';

if ($order_sn === '' || $money === '' || $status != '1' || $sign === '') {
    http_response_code(400);
    exit('Invalid or missing fields');
}

// Signature check
$expectedSign = generate_signature([
    'order_sn' => $order_sn,
    'money'    => $money,
    'status'   => $status,
    'pay_time' => $pay_time,
    'msg'      => $msg,
    'remark'   => $remark,
], $config['secret_key']);

if ($sign !== $expectedSign) {
    file_put_contents("lgpay_invalid_sign.txt", json_encode($post) . PHP_EOL, FILE_APPEND);
    http_response_code(403);
    exit('Invalid signature');
}

// Check for duplicate
$exists = $conn->query("SELECT 1 FROM thevani WHERE dharavahi = '$order_sn' LIMIT 1");
if ($exists && $exists->num_rows > 0) {
    echo "ok"; // Already handled
    exit;
}

// Try to get UID from remark (optional)
$uid = 'UNKNOWN';
if (preg_match('/user:\s?(\d+)/i', $remark, $match)) {
    $uid = $match[1];
}

// Insert transaction
$createdate = date("Y-m-d H:i:s");
$in = $conn->prepare("INSERT INTO thevani 
    (balakedara, motta, dharavahi, mula, ullekha, duravani, ekikrtapavati, dinankavannuracisi, madari, pavatiaidi, sthiti) 
    VALUES (?, ?, ?, 'LG-PAY', ?, 'N/A', 'N/A', ?, '1005', '2', '1')"
);
$in->bind_param("sdsss", $uid, $amountRs, $order_sn, $msg, $createdate);
$amountRs = $money / 100;
$in->execute();

// Optional: Update wallet
if ($uid !== 'UNKNOWN') {
    $conn->query("UPDATE shonu_kaichila SET motta = motta + $amountRs WHERE balakedara = '$uid'");
}

// ✅ Confirm to LG-Pay
echo "ok";
