<?php
declare(strict_types=1);

$path = str_replace('\\', '/', rawurldecode(parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH)));
if (preg_match('~(?:^|/)(?:database|models|templates|views|\.git)(?:/|$)~i', $path)) {
    http_response_code(404);
    exit;
}

return false;
