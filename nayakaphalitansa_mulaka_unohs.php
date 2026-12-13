<?php
// Database connection (assuming $conn already exists)
date_default_timezone_set("Asia/Kolkata");

// Get latest game ID
$sql_latest = "SELECT atadaaidi FROM gelluonduhogu ORDER BY kramasankhye DESC LIMIT 1";
$res_latest = $conn->query($sql_latest);
$latest_row = mysqli_fetch_array($res_latest, MYSQLI_ASSOC);

if (!empty($latest_row['atadaaidi'])) {

    $game_id = intval($latest_row['atadaaidi']);

    // Check if there are bets for this round
    $sql_check = "SELECT ojana, ketebida 
                  FROM bajikattuttate 
                  WHERE kalaparichaya = {$game_id} 
                  ORDER BY parichaya DESC LIMIT 1";
    $res_check = $conn->query($sql_check);

    if ($res_check && mysqli_num_rows($res_check) >= 1) {

        // Sum bets by type
        $sql_sum = "
            SELECT " . implode(", ", array_map(function($i) {
                return "SUM(CASE WHEN ojana = {$i} THEN ketebida ELSE 0 END) AS ojana_{$i}_misana";
            }, range(0, 14))) . "
            FROM bajikattuttate
            WHERE byabaharkarta NOT IN (
                SELECT balakedara FROM `demo` WHERE `sthiti`='1'
            )
            AND kalaparichaya = {$game_id}
        ";
        $res_sum = $conn->query($sql_sum);
        $bet_sums = mysqli_fetch_array($res_sum, MYSQLI_ASSOC);

        // Find smallest total
        $min_key = null;
        $min_value = PHP_INT_MAX;
        foreach (range(0, 14) as $i) {
            if ($bet_sums["ojana_{$i}_misana"] < $min_value) {
                $min_value = $bet_sums["ojana_{$i}_misana"];
                $min_key = $i;
            }
        }

        // Store result in gelluonduhogu
        $sql_update = "UPDATE gelluonduhogu SET phalaphala = {$min_key} WHERE atadaaidi = {$game_id}";
        $conn->query($sql_update);

        // Calculate winnings
        $payouts = [
            0 => 9,  // Example multipliers — adjust to your actual rules
            1 => 2,
            2 => 2,
            3 => 2,
            4 => 2,
            5 => 9,
            6 => 9,
            7 => 9,
            8 => 2,
            9 => 9,
            10 => 9,
            11 => 2,
            12 => 2,
            13 => 2,
            14 => 9
        ];

        $sql_bets = "SELECT byabaharkarta, ojana, ketebida FROM bajikattuttate WHERE kalaparichaya = {$game_id}";
        $res_bets = $conn->query($sql_bets);

        while ($bet = mysqli_fetch_array($res_bets, MYSQLI_ASSOC)) {
            if ($bet['ojana'] == $min_key) {
                $winnings = $bet['ketebida'] * $payouts[$bet['ojana']];
                $conn->query("UPDATE byabaharkarta SET mudra = mudra + {$winnings} WHERE byabaharkarta = " . intval($bet['byabaharkarta']));
            }
        }

        // Debug log (optional)
        file_put_contents("round_debug.log", date("Y-m-d H:i:s") . " | Game {$game_id} | Min bet type: {$min_key} | Value: {$min_value}\n", FILE_APPEND);
    }
}
?>
