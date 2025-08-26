<?php 
    function callAPI(){
        header("Content-Type: application/json");
        $url = "https://www.themealdb.com/api/json/v1/1/random.php";

        echo file_get_contents($url);
    }

    echo callAPI();
?>