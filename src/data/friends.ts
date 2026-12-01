/**
 * 友情链接数据配置（结构与 Mizuki 同款，便于互相迁移）。
 * 用于管理友情链接页面的数据：src/pages/friends.astro → organisms/FriendSection。
 *
 * 约定：
 * - `tags` 的第一个值就是卡片所属的「分类」；分类的展示顺序由
 *   `friendsCategories` 决定（友链页按分类分区渲染，并保留搜索 / 标签筛选）；
 * - `imgurl` 留空时卡片回退为站点名首字的字母头像；需要站点图标时填入图片直链；
 * - `desc` 使用中文介绍，按站点实际用途撰写，避免空描述。
 *
 * 添加友链：在 friendsData 中追加一项；若引入新分类，同时补进 `friendsCategories`。
 */
export interface FriendItem {
	id: number;
	title: string;
	imgurl: string;
	desc: string;
	siteurl: string;
	tags: string[];
}

// 分类顺序：与友链整理表（friends.txt）的分组顺序一致，也决定页面分区顺序
export const friendsCategories: string[] = [
	"博客相关",
	"ACG导航",
	"Galgame",
	"动画",
	"AI",
	"杂七杂八",
	"实用工具",
];

// 友情链接数据（24 个站点，按分类顺序排列）
export const friendsData: FriendItem[] = [
	{
		id: 1,
		title: "Shirone",
		imgurl: "",
		desc: "基于 Fuwari 的博客主题，附带完整的使用文档。",
		siteurl: "https://shirone.mysqil.com/",
		tags: ["博客相关"],
	},
	{
		id: 2,
		title: "Mizuki",
		imgurl: "",
		desc: "另一款 Fuwari 系博客主题，提供文档与示例站。",
		siteurl: "https://mizuki.mysqil.com/",
		tags: ["博客相关"],
	},
	{
		id: 3,
		title: "Astro",
		imgurl: "",
		desc: "面向内容驱动网站的前端框架，本站的构建基础。",
		siteurl: "https://astro.build/",
		tags: ["博客相关"],
	},
	{
		id: 4,
		title: "Material Design 3",
		imgurl: "",
		desc: "Google Material Design 3 官方设计规范与组件指南。",
		siteurl: "https://m3.material.io/",
		tags: ["博客相关"],
	},
	{
		id: 5,
		title: "ACG Box",
		imgurl: "",
		desc: "二次元综合站点导航，收录动画、漫画、游戏与工具站。",
		siteurl: "https://www.acgbox.link/",
		tags: ["ACG导航"],
	},
	{
		id: 6,
		title: "鲲 Galgame",
		imgurl: "",
		desc: "鲲的 Galgame 资源站与社区，收录作品情报与讨论。",
		siteurl: "https://www.kungal.com/",
		tags: ["Galgame"],
	},
	{
		id: 7,
		title: "Steam Galgame",
		imgurl: "",
		desc: "Steam 平台 Galgame 资讯与汉化补丁整理。",
		siteurl: "https://steamgalgame.com/",
		tags: ["Galgame"],
	},
	{
		id: 8,
		title: "K. F. 绯月ScarletMoon",
		imgurl: "",
		desc: "讨论与分享的 Galgame 论坛。",
		siteurl: "https://bbs.99gal.com/index.php",
		tags: ["Galgame"],
	},
	{
		id: 9,
		title: "KeyFC",
		imgurl: "",
		desc: "Key 社同人论坛（Key Fans Club），作品讨论与资料汇总。",
		siteurl: "https://www.keyfc.net/bbs/",
		tags: ["Galgame"],
	},
	{
		id: 10,
		title: "巴哈姆特动画疯",
		imgurl: "",
		desc: "巴哈姆特旗下正版动画平台，可在线追番。",
		siteurl: "https://ani.gamer.com.tw/",
		tags: ["动画"],
	},
	{
		id: 11,
		title: "Bangumi 番组计划",
		imgurl: "",
		desc: "动画、书籍、游戏与音乐的作品评分与收藏管理。",
		siteurl: "https://bgm.tv/",
		tags: ["动画"],
	},
	{
		id: 12,
		title: "长门番堂",
		imgurl: "",
		desc: "新番放送时间表与番剧信息速查。",
		siteurl: "https://yuc.wiki/",
		tags: ["动画"],
	},
	{
		id: 13,
		title: "萌娘百科",
		imgurl: "",
		desc: "二次元向的中文百科，收录 ACGN 词条与梗文化资料。",
		siteurl: "https://zh.moegirl.org.cn",
		tags: ["动画"],
	},
	{
		id: 14,
		title: "Hugging Face",
		imgurl: "",
		desc: "开源 AI 模型、数据集与 Space 应用社区。",
		siteurl: "https://huggingface.co/",
		tags: ["AI"],
	},
	{
		id: 15,
		title: "Civitai",
		imgurl: "",
		desc: "AI 绘图模型与 LoRA 分享社区。",
		siteurl: "https://civitai.com",
		tags: ["AI"],
	},
	{
		id: 16,
		title: "雨兽 API",
		imgurl: "",
		desc: "第三方 AI 接口聚合站点。",
		siteurl: "https://api.yushou.xyz/",
		tags: ["AI"],
	},
	{
		id: 17,
		title: "NGA · 日本麻将教学合集",
		imgurl: "",
		desc: "NGA 论坛的日本麻将（立直麻将）教学与牌谱合集。",
		siteurl: "https://bbs.nga.cn/read.php?tid=22186130",
		tags: ["杂七杂八"],
	},
	{
		id: 18,
		title: "HLTV",
		imgurl: "",
		desc: "CS2 / CS 电竞赛事、战队排名与赛果数据。",
		siteurl: "https://www.hltv.org/",
		tags: ["杂七杂八"],
	},
	{
		id: 19,
		title: "力扣 LeetCode",
		imgurl: "",
		desc: "算法题库与面试刷题平台（中文站）。",
		siteurl: "https://leetcode.cn/",
		tags: ["杂七杂八"],
	},
	{
		id: 20,
		title: "中华诗歌库",
		imgurl: "",
		desc: "古典诗词与名句检索资料库。",
		siteurl: "https://www.shigeku.org/",
		tags: ["杂七杂八"],
	},
	{
		id: 21,
		title: "动漫生涯履历表",
		imgurl: "",
		desc: "生成「动画生涯个人喜好表」的在线工具。",
		siteurl: "https://lab.magiconch.com/anime-grid/",
		tags: ["实用工具"],
	},
	{
		id: 22,
		title: "ASCII 字符画转换",
		imgurl: "",
		desc: "把图片转换为 ASCII 字符画的在线工具。",
		siteurl: "https://tools.kalvinbg.cn/image/asciiPic",
		tags: ["实用工具"],
	},
	{
		id: 23,
		title: "Cobalt",
		imgurl: "",
		desc: "多平台视频与音频下载工具，支持 X（Twitter）等站点。",
		siteurl: "https://cobalt.tools/",
		tags: ["实用工具"],
	},
	{
		id: 24,
		title: "贴吧接口聚合",
		imgurl: "",
		desc: "百度贴吧相关接口的聚合与封装（aiotieba）。",
		siteurl: "https://aiotieba.cc/",
		tags: ["实用工具"],
	},
];

// 获取所有友情链接数据（稳定顺序，测试可复现）
export function getFriendsList(): FriendItem[] {
	return friendsData;
}

// 获取随机排序的友情链接数据（避免固定排序，按需使用）
export function getShuffledFriendsList(): FriendItem[] {
	const shuffled = [...friendsData];
	for (let i = shuffled.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
	}
	return shuffled;
}

