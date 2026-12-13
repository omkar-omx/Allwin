<?php
define('DB_SERVER', 'localhost');
define('DB_USERNAME', 'pakxyzedw_a786host');
define('DB_PASSWORD', 'pakxyzedw_a786host');
define('DB_NAME', 'pakxyzedw_a786host');

function getDBConnection() {
    $conn = new mysqli(DB_SERVER, DB_USERNAME, DB_PASSWORD, DB_NAME);

    if ($conn->connect_error) {
        die("Connection failed: " . $conn->connect_error);
    }
    return $conn;
}
?>
