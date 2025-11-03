<?php
// Simple PHP proxy for audio streams
// Usage: https://yourdomain.com/radio-proxy.php
header("Content-Type: audio/mpeg");
header("Access-Control-Allow-Origin: *");
$stream = "http://s2.myradiostream.com:8970/;";

$ctx = stream_context_create([
  'http' => [
    'method' => 'GET',
    'timeout' => 10,
    'header' => "User-Agent: PHP-Proxy/1.0
"
  ]
]);

$fp = @fopen($stream, 'rb', false, $ctx);
if ($fp) {
    while (!feof($fp)) {
        echo fread($fp, 8192);
        @ob_flush();
        @flush();
    }
    fclose($fp);
} else {
    http_response_code(502);
    echo 'Stream unavailable';
}
?>
