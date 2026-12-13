<?php
header('Content-Type: text/plain; charset=utf-8');
include ("../serive/samparka.php");
$config = include("../pay/config.php");
date_default_timezone_set("Asia/Kolkata");
error_reporting(E_ALL);
ini_set('display_errors', 1);

// Signature generator
function generate_signature(array $params, string $secretKey): string {
    $filtered = array_filter($params, fn($v) => $v !== null && $v !== '');
    ksort($filtered);
    return strtoupper(md5(http_build_query($filtered) . '&key=' . $secretKey));
}

// Request inputs
$ramt      = isset($_GET['amount']) ? floatval($_GET['amount']) : 0;
$payTypeID = $_GET['tyid'] ?? 0;
$uid       = trim($_GET['uid'] ?? '');
$sign      = $_GET['sign'] ?? '';
$urlInfo   = $_GET['urlInfo'] ?? '';

if ($ramt <= 0 || $uid === '') {
    http_response_code(400);
    echo json_encode([
        'code'    => 400,
        'message' => 'Missing or invalid amount/uid.'
    ]);
    exit;
}

$payName    = ($payTypeID == 1022) ? 'LG-PAY' : 'UNKNOWN';
$ramt       = number_format($ramt, 2, '.', '');
$serial     = date("Ymd") . time() . rand(100000, 999900);
$createdate = date("Y-m-d H:i:s");

$uid_safe = htmlspecialchars(mysqli_real_escape_string($conn, $uid));

// Check UID in demo table
$demoQuery = "SELECT 1 FROM demo WHERE balakedara = '$uid_safe' LIMIT 1";
$demoResult = $conn->query($demoQuery);

if ($demoResult && $demoResult->num_rows > 0) {
    // Insert into thevani
    $insertQuery = "
        INSERT INTO `thevani` 
        (`balakedara`, `motta`, `dharavahi`, `mula`, `ullekha`, `duravani`, `ekikrtapavati`, `dinankavannuracisi`, `madari`, `pavatiaidi`, `sthiti`) 
        VALUES ('$uid_safe', '$ramt', '$serial', '$payName', 'N/A', 'N/A', 'N/A', '$createdate', '1005', '2', '1')
    ";
    $conn->query($insertQuery);

    // Update wallet
    $updateQuery = "UPDATE `shonu_kaichila` SET `motta` = `motta` + $ramt WHERE `balakedara` = '$uid_safe'";
    $conn->query($updateQuery);

    // LG-Pay deposit API request
    $postData = [
        'app_id'     => $config['app_id'],
        'trade_type' => 'test',
        'order_sn'   => $serial,
        'money'      => intval($ramt * 100), // in paisa
        'notify_url' => 'https://99pak.xyz/pay/lgwebhook.php',
        'ip'         => $_SERVER['REMOTE_ADDR'] ?? '1.1.1.1',
        'remark'     => "Recharge by user: $uid_safe"
    ];
    $postData['sign'] = generate_signature($postData, $config['secret_key']);

    $ch = curl_init($config['api_url']);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_POST           => true,
        CURLOPT_POSTFIELDS     => http_build_query($postData),
    ]);
    $response = curl_exec($ch);
    curl_close($ch);

    $res = json_decode($response, true);
    if ($res && $res['status'] == 1 && isset($res['data']['pay_url'])) {
        header("Location: " . $res['data']['pay_url']);
        exit;
    } else {
        echo "LG-Pay Error: " . ($res['msg'] ?? 'Unknown error');
        exit;
    }

} else {
    http_response_code(403);
    echo json_encode([
        'code' => 405,
        'message' => 'Illegal access! UID not found in demo table.'
    ]);
    exit;
}
