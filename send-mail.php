<?php
/* Sends the website's forms with PHP mail().
   Needs a web host that runs PHP 7.4 or newer and has mail() turned on (GitHub Pages does not). */

// ---- Settings ----
const MAIL_TO   = 'contactus@tekzow.com';  // where enquiries arrive
const MAIL_FROM = 'noreply@tekzow.com';    // must be an address on your own domain
const MAX_PER_10_MIN = 5;                  // messages allowed per visitor

const FORMS = [
    'consultation' => 'Free consultation request',
    'message'      => 'Website enquiry',
    'quote'        => 'Quote request',
];
// field => [label, longest length]
const FIELDS = [
    'name'    => ['Name', 100],
    'email'   => ['Email', 150],
    'phone'   => ['Phone', 30],
    'service' => ['Service', 100],
    'company' => ['Company', 150],
    'budget'  => ['Budget', 100],
    'message' => ['Message', 5000],
];

ini_set('display_errors', '0');

function reply(int $code, string $text): void
{
    http_response_code($code);
    header('Cache-Control: no-store');
    if (strpos($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json') !== false) {
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['ok' => $code === 200, 'message' => $text]);
    } else { // visitor without JavaScript
        header('Content-Type: text/html; charset=utf-8');
        echo '<!DOCTYPE html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Tekzow</title>'
            . '<p>' . htmlspecialchars($text) . '</p><p><a href="index.html">Back to the website</a></p>';
    }
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    reply(405, 'Please use the form on the website.');
}

// Only accept posts from this website's own pages
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '') {
    $from = parse_url($origin, PHP_URL_HOST);
    $here = parse_url('http://' . ($_SERVER['HTTP_HOST'] ?? ''), PHP_URL_HOST);
    if (!$from || strcasecmp($from, (string) $here) !== 0) {
        reply(403, 'Please use the form on the website.');
    }
}

// Hidden field that people never see: only bots fill it in
if (!empty($_POST['website'])) {
    reply(200, 'Thank you! Your message has been sent.');
}

$form = $_POST['form'] ?? '';
if (!is_string($form) || !isset(FORMS[$form])) {
    reply(400, 'Please use the form on the website.');
}

$data = [];
foreach (FIELDS as $key => [$label, $max]) {
    $value = $_POST[$key] ?? '';
    $value = is_string($value) ? trim($value) : '';
    if ($key === 'message') {
        $value = str_replace(["\r\n", "\r"], "\n", $value);
        $value = preg_replace('/[\x00-\x08\x0B-\x1F\x7F]/', '', $value);
    } else { // one line only, so nothing can be slipped into the mail headers
        $value = trim(preg_replace('/[\x00-\x1F\x7F]+/', ' ', $value));
    }
    if (strlen($value) > $max * 4 || strlen(utf8_or_empty($value)) !== strlen($value)) {
        reply(422, "$label is too long or contains characters we can't read.");
    }
    $data[$key] = $value;
}

function utf8_or_empty(string $s): string
{
    return preg_match('//u', $s) ? $s : '';
}

if ($data['name'] === '' || $data['message'] === '') {
    reply(422, 'Please fill in your name and message.');
}
if (!filter_var($data['email'], FILTER_VALIDATE_EMAIL)) {
    reply(422, 'Please enter a valid email address.');
}
if (strlen(preg_replace('/\D/', '', $data['phone'])) < 10) {
    reply(422, 'Please enter a valid phone number.');
}

// Limit how many messages one visitor can send
$ip   = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$file = sys_get_temp_dir() . '/tekzow-form-' . hash('sha256', $ip);
$sent = [];
if (is_file($file)) {
    $sent = array_filter(explode("\n", (string) @file_get_contents($file)), fn($t) => (int) $t > time() - 600);
}
if (count($sent) >= MAX_PER_10_MIN) {
    reply(429, 'You have sent several messages already. Please try again in 10 minutes or call us.');
}

$body = 'New ' . lcfirst(FORMS[$form]) . " from the Tekzow website\n\n";
foreach (FIELDS as $key => [$label]) {
    if ($data[$key] !== '') {
        $body .= $key === 'message' ? "\n$label:\n{$data[$key]}\n" : "$label: {$data[$key]}\n";
    }
}

$subject = '=?UTF-8?B?' . base64_encode(FORMS[$form] . ' from the website') . '?=';
$headers = [
    'From'                      => 'Tekzow Website <' . MAIL_FROM . '>',
    'Reply-To'                  => $data['email'],
    'MIME-Version'              => '1.0',
    'Content-Type'              => 'text/plain; charset=UTF-8',
    'Content-Transfer-Encoding' => 'base64',
];

if (!@mail(MAIL_TO, $subject, chunk_split(base64_encode($body)), $headers, '-f' . MAIL_FROM)) {
    error_log('send-mail.php: mail() could not send the message');
    reply(500, 'Sorry, your message could not be sent.');
}

$sent[] = time();
@file_put_contents($file, implode("\n", $sent), LOCK_EX);
reply(200, 'Thank you! Your message has been sent. We will get back to you shortly.');
