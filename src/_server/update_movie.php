<?php

header('Content-Type: application/json; charset=utf-8');

/**
 * Simulate having a custom implementation or third party library,
 * might be overkill for purposes of this specific project
 */
function sanitize(string $input) {
	return htmlspecialchars($input);
}

/**
 * Only used to simulate calculations happening server-side
 * Ideally a database would already be storing state, and would
 * handle updating saved values here
 */
$dummyServerData = json_decode($_POST['moviesState']);

function simulateDatabasePull(int $id) {
	global $dummyServerData;
	foreach ($dummyServerData as $movie) {
		if ($movie->id === $id) return $movie;
	}
	return null;
}

function simulateVoteUpdate(int $id, string $targetVote, string $action) {
	$movie = simulateDatabasePull($id);

	switch ($action) {
		case 'add':
			$movie->votes->$targetVote += 1;
			break;
		case 'remove':
			$movie->votes->$targetVote -= 1;
			break;
		case 'flip':
			if ($targetVote === 'positive') {
				$movie->votes->positive += 1;
				$movie->votes->negative -= 1;
			} else {
				$movie->votes->positive -= 1;
				$movie->votes->negative += 1;
			}
			break;
	}

	return ['success' => true, 'updated_votes' => $movie->votes];
}

// Get vars from post
$id = intval(sanitize($_POST['id']));
$targetVote = sanitize($_POST['targetVote']);
$action = strtolower(sanitize($_POST['action']));

$updatedVoteData = simulateVoteUpdate($id, $targetVote, $action);

if ($updatedVoteData['success']) {
	$response = [
		'success' => true,
		'updated_id' => $id,
		'updated_votes' => $updatedVoteData['updated_votes']
	];
} else {
	$response = [
		'success' => false
	];
}

die(json_encode(
	$response
));
