<?php
// Recebe o formulário de contato e encaminha por e-mail. Não grava as mensagens.
declare(strict_types=1);

const MAIL_TO = 'contato@samexexporta.com.br';
const MAIL_CC = 'samex.exportacao@gmail.com';
// O remetente deve ser do domínio do site, para a mensagem não cair no spam.
const MAIL_FROM = 'contato@samexexporta.com.br';

// Limite de envios por visitante.
const MAX_SENDS = 5;
const WINDOW_SECONDS = 3600;

const LIMITS = ['name' => 100, 'company' => 120, 'country' => 60, 'email' => 254, 'message' => 2000];
const INTERESTS = ['buyer' => 'Comprador', 'supplier' => 'Fornecedor', 'other' => 'Outros assuntos'];
const LANGUAGES = ['pt' => 'Português', 'es' => 'Espanhol', 'en' => 'Inglês'];

function respond(int $status, bool $ok): never
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode(['ok' => $ok]);
    exit;
}

function field(string $name): string
{
    $value = $_POST[$name] ?? '';
    return is_string($value) ? trim($value) : '';
}

function allowSend(): bool
{
    $file = sys_get_temp_dir() . '/samex-contact-' . hash('sha256', $_SERVER['REMOTE_ADDR'] ?? '');
    $handle = fopen($file, 'c+');
    if ($handle === false || !flock($handle, LOCK_EX)) {
        return true;
    }

    $now = time();
    $times = array_filter(
        array_map('intval', explode(',', (string) stream_get_contents($handle))),
        static fn (int $time): bool => $time > $now - WINDOW_SECONDS
    );
    $allowed = count($times) < MAX_SENDS;
    if ($allowed) {
        $times[] = $now;
        ftruncate($handle, 0);
        rewind($handle);
        fwrite($handle, implode(',', $times));
    }

    flock($handle, LOCK_UN);
    fclose($handle);
    return $allowed;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, false);
}

// Recusa envios disparados por outros sites.
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '') {
    $port = parse_url($origin, PHP_URL_PORT);
    $originHost = parse_url($origin, PHP_URL_HOST) . ($port ? ":$port" : '');
    if ($originHost !== ($_SERVER['HTTP_HOST'] ?? '')) {
        respond(403, false);
    }
}

// Campo invisível: só robôs preenchem.
if (field('website') !== '') {
    respond(200, true);
}

$data = [];
foreach (LIMITS as $name => $limit) {
    $value = field($name);
    if ($name !== 'message') {
        // Campos de uma linha não podem conter quebras de linha.
        $value = (string) preg_replace('/[\x00-\x1F\x7F]+/', ' ', $value);
    }
    if ($value === '' || !mb_check_encoding($value, 'UTF-8') || mb_strlen($value, 'UTF-8') > $limit) {
        respond(422, false);
    }
    $data[$name] = $value;
}

$interest = field('interest');
$language = field('language');
if (!filter_var($data['email'], FILTER_VALIDATE_EMAIL) || !isset(INTERESTS[$interest], LANGUAGES[$language])) {
    respond(422, false);
}

if (!allowSend()) {
    respond(429, false);
}

$body = implode("\n", [
    'Nova consulta recebida pelo site.',
    '',
    'Nome: ' . $data['name'],
    'Empresa: ' . $data['company'],
    'País: ' . $data['country'],
    'E-mail: ' . $data['email'],
    'Interesse: ' . INTERESTS[$interest],
    'Idioma do visitante: ' . LANGUAGES[$language],
    '',
    'Mensagem:',
    str_replace(["\r\n", "\r"], "\n", $data['message']),
]);

$subject = '=?UTF-8?B?' . base64_encode('Consulta pelo site SAMEX') . '?=';
$headers = [
    'From' => 'Site SAMEX <' . MAIL_FROM . '>',
    'Cc' => MAIL_CC,
    'Reply-To' => $data['email'],
    'MIME-Version' => '1.0',
    'Content-Type' => 'text/plain; charset=UTF-8',
    'Content-Transfer-Encoding' => 'base64',
];

$sent = @mail(MAIL_TO, $subject, chunk_split(base64_encode($body)), $headers);

respond($sent ? 200 : 502, $sent);
