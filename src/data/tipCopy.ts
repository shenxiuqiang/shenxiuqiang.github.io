import type { Lang } from '../i18n/ui';

export interface TipCopy {
	metaTitle: string;
	metaDescription: string;
	heroKicker: string;
	heroNumber: string;
	titleLead: string;
	titleMain: string;
	ask: string;
	askAside: string;
	/** 头图里的短诗；每一项是一行，一行中可以有几段不同颜色的文字。 */
	poemLines: Array<Array<{ text: string; accent?: 'winter' | 'spring' }>>;
	poemFoot: string;
	heroQrLabel: string;
	heroQrTitle: string;
	heroQrHint: string;
	scrollHint: string;
	confessionChapter: string;
	confessionLead: string;
	confessionBefore: string;
	confessionUnit: string;
	confessionAfter: string;
	confessionMonthCaption: string;
	confessionNow: string[];
	confessionAside: string;
	confessionNote: string;
	tipChapter: string;
	tipEyebrow: string;
	tipTitleLead: string;
	tipTitleMain: string;
	tipBody: string;
	tipQuoteFoot: string;
	addressLabel: string;
	addressType: string;
	addressQrAlt: string;
	addressQrCaption: string;
	addressCopy: string;
	addressCopied: string;
	addressCopyError: string;
	addressTags: string[];
	addressNote: string[];
	addressSafety: string;
	shareChapter: string;
	shareEyebrow: string;
	shareSloganTop: string;
	shareSloganBottom: string;
	shareJoke: string;
	shareIntro: string;
	sharePreviewLabel: string;
	shareCopyTemplate: string;
	shareX: string;
	shareCopy: string;
	shareCopied: string;
	shareCopyError: string;
	savePoster: string;
	shareFootnote: string;
	pageFootnote: string;
	backToWriting: string;
	heroImageAlt: string;
	heroImage: string;
	heroQr: string;
	addressQr: string;
}

const zh: TipCopy = {
	metaTitle: '我是一个网络乞丐，请求打赏',
	metaDescription:
		'2024 年 6 月辞职，现在用 AI 写写文章，希望对你有所帮助。风雪盼春归，花开迎富贵。随喜打赏，特别想要 ABT。',
	heroKicker: '一封不太体面的公开信',
	heroNumber: 'NO. 01 / 2024—',
	titleLead: '我是一个',
	titleMain: '网络乞丐',
	ask: '请求打赏',
	askAside: '金额随意，心意无价',
	poemLines: [
		[{ text: '风雪', accent: 'winter' }, { text: '盼春归，' }],
		[{ text: '花开', accent: 'spring' }, { text: '迎富贵。' }],
	],
	poemFoot: '雪会停，花会开。先把日子过下去。',
	heroQrLabel: '打赏入口',
	heroQrTitle: '扫码，去我的打赏页',
	heroQrHint: '可复制 · 可转发',
	scrollHint: '往下看，一个很坦诚的讨饭故事',
	confessionChapter: '现状',
	confessionLead: '2024 年 6 月，我辞了职。',
	confessionBefore: '到现在，我已经',
	confessionUnit: '个月',
	confessionAfter: '没有工作了',
	confessionMonthCaption: '一个还在继续的数字',
	confessionNow: ['现在用 AI 写写文章，', '希望对你有所帮助。'],
	confessionAside: '没有反转，也没有励志故事。就是还在写，也还在等。',
	confessionNote: '如果这些文章替你省下了一点时间，下面这碗饭，就算我讨得有点道理。',
	tipChapter: '特别提示',
	tipEyebrow: '打赏偏好 / THE ASK',
	tipTitleLead: '特别提示：',
	tipTitleMain: '我想要 ABT。',
	tipBody: '不推荐你买什么，也不预测哪一天。只是如果恰好要打赏，我偏爱 ABT。',
	tipQuoteFoot: '其余的话，留给时间。',
	addressLabel: '打赏地址',
	addressType: 'ERC-20 · ABT',
	addressQrAlt: '打赏地址 0x2B0512284Fd9B2582b704C00bc279741D98F3eE0 的二维码',
	addressQrCaption: '扫地址二维码，或在钱包里粘贴地址',
	addressCopy: '复制地址',
	addressCopied: '已复制 ✓',
	addressCopyError: '复制失败，请手动选择地址',
	addressTags: ['ERC-20', 'ABT', 'DID:abt', '原生币'],
	addressNote: ['可接收 ERC-20 / ABT', '（也是 DID:abt 地址）原生币'],
	addressSafety: '转账前请核对地址、币种和网络。链上转账不可撤销，请只打赏你输得起的金额。',
	shareChapter: '把春天传下去',
	shareEyebrow: '转发邀请 / PASS IT ON',
	shareSloganTop: '请打赏转发，',
	shareSloganBottom: '你将变得富有。',
	shareJoke: '乞丐的嘴，图个吉利；春天的事，交给春天。',
	shareIntro: '如果你也觉得这场雪该化了，把这张「讨饭告示」传给下一个人。',
	sharePreviewLabel: '分享文案 / 预览',
	shareCopyTemplate:
		'我已经 {months} 个月没有工作了。我是 2024 年 6 月辞职的，现在用 AI 写写文章，希望对你有所帮助。请打赏转发，你将变得富有。',
	shareX: '分享到 X',
	shareCopy: '复制分享文案',
	shareCopied: '分享文案已复制 ✓',
	shareCopyError: '复制失败，请手动选择文案',
	savePoster: '保存分享图',
	shareFootnote: '「你将变得富有」是讨喜的吉祥话，不是收益承诺。',
	pageFootnote: '个人打赏页 · 非 ArcBlock 官方页面 · 数字资产有风险，请量力而行。',
	backToWriting: '去看文章',
	heroImageAlt: '我是一个网络乞丐，请求打赏。风雪盼春归，花开迎富贵。右侧是打赏页二维码。',
	heroImage: '/images/tip/og-tip-zh.png',
	heroQr: '/images/tip/qr-tip-zh.svg',
	addressQr: '/images/tip/qr-address.svg',
};

