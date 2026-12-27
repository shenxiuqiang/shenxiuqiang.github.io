import type { Lang } from '../i18n/ui';

/**
 * 文章分类：每篇文章在 frontmatter 里声明一个 category。
 * 分类是互斥的主维度；同一主题的连续文章另外用 series 组织。
 */
export const CATEGORY_SLUGS = ['insight', 'product', 'guide', 'engineering'] as const;
export type CategorySlug = (typeof CATEGORY_SLUGS)[number];

export interface CategoryMeta {
	slug: CategorySlug;
	name: Record<Lang, string>;
	description: Record<Lang, string>;
}

export const CATEGORIES: CategoryMeta[] = [
	{
		slug: 'insight',
		name: { zh: '观察与思考', en: 'Essays & Insights' },
		description: {
			zh: '对技术趋势、产品设计和行业变化的观察与判断。',
			en: 'Observations and arguments on technology trends, product design, and where the industry is heading.',
		},
	},
	{
		slug: 'product',
		name: { zh: '产品与构想', en: 'Products & Concepts' },
		description: {
			zh: 'ArcBlock 生态里的产品设计、协议构想与项目文档。',
			en: 'Product designs, protocol concepts, and project documents from the ArcBlock ecosystem.',
		},
	},
	{
		slug: 'guide',
		name: { zh: '技术指南', en: 'Guides & Tutorials' },
		description: {
			zh: '从入门到实战的教程、指南和技术总览。',
			en: 'Hands-on guides, tutorials, and technical overviews.',
		},
	},
	{
		slug: 'engineering',
		name: { zh: '工程实践', en: 'Engineering' },
		description: {
			zh: '开发记录、架构拆解、工具与部署实践。',
			en: 'Development notes, architecture deep dives, tooling, and deployment write-ups.',
		},
	},
];

export function getCategoryMeta(slug: string): CategoryMeta | undefined {
	return CATEGORIES.find((category) => category.slug === slug);
}

/**
 * 系列：一组按阅读顺序排列的文章。文章在 frontmatter 里声明
 * series 与 seriesOrder，标题/描述统一维护在这里。
 */
export const SERIES_SLUGS = [
	'open-application-network',
	'dao-tooling',
	'arc-from-zero',
	'arcblock-hands-on',
	'didmail',
	'glofter',
	'openads',
	'decentralized-album',
	'infopoint',
] as const;
export type SeriesSlug = (typeof SERIES_SLUGS)[number];

export interface SeriesMeta {
	slug: SeriesSlug;
	name: Record<Lang, string>;
	description: Record<Lang, string>;
}

export const SERIES: SeriesMeta[] = [
	{
		slug: 'open-application-network',
		name: { zh: '开放应用网络', en: 'Open Application Network' },
		description: {
			zh: '从生态地图到 ArcShop、ArcStay、ArcRent、ArcPass 等应用节点：理解节点、Hub 与 Agent 如何组成开放商业网络。',
			en: 'From the ecosystem map to application nodes such as ArcShop, ArcStay, ArcRent, and ArcPass: how nodes, Hubs, and agents form an open commerce network.',
		},
	},
	{
		slug: 'dao-tooling',
		name: { zh: 'DAO 工具生态', en: 'DAO Tooling Ecosystem' },
		description: {
			zh: '围绕组织、协作、财库、治理与声誉的 19 个 DAO 工具，一套可组合的开放协作栈。',
			en: 'A composable open collaboration stack: 19 DAO tools across organization, collaboration, treasury, governance, and reputation.',
		},
	},
	{
		slug: 'arc-from-zero',
		name: { zh: 'ARC 从入门到实战', en: 'ARC: From Zero to Practice' },
		description: {
			zh: '围绕 Blocklet、AUP、AFS、Web Device、身份与 Agent Access 的一组入门与实战指南。',
			en: 'A practical introduction to Blocklets, AUP, AFS, Web Device, identity, and Agent Access.',
		},
	},
	{
		slug: 'arcblock-hands-on',
		name: { zh: 'ArcBlock 技术入门实践', en: 'ArcBlock Hands-On Labs' },
		description: {
			zh: '跟着做就能跑：从安装 arc、巡检 AFS、创建 Blocklet，到用 AUP / Web Device 出页面并让 Agent 通过 MCP 接入的 7 步动手实验。',
			en: 'Learn by doing: seven reproducible labs that take you from installing arc and inspecting AFS to running a Blocklet, building an AUP / Web Device page, and connecting an agent over MCP.',
		},
	},
	{
		slug: 'didmail',
		name: { zh: 'DIDMail', en: 'DIDMail' },
		description: {
			zh: 'DIDMail 的设计、白皮书、加密、身份与支付方案。',
			en: 'Design notes, whitepaper, encryption, identity, and payment design for DIDMail.',
		},
	},
	{
		slug: 'glofter',
		name: { zh: 'GLOFTER 摄影师网络', en: 'GLOFTER Photography Network' },
		description: {
			zh: '从去中心化摄影工作室到 AI 原生摄影师网络的构想与实践。',
			en: 'Concepts and notes on a decentralized, AI-native photography studio network.',
		},
	},
	{
		slug: 'openads',
		name: { zh: 'OpenAds 开放广告网络', en: 'OpenAds Network' },
		description: {
			zh: '把广告网络做成开放协议，让独立广告源与展示节点互联。',
			en: 'Turning ad networks into open protocols that connect independent ad sources and publishers.',
		},
	},
	{
		slug: 'decentralized-album',
		name: { zh: '去中心化相册', en: 'Decentralized Album' },
		description: {
			zh: '关于一个由用户掌握照片与关系的去中心化相册的想法、PRD 与开源提案。',
			en: 'Idea, PRD, and open-source proposal for a photo album that users truly own.',
		},
	},
	{
		slug: 'infopoint',
		name: { zh: 'InfoPoint', en: 'InfoPoint' },
		description: {
			zh: '面向 AI 原生时代的空间感知与语义检索基础设施。',
			en: 'Spatial awareness and semantic retrieval infrastructure for the AI-native era.',
		},
	},
];

export function getSeriesMeta(slug: string): SeriesMeta | undefined {
	return SERIES.find((series) => series.slug === slug);
}
