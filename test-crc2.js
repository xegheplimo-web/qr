function generateCRC(str) {
    let crc = 0xFFFF;
    for (let i = 0; i < str.length; i++) {
        crc ^= str.charCodeAt(i) << 8;
        for (let j = 0; j < 8; j++) {
            crc = (crc & 0x8000) ? ((crc << 1) ^ 0x1021) : (crc << 1);
            crc &= 0xFFFF;
        }
    }
    return crc.toString(16).toUpperCase().padStart(4, '0');
}

function buildVietQR_PHP_Style(bankBin, accountNo, amount, info) {
    const appId = '00' + '10' + 'A000000727';
    const consumerContent =
        '00' + bankBin.length.toString().padStart(2, '0') + bankBin +
        '01' + accountNo.length.toString().padStart(2, '0') + accountNo;
    const consumerField = '01' + consumerContent.length.toString().padStart(2, '0') + consumerContent;
    const serviceField = '02' + '08' + 'QRIBFTTA';
    const merchantAccInfo = appId + consumerField + serviceField;
    const merchantAcc = '38' + merchantAccInfo.length.toString().padStart(2, '0') + merchantAccInfo;

    // PHP uses 'info' to determine dynamic vs static, NOT 'amount'
    let payload = '000201';
    payload += info ? '010212' : '010211';
    payload += merchantAcc;
    payload += '5303704';
    if (amount && parseInt(amount) > 0) {
        const amtStr = amount.toString();
        payload += '54' + amtStr.length.toString().padStart(2, '0') + amtStr;
    }
    payload += '5802VN';
    if (info && info.length > 0) {
        const purposeField = '08' + info.length.toString().padStart(2, '0') + info;
        const addDataLen = purposeField.length.toString().padStart(2, '0');
        payload += '62' + addDataLen + purposeField;
    }
    const crc = generateCRC(payload + '6304');
    return payload + '6304' + crc;
}

console.log('=== Test vs PHP Output ===\n');

// Test 2: ACB, amount=10000, no info
const t2 = buildVietQR_PHP_Style('970416', '123456789', '10000', '');
const php2 = '00020101021138530010A0000007270123000697041601091234567890208QRIBFTTA53037045405100005802VN6304DEBC';
console.log('Test 2 (ACB, amount, no info):');
console.log('  PHP:    ', php2);
console.log('  JS:     ', t2);
console.log('  Match:  ', t2 === php2 ? 'YES' : 'NO');
console.log('  CRC PHP:', php2.slice(-4));
console.log('  CRC JS: ', t2.slice(-4));

// Test 3: ACB, no amount, no info
const t3 = buildVietQR_PHP_Style('970416', '123456789', '', '');
const php3 = '00020101021138530010A0000007270123000697041601091234567890208QRIBFTTA53037045802VN6304DCE8';
console.log('\nTest 3 (ACB, no amount, no info):');
console.log('  PHP:    ', php3);
console.log('  JS:     ', t3);
console.log('  Match:  ', t3 === php3 ? 'YES' : 'NO');
console.log('  CRC PHP:', php3.slice(-4));
console.log('  CRC JS: ', t3.slice(-4));

// Test 1: ACB, amount=10000, info='Chuyen tien'
const t1 = buildVietQR_PHP_Style('970416', '123456789', '10000', 'Chuyen tien');
const php1 = '00020101021238530010A0000007270123000697041601091234567890208QRIBFTTA53037045405100005802VN62150811Chuyen tien6304BC35';
console.log('\nTest 1 (ACB, amount, info):');
console.log('  PHP:    ', php1);
console.log('  JS:     ', t1);
console.log('  Match:  ', t1 === php1 ? 'YES' : 'NO');
console.log('  CRC PHP:', php1.slice(-4));
console.log('  CRC JS: ', t1.slice(-4));