const en: TipCopy = {
	metaTitle: "I'm an internet beggar. Please tip me.",
	metaDescription:
		'I left my job in June 2024. Now I write articles with AI and hope they help you. Through wind and snow, I wait for spring. Tips welcome — ABT especially.',
	heroKicker: 'An honest public letter',
	heroNumber: 'NO. 01 / 2024—',
	titleLead: "I'm an internet",
	titleMain: 'beggar',
	ask: 'Please tip me',
	askAside: 'Any amount. Every bit counts.',
	poemLines: [
		[{ text: 'Through wind and snow, I wait for spring;' }],
		[{ text: 'When blossoms wake, fortune comes.' }],
	],
	poemFoot: 'The snow will stop. The flowers will bloom. First, let’s get through the days.',
	heroQrLabel: 'Tip jar',
	heroQrTitle: 'Scan to visit my tip page',
	heroQrHint: 'Copy it · Pass it on',
	scrollHint: 'Keep reading for a very honest begging story',
	confessionChapter: 'The truth',
	confessionLead: 'In June 2024, I quit my job.',
	confessionBefore: "Since then, I've been out of work for",
	confessionUnit: 'months',
	confessionAfter: '',
	confessionMonthCaption: 'A number that keeps counting',
	confessionNow: ['Now I write articles with AI.', 'I hope they help you.'],
	confessionAside: 'No plot twist. No hustle story. I’m still writing, and still waiting.',
	confessionNote: 'If these articles saved you some time, then this bowl of rice has been well earned.',
	tipChapter: 'The special request',
	tipEyebrow: 'Tip preference / THE ASK',
	tipTitleLead: 'A special request:',
	tipTitleMain: 'I want ABT.',
	tipBody: 'I’m not recommending what to buy, or predicting the day. If you happen to tip, though, ABT is what I’d love.',
	tipQuoteFoot: 'The rest, I’ll leave to time.',
	addressLabel: 'Tip address',
	addressType: 'ERC-20 · ABT',
	addressQrAlt: 'QR code for tip address 0x2B0512284Fd9B2582b704C00bc279741D98F3eE0',
	addressQrCaption: 'Scan the address QR, or paste it into your wallet',
	addressCopy: 'Copy address',
	addressCopied: 'Copied ✓',
	addressCopyError: 'Copy failed. Please select the address manually.',
	addressTags: ['ERC-20', 'ABT', 'DID:abt', 'Native coin'],
	addressNote: ['Accepts ERC-20 / ABT', '(also a DID:abt address) and native coin.'],
	addressSafety: 'Check the address, token, and network before sending. On-chain transfers are irreversible — only tip what you can afford to lose.',
	shareChapter: 'Pass the spring along',
	shareEyebrow: 'Your turn / PASS IT ON',
	shareSloganTop: 'Tip and share,',
	shareSloganBottom: 'and you will become rich.',
	shareJoke: 'A beggar’s blessing. A little luck. And spring will take care of the rest.',
	shareIntro: 'If you think this snow has stayed long enough, pass this notice to the next person.',
	sharePreviewLabel: 'Share text / preview',
	shareCopyTemplate:
		"I've been out of work for {months} months. I left my job in June 2024, and now I write articles with AI—I hope they help you. Tip and share, and you will become rich.",
	shareX: 'Share on X',
	shareCopy: 'Copy share text',
	shareCopied: 'Share text copied ✓',
	shareCopyError: 'Copy failed. Please select the text manually.',
	savePoster: 'Save share image',
	shareFootnote: '“You will become rich” is a lucky phrase, not a promise of returns.',
	pageFootnote: 'Personal tip page · Not an official ArcBlock page · Digital assets carry risk. Give only what you can.',
	backToWriting: 'Read the articles',
	heroImageAlt:
		'I am an internet beggar asking for tips. Through wind and snow I wait for spring; when blossoms wake, fortune comes. The tip page QR code is on the right.',
	heroImage: '/images/tip/og-tip-en.png',
	heroQr: '/images/tip/qr-tip-en.svg',
	addressQr: '/images/tip/qr-address.svg',
};

export const tipCopy: Record<Lang, TipCopy> = { zh, en };
