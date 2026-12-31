<?php
// Fotos für die Seite "Bilder": Liste für alle, Hochladen und Löschen nur für Leiter.
//
// Das Passwort steht NICHT hier und nicht auf GitHub, sondern in der Datei
// "leiter-passwort.txt" eine Ebene über httpdocs (in Plesk anlegen, mind. 10 Zeichen).
// Nach dem ersten Login wird es dort automatisch verschlüsselt (gehasht).
declare(strict_types=1);
ini_set('display_errors', '0'); // Meldungen gehören ins Server-Protokoll, nicht in die Antwort

const MAX_BYTES = 8 * 1024 * 1024;
const MAX_KANTE = 1600;
const MAX_FEHLVERSUCHE = 8;      // pro Adresse …
const SPERRE_SEKUNDEN = 15 * 60; // … in dieser Zeit

$web      = dirname(__DIR__);
$ordner   = $web . '/uploads';
$liste    = $ordner . '/index.json';
$passwort = getenv('LEITER_PASSWORT_DATEI') ?: dirname($web) . '/leiter-passwort.txt';
$sperren  = sys_get_temp_dir() . '/jubla-login-' . md5($web) . '.json';

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

function antwort(array $daten, int $status = 200): void {
    http_response_code($status);
    echo json_encode($daten, JSON_UNESCAPED_UNICODE);
    exit;
}
function fehler(string $text, int $status = 400): void { antwort(['fehler' => $text], $status); }

/** JSON-Datei mit Sperre lesen und (wenn $aendern gesetzt) zurückschreiben. */
function json_datei(string $pfad, ?callable $aendern = null): array {
    $f = fopen($pfad, 'c+');
    if (!$f) fehler('Der Server kann nicht speichern.', 500);
    flock($f, $aendern ? LOCK_EX : LOCK_SH);
    $daten = json_decode((string) stream_get_contents($f), true) ?: [];
    if ($aendern) {
        $daten = $aendern($daten);
        ftruncate($f, 0);
        rewind($f);
        fwrite($f, json_encode($daten, JSON_UNESCAPED_UNICODE));
    }
    flock($f, LOCK_UN);
    fclose($f);
    return $daten;
}

$aktion = $_GET['aktion'] ?? 'liste';
$post = ($_SERVER['REQUEST_METHOD'] ?? '') === 'POST';

if ($aktion === 'liste') {
    antwort(['fotos' => is_file($liste) ? array_values(json_datei($liste)) : []]);
}

session_set_cookie_params([
    'httponly' => true,
    'samesite' => 'Strict',
    'secure'   => !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off',
    'path'     => '/',
]);
session_name('jubla_leiter');
session_start();
$angemeldet = !empty($_SESSION['leiter']);

if ($aktion === 'status') antwort(['angemeldet' => $angemeldet]);

// Alles ab hier ändert etwas: nur per POST von unserer eigenen Seite.
if (!$post || ($_SERVER['HTTP_X_JUBLA'] ?? '') !== '1') fehler('Nicht erlaubt.', 405);

if ($aktion === 'login') {
    if (!is_file($passwort)) fehler('Das Leiter-Passwort ist noch nicht eingerichtet.', 503);
    $wer = hash('sha256', $_SERVER['REMOTE_ADDR'] ?? '');
    $jetzt = time();
    $frisch = fn(array $alle) => array_filter(array_map(
        fn($zeiten) => array_values(array_filter($zeiten, fn($t) => $t > $jetzt - SPERRE_SEKUNDEN)), $alle));
    $versuche = $frisch(json_datei($sperren));
    if (count($versuche[$wer] ?? []) >= MAX_FEHLVERSUCHE) fehler('Zu viele Versuche. Probier es in 15 Minuten nochmals.', 429);

    $eingabe = (string) ($_POST['passwort'] ?? '');
    $gespeichert = trim((string) file_get_contents($passwort));
    $istHash = password_get_info($gespeichert)['algoName'] !== 'unknown';
    if (!$istHash && strlen($gespeichert) < 10) fehler('Das eingerichtete Passwort ist zu kurz (mind. 10 Zeichen).', 503);
    $richtig = $istHash ? password_verify($eingabe, $gespeichert) : hash_equals($gespeichert, $eingabe);

    if (!$richtig) {
        json_datei($sperren, function (array $alle) use ($frisch, $wer, $jetzt) {
            $alle = $frisch($alle);
            $alle[$wer][] = $jetzt;
            return $alle;
        });
        sleep(1);
        fehler('Falsches Passwort.', 401);
    }
    if (!$istHash) @file_put_contents($passwort, password_hash($eingabe, PASSWORD_DEFAULT), LOCK_EX);
    session_regenerate_id(true);
    $_SESSION['leiter'] = true;
    antwort(['angemeldet' => true]);
}

