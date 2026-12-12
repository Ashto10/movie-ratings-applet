<?php

header('Content-Type: application/json; charset=utf-8');

$source_data = json_decode(file_get_contents("../source.json"));

// Set seed to fixed value, in order to seed votes consistently across refreshes
srand(1);

// Generate additional data
foreach ($source_data as $index => $movie) {
	$movie->votes = [
		'positive' => rand(200, 500),
		'negative' => rand(50, 100)
	];
}

$packaged_data = [
	"count" => count($source_data),
	"movies" => $source_data
];

echo json_encode($packaged_data);
