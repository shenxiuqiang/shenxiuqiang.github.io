import QRCode from 'qrcode';
import { writeFile } from 'node:fs/promises';

const targets = [
	{ file: 'public/images/tip/qr-tip-zh.svg', value: 'https://shenxiuqiang.github.io/zh/tip/' },
	{ file: 'public/images/tip/qr-tip-en.svg', value: 'https://shenxiuqiang.github.io/en/tip/' },
	{ file: 'public/images/tip/qr-address.svg', value: '0x2B0512284Fd9B2582b704C00bc279741D98F3eE0' },
];

for (const { file, value } of targets) {
	const svg = await QRCode.toString(value, {
		type: 'svg',
		errorCorrectionLevel: 'M',
		margin: 3,
		width: 360,
		color: { dark: '#152119', light: '#fffcf5' },
	});
	await writeFile(file, svg, 'utf8');
	console.log(`${file} ← ${value}`);
}
