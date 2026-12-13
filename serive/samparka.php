<?php
	$conn = mysqli_connect('localhost', 'pakxyzedw_a786host', 'pakxyzedw_a786host', 'pakxyzedw_a786host');
	
	if (!$conn) {
		echo "Error: " . mysqli_connect_error();
		exit();
	}
	
	date_default_timezone_set("Asia/Kolkata"); 
?>