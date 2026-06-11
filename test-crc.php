<?php
require 'vendor/autoload.php';

use tttran\viet_qr_generator\Generator;

// Test 1: Có info
$qr1 = Generator::create()
    ->bankId('ACB')
    ->accountNo('123456789')
    ->amount('10000')
    ->info('Chuyen tien')
    ->returnText(true)
    ->generate();
echo "=== Test 1: ACB + info ===\n";
$r1 = json_decode($qr1, true);
echo "Text: " . $r1['data'] . "\n";
echo "Length: " . strlen($r1['data']) . "\n\n";

// Test 2: Không info
$qr2 = Generator::create()
    ->bankId('ACB')
    ->accountNo('123456789')
    ->amount('10000')
    ->returnText(true)
    ->generate();
echo "=== Test 2: ACB, no info ===\n";
$r2 = json_decode($qr2, true);
echo "Text: " . $r2['data'] . "\n";
echo "Length: " . strlen($r2['data']) . "\n\n";

// Test 3: Không amount, không info
$qr3 = Generator::create()
    ->bankId('ACB')
    ->accountNo('123456789')
    ->returnText(true)
    ->generate();
echo "=== Test 3: ACB, no amount, no info ===\n";
$r3 = json_decode($qr3, true);
echo "Text: " . $r3['data'] . "\n";
echo "Length: " . strlen($r3['data']) . "\n";
