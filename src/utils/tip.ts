/** 打赏页共用信息。时间统一按北京时间计算，避免月初因访客所在时区不同而差一个月。 */

export const TIP_ADDRESS = '0x2B0512284Fd9B2582b704C00bc279741D98F3eE0';
export const TIP_SINCE = '2024-06';
export const TIP_ADDRESS_QR = '/images/tip/qr-address.svg';

/** 2024-06 到当前月份之间经过的整月数（按北京时间，2024 年 6 月记为第 0 个月）。 */
export function getUnemployedMonths(now = new Date()): number {
	const shanghaiNow = new Date(now.getTime() + 8 * 60 * 60 * 1000);
	const [startYear, startMonth] = TIP_SINCE.split('-').map(Number);
	const months =
		(shanghaiNow.getUTCFullYear() - startYear) * 12 + (shanghaiNow.getUTCMonth() + 1 - startMonth);
	return Math.max(0, months);
}
