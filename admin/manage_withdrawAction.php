<?php
include('conn.php');

// No warnings, no extra spaces
error_reporting(0);
ob_clean();

if(isset($_POST['type'])){
    $id = intval($_POST['id']);
    $remark = mysqli_real_escape_string($conn, $_POST['remark']);
    $today = date('Y-m-d H:i:s');

    // Get withdrawal request
    $finduid = mysqli_query($conn,"SELECT * FROM `hintegedukolli` WHERE `shonu`='$id'");
    if(!$finduid || mysqli_num_rows($finduid) == 0){
        echo "ERR_INVALID";
        exit;
    }
    $req = mysqli_fetch_array($finduid);
    $userid = $req['balakedara'];
    $serial = $req['dharavahi'];
    $amount = $req['motta'];
    $bid    = $req['khateshonu'];

    // Get payment gateway
    $res_pg = mysqli_query($conn, "SELECT * FROM tbl_pg WHERE status = '1' LIMIT 1");		
    $pg = mysqli_fetch_array($res_pg);
    $gateway = $pg['value'];

    // ✅ ACCEPT CASE
    if($_POST['type'] == 'accept'){

        if($gateway == 'indianpay'){
            // Get bank details
            $bank_q = "SELECT khatehesaru, khatesankhye, kod, phalanubhavi
                       FROM khate 
                       WHERE byabaharkarta = '$userid' AND shonu = '$bid' LIMIT 1";
            $bank_res = mysqli_query($conn, $bank_q);
            $bank = mysqli_fetch_array($bank_res);

            // Prepare API request
            $url = "https://indianpay.co.in/admin/single_transaction";
            $data = array(
                'merchant_id'    => 'INDIANPAY10045',
                'merchant_token' => 'KFDZW5BHD2y8kzj8cW3t6yFV3jAX3iNS',
                'account_no'     => $bank['khatesankhye'],
                'ifsccode'       => $bank['kod'],
                'amount'         => $amount,
                'bankname'       => $bank['khatehesaru'],
                'remark'         => $remark,
                'orderid'        => $serial,
                'name'           => $bank['phalanubhavi'],
                'contact'        => mysqli_fetch_array(mysqli_query($conn,"SELECT mobile FROM `shonu_subjects` WHERE `id`='$userid'"))['mobile'],
                'email'          => 'withgateway@99pak.xyz'
            );

            $jsonData = json_encode($data);

            // cURL request
            $ch = curl_init($url);
            curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
            curl_setopt($ch, CURLOPT_POST, true);
            curl_setopt($ch, CURLOPT_HTTPHEADER, [
                'Content-Type: application/json',
                'Content-Length: ' . strlen($jsonData)
            ]);
            curl_setopt($ch, CURLOPT_POSTFIELDS, $jsonData);
            $response = curl_exec($ch);
            curl_close($ch);

            $un = json_decode($response, true);

            if(isset($un['status']) && $un['status'] == 200){
                mysqli_query($conn,"UPDATE `hintegedukolli` 
                                    SET sthiti = '1', tike = 'Completed', remarks = '$remark', dinankavannuracisi = '$today' 
                                    WHERE `shonu` = '$id'");
                echo 1; // success
                exit;
            } else {
                echo "API_FAIL";
                exit;
            }

        } else {
            // Manual approve
            mysqli_query($conn,"UPDATE `hintegedukolli` 
                                SET sthiti = '1', tike = 'Completed', remarks = '$remark', dinankavannuracisi = '$today' 
                                WHERE `shonu` = '$id'");
            echo 1;
            exit;
        }
    }

    // ✅ REJECT CASE
    elseif($_POST['type'] == 'reject'){
        mysqli_query($conn, "UPDATE `hintegedukolli` 
                             SET sthiti = '2', tike = 'Rejected', remarks = '$remark', dinankavannuracisi = '$today' 
                             WHERE `shonu` = '$id'");
        mysqli_query($conn, "UPDATE `shonu_kaichila` 
                             SET motta = ROUND(motta + '$amount', 2) 
                             WHERE `balakedara` = '$userid'");
        echo 2;
        exit;
    }
}
?>