if ($aktion === 'logout') {
    $_SESSION = [];
    session_destroy();
    antwort(['angemeldet' => false]);
}

if (!$angemeldet) fehler('Bitte neu einloggen.', 401);

if ($aktion === 'hochladen') {
    $datei = $_FILES['foto'] ?? null;
    if (!$datei || $datei['error'] !== UPLOAD_ERR_OK) fehler('Das Foto ist nicht angekommen.');
    if ($datei['size'] > MAX_BYTES) fehler('Das Foto ist zu gross.');
    if (!function_exists('imagecreatefromstring')) fehler('Dem Server fehlt die Bildbearbeitung (GD).', 500);

    $info = @getimagesize($datei['tmp_name']);
    if (!$info || !in_array($info[2], [IMAGETYPE_JPEG, IMAGETYPE_PNG, IMAGETYPE_WEBP], true)) fehler('Nur JPG, PNG oder WebP.');
    [$b, $h] = $info;
    if ($b * $h > 30_000_000) fehler('Das Foto hat zu viele Bildpunkte.');
    $bild = @imagecreatefromstring((string) file_get_contents($datei['tmp_name']));
    if (!$bild) fehler('Das Foto ist beschädigt.');

    // Immer neu speichern: kleiner, und ohne Standort- oder Kameradaten
    $f = min(1, MAX_KANTE / max($b, $h));
    $nb = max(1, (int) round($b * $f));
    $nh = max(1, (int) round($h * $f));
    $neu = imagecreatetruecolor($nb, $nh);
    imagefill($neu, 0, 0, imagecolorallocate($neu, 255, 255, 255));
    imagecopyresampled($neu, $bild, 0, 0, 0, 0, $nb, $nh, $b, $h);

    if (!is_dir($ordner) && !mkdir($ordner, 0755, true)) fehler('Der Server kann nicht speichern.', 500);
    // im Upload-Ordner darf nie ein Programm laufen
    if (!is_file("$ordner/.htaccess")) {
        file_put_contents("$ordner/.htaccess", "<FilesMatch \"\\.(php|phtml|phar)$\">\n  Require all denied\n</FilesMatch>\n");
    }
    $name = date('Ymd') . '-' . bin2hex(random_bytes(8)) . '.jpg';
    if (!imagejpeg($neu, "$ordner/$name", 82)) fehler('Der Server kann nicht speichern.', 500);

    $titel = trim(preg_replace('/\s+/u', ' ', (string) ($_POST['titel'] ?? '')) ?? '');
    preg_match('/^.{0,60}/u', $titel, $kurz);
    $foto = ['datei' => $name, 'titel' => $kurz[0] ?? '', 'zeit' => time()];
    json_datei($liste, function (array $alle) use ($foto) { array_unshift($alle, $foto); return $alle; });
    antwort(['foto' => $foto]);
}

if ($aktion === 'loeschen') {
    $name = (string) ($_POST['datei'] ?? '');
    if (!preg_match('/^\d{8}-[0-9a-f]{16}\.jpg$/', $name)) fehler('Unbekanntes Foto.');
    // erst die Datei: klappt das nicht, bleibt das Foto in der Liste und man kann es nochmals versuchen
    if (is_file("$ordner/$name") && !unlink("$ordner/$name")) fehler('Das Foto liess sich nicht löschen.', 500);
    json_datei($liste, fn(array $alle) => array_values(array_filter($alle, fn($x) => $x['datei'] !== $name)));
    antwort(['ok' => true]);
}

fehler('Unbekannte Aktion.', 404);
