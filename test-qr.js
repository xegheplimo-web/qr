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

// Expected from vietnam-qr-pay library
function getExpected(bin, acc, amt) {
    const appId = '0010A000000727';
    const consumer = '00' + bin.length.toString().padStart(2,'0') + bin + '01' + acc.length.toString().padStart(2,'0') + acc;
    const cf = '01' + consumer.length.toString().padStart(2,'0') + consumer;
    const sf = '0208QRIBFTTA';
    const f38c = appId + cf + sf;
    const f38 = '38' + f38c.length.toString().padStart(2,'0') + f38c;
    let p = '000201' + (amt ? '010212' : '010211') + f38 + '5303704';
    if (amt) p += '54' + amt.toString().length.toString().padStart(2,'0') + amt;
    p += '5802VN';
    return p + '6304' + generateCRC(p + '6304');
}

// Your current implementation
function getYours(bin, acc, amt) {
    const appId = '00' + '10' + 'A000000727';
    const cc = '00' + bin.length.toString().padStart(2,'0') + bin + '01' + acc.length.toString().padStart(2,'0') + acc;
    const cf = '01' + cc.length.toString().padStart(2,'0') + cc;
    const sf = '02' + '08' + 'QRIBFTTA';
    const mai = appId + cf + sf;
    const ma = '38' + mai.length.toString().padStart(2,'0') + mai;
    let p = '000201' + (amt ? '010212' : '010211') + ma + '5303704';
    if (amt && parseInt(amt) > 0) {
        const as = amt.toString();
        p += '54' + as.length.toString().padStart(2,'0') + as;
    }
    p += '5802VN';
    return p + '6304' + generateCRC(p + '6304');
}

console.log('=== VIETQR FORMAT VERIFY ===\n');

const testCases = [
    { bin: '970416', acc: '123456789', amt: '10000', info: '' },
    { bin: '970436', acc: '123456789', amt: '', info: '' },
    { bin: '970407', acc: '123456789', amt: '5000000', info: 'Chuyen tien' }
];

let allMatch = true;

testCases.forEach((tc, i) => {
    const exp = getExpected(tc.bin, tc.acc, tc.amt, tc.info);
    const yours = getYours(tc.bin, tc.acc, tc.amt, tc.info);
    const match = exp === yours;
    if (!match) allMatch = false;

    console.log(`Test ${i+1}: BIN=${tc.bin}, ACC=${tc.acc}, AMT=${tc.amt || 'none'}`);
    console.log(`  Expected: ${exp}`);
    console.log(`  Yours   : ${yours}`);
    console.log(`  Match   : ${match ? 'YES' : 'NO'}`);
    console.log(`  Length  : ${exp.length} vs ${yours.length}`);
    console.log();
});

console.log('===========================');
console.log(allMatch ? 'ALL TESTS PASSED!' : 'SOME TESTS FAILED!');
