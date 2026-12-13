<?php 
include ("../serive/samparka.php"); 

// ✅ Box-style log function
function logCallbackBox($logs) {
    $box = "\n=================== 📦 CALLBACK START ===================\n";
    $box .= "🕒 Timestamp: " . date('Y-m-d H:i:s') . "\n";

    foreach ($logs as $line) {
        $box .= $line . "\n";
    }

    $box .= "=================== 📦 CALLBACK END =====================\n\n";
    file_put_contents('pkpay_callback_log.txt', $box, FILE_APPEND);
}

// ✅ Step 1: Read raw input and decode JSON
$rawInput = file_get_contents("php://input");
$log = []; // Log collector array

$log[] = "📥 Received data: " . $rawInput;

$data = json_decode($rawInput, true);

if (!$data) {
    $log[] = "❌ Invalid JSON received.";
    logCallbackBox($log);
    echo json_encode(["message" => "fail(invalid json)", "status" => false]);
    exit;
}

// ✅ Step 2: Required fields check
$requiredFields = ['mchNo', 'mchOrderId', 'amount', 'orderDate', 'orderNo', 'payStatus', 'sign'];
foreach ($requiredFields as $field) {
    if (empty($data[$field])) {
        $log[] = "❌ Missing field: $field";
        logCallbackBox($log);
        echo json_encode(["message" => "fail($field missing)", "status" => false]);
        exit;
    }
}

// ✅ Step 3: Signature Verification
$secretKey = '12c40fb356df41a8b97a47cd70468912'; // Your PKPay secret key

$signStr = "amount={$data['amount']}&mchNo={$data['mchNo']}&mchOrderId={$data['mchOrderId']}&orderDate={$data['orderDate']}&orderNo={$data['orderNo']}&payStatus={$data['payStatus']}&key={$secretKey}";
$expectedSign = hash('sha512', $signStr);
$receivedSign = $data['sign'];

$log[] = "🔐 Signature String: $signStr";
$log[] = "🔐 Signature Comparison | Expected: $expectedSign | Received: $receivedSign";

if (strcasecmp($expectedSign, $receivedSign) !== 0) {
    $log[] = "❌ Signature mismatch.";
    logCallbackBox($log);
    echo json_encode(["message" => "fail(signature error)", "status" => false]);
    exit;
}

// ✅ Step 4: Check payment status
if ($data['payStatus'] !== '1') {
    $log[] = "❌ Payment not completed. payStatus: " . $data['payStatus'];
    logCallbackBox($log);
    echo json_encode(["message" => "fail(not paid)", "status" => false]);
    exit;
}

// ✅ Step 5: Fetch Order
$orderId = mysqli_real_escape_string($conn, $data['mchOrderId']);
$txId    = mysqli_real_escape_string($conn, $data['orderNo']);
$amount  = floatval($data['amount']);

$check = mysqli_query($conn, "SELECT motta, balakedara, sthiti FROM thevani WHERE dharavahi = '$orderId' AND sthiti IN (0, 2)");

if (!$check) {
    $log[] = "❌ Query error: " . mysqli_error($conn);
    logCallbackBox($log);
    echo json_encode(["message" => "fail(db error)", "status" => false]);
    exit;
}

if (mysqli_num_rows($check) < 1) {
    $log[] = "⚠️ Order not found or already paid: $orderId";
    logCallbackBox($log);
    echo "ok";
    exit;
}

$row = mysqli_fetch_assoc($check);
if (!$row) {
    $log[] = "❌ Failed to fetch row after query.";
    logCallbackBox($log);
    echo "ok";
    exit;
}

$motta = floatval($row['motta']);
$uid   = mysqli_real_escape_string($conn, $row['balakedara']);
$sthiti = intval($row['sthiti']);

if ($sthiti == 1) {
    $log[] = "ℹ️ Callback received but order already paid (sthiti = 1): $orderId";
    logCallbackBox($log);
    echo "ok";
    exit;
}


// ✅ Step 6: Update User Balance
$walletUpdate = "UPDATE shonu_kaichila SET motta = ROUND(motta + $motta, 2) WHERE balakedara = '$uid'";
if (!$conn->query($walletUpdate)) {
    $log[] = "❌ Wallet update failed: " . mysqli_error($conn);
    logCallbackBox($log);
    echo json_encode(["message" => "fail(wallet error)", "status" => false]);
    exit;
}

// ✅ Step 7: Update Order Status
$orderUpdate = "UPDATE thevani SET sthiti = 1 WHERE dharavahi = '$orderId'";
if (!$conn->query($orderUpdate)) {
    $log[] = "❌ Order status update failed: " . mysqli_error($conn);
    logCallbackBox($log);
    echo json_encode(["message" => "fail(order update error)", "status" => false]);
    exit;
}

// ✅ Step 8: Success
$log[] = "✅ Payment successfully processed | Order: $orderId | User: $uid | Amount: $motta";
logCallbackBox($log);
echo "ok";
exit;
?>
