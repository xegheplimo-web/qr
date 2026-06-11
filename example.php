<?php
require_once __DIR__ . '/vendor/autoload.php';

use tttran\viet_qr_generator\Generator;

echo "🚀 Vietnam QR Generator - PHP\n\n";

// Example 1: Generate with amount
echo "📝 Example 1: Generate VietQR with amount\n";
$gen1 = Generator::create()
    ->bankId("VCB")
    ->accountNo("111111")
    ->amount(10000)
    ->info("toto")
    ->generate();
echo "✅ QR Text: " . $gen1 . "\n\n";

// Example 2: Generate permanent bank transfer
echo "📝 Example 2: Generate permanent bank transfer\n";
$gen2 = Generator::create()
    ->bankId("VCB")
    ->accountNo("111111")
    ->generate();
echo "✅ QR Text: " . $gen2 . "\n\n";

// Example 3: Generate base64 image
echo "📝 Example 3: Generate base64 image\n";
$gen3 = Generator::create()
    ->bankId("VCB")
    ->accountNo("111111")
    ->amount(10000)
    ->info("toto")
    ->returnText(false)
    ->generate();

$result = json_decode($gen3);
echo "✅ Base64 Image (first 100 chars): " . substr($result->data, 0, 100) . "...\n";
echo "📊 Full length: " . strlen($result->data) . " chars\n\n";

echo "🎉 Examples completed!\n";
