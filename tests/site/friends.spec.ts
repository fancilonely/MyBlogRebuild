import { expect, test } from "@playwright/test";

/**
 * 友链页功能锁定（pages/friends.astro -> organisms/FriendSection.svelte，client:visible）。
 *
 * 结构：PageHeader（h1）+ 搜索 + 分类 Chips 筛选 + 按分类分区（h2）的卡片网格。
 * - 默认状态：按 data/friends 的 friendsCategories 顺序分区渲染；
 * - 搜索或选中分类后：平铺结果，不再分区（分区让位于筛选结果）；
 * - 筛选状态同步 URL（?q= / ?tag=）。
 * 数据来自 src/data/friends.ts（getFriendsList 稳定顺序）。
 */

const FRIEND_COUNT = 24;
const CATEGORY_GROUPS = [
	{ name: "博客相关", count: 4 },
	{ name: "ACG导航", count: 1 },
	{ name: "Galgame", count: 4 },
	{ name: "动画", count: 4 },
	{ name: "AI", count: 3 },
	{ name: "杂七杂八", count: 4 },
	{ name: "实用工具", count: 4 },
];

test.describe("友链页", () => {
	test.beforeEach(async ({ page }) => {
		await page.goto("/friends/");
		await expect(page.locator(".friend-card")).toHaveCount(FRIEND_COUNT);
	});

	test("渲染友链卡片（整卡可点，标题 / 中文介绍 / 分类标签）", async ({
		page,
	}) => {
		const first = page.locator(".friend-card").first();
		await expect(first).toHaveAttribute("href", "https://shirone.mysqil.com/");
		await expect(first).toHaveAttribute("target", "_blank");
		await expect(first).toContainText("Shirone");
		await expect(first).toContainText(
			"基于 Fuwari 的博客主题，附带完整的使用文档。",
		);
		await expect(first.locator(".friend-card__tag").first()).toHaveText(
			"#博客相关",
		);
	});

	test("默认按分类分区渲染（顺序 / 标题 / 数量 / landmark）", async ({
		page,
	}) => {
		const groups = page.locator(".friend-section__group");
		await expect(groups).toHaveCount(CATEGORY_GROUPS.length);
		await expect(page.locator(".friend-section__group-title")).toHaveText(
			CATEGORY_GROUPS.map((group) => group.name),
		);
		for (const [index, group] of CATEGORY_GROUPS.entries()) {
			await expect(
				groups.nth(index).locator(".friend-card"),
			).toHaveCount(group.count);
			await expect(
				groups.nth(index).locator(".friend-section__group-count"),
			).toHaveText(`${group.count} 个友链`);
			await expect(
				page.getByRole("region", { name: group.name }),
			).toBeVisible();
		}
		// 分区模式下不出现平铺结果容器
		await expect(page.locator(".friend-section__results")).toHaveCount(0);
	});

	test("使用站点统一的友链视觉结构", async ({ page }) => {
		// PageHeader 封装的大标题（带装饰图标）
		await expect(page.locator(".page-header")).toHaveCount(1);
		await expect(page.locator(".page-header__title")).toHaveText("友链");
		await expect(page.locator(".page-header__icon svg")).toHaveCount(1);
		// PostCard 式箭头（chevron，hover 右滑）
		await expect(page.locator(".friend-card__arrow")).toHaveCount(FRIEND_COUNT);
		// 官方 Chips 原子（filter 形态）承担分类筛选，数量 = 分类数
		await expect(
			page.locator(".friend-section__chips .m3-chip--filter"),
		).toHaveCount(CATEGORY_GROUPS.length);
		// 换链说明为 PageHeader 副标题（指向「关于」页）
		await expect(page.locator(".page-header__subtitle")).toBeVisible();
		await expect(page.locator(".page-header__subtitle")).toContainText(
			"欢迎交换友链",
		);
	});

	test("筛选状态同步到 URL（?q= / ?tag=）", async ({ page }) => {
		await page.locator(".friend-section__search input").fill("Mizuki");
		await expect(page).toHaveURL(/[?&]q=Mizuki/);
		await page.getByRole("button", { name: "博客相关", exact: true }).click();
		// 中文分类在 URL 中按 UTF-8 编码写入
		await expect(page).toHaveURL(
			/[?&]tag=%E5%8D%9A%E5%AE%A2%E7%9B%B8%E5%85%B3/,
		);
		await page.locator(".friend-section__search input").fill("");
		await expect(page).toHaveURL(
			/[?&]tag=%E5%8D%9A%E5%AE%A2%E7%9B%B8%E5%85%B3/,
		);
	});

	test("单选分类筛选：平铺结果，再点取消恢复分区", async ({ page }) => {
		const blogFilter = page.getByRole("button", {
			name: "博客相关",
			exact: true,
		});
		await blogFilter.click();
		await expect(blogFilter).toHaveAttribute("aria-pressed", "true");
		await expect(page.locator(".friend-card")).toHaveCount(4);
		await expect(page.locator(".friend-section__group")).toHaveCount(0);
		await expect(page.locator(".friend-section__results")).toBeVisible();
		await expect(page.locator(".friend-card").first()).toContainText("Shirone");

		await blogFilter.click();
		await expect(page.locator(".friend-card")).toHaveCount(FRIEND_COUNT);
		await expect(page.locator(".friend-section__group")).toHaveCount(
			CATEGORY_GROUPS.length,
		);
		await expect(blogFilter).toHaveAttribute("aria-pressed", "false");
	});

	test("搜索过滤 + 空态", async ({ page }) => {
		await page.locator(".friend-section__search input").fill("Shirone");
		await expect(page.locator(".friend-card")).toHaveCount(1);
		await expect(page.locator(".friend-section__group")).toHaveCount(0);
		await page.locator(".friend-section__search input").fill("no such site");
		await expect(page.locator(".friend-section__empty")).toBeVisible();
	});
});

test.describe("友链页 Swup 导航", () => {
	test.use({ viewport: { width: 1280, height: 900 } });

	test("重复进入后保持组件样式和加载指示器居中", async ({ page }) => {
		await page.goto("/", { waitUntil: "networkidle" });

		for (let visit = 0; visit < 3; visit++) {
			await page.locator('#top-row a[href="/friends/"]').click();
			await expect(page).toHaveURL(/\/friends\/$/);
			const list = page.locator(".friend-section__list").first();
			await expect(page.locator(".friend-card")).toHaveCount(FRIEND_COUNT);
			await expect(list).toHaveCSS("display", "grid");
			await expect(list).toHaveCSS("gap", "16px");
			await expect(list).toHaveCSS(
				"grid-template-columns",
				/\d+(\.\d+)?px \d+(\.\d+)?px/,
			);

			const blogFilter = page.getByRole("button", {
				name: "博客相关",
				exact: true,
			});
			await blogFilter.click();
			const loading = page.locator(".friend-section__loading");
			const indicator = loading.locator(".m3-loading");
			await expect(loading).toBeVisible();
			await expect(indicator).toHaveCSS("width", "64px");
			await expect(indicator).toHaveCSS("height", "64px");
			const centers = await Promise.all([
				loading.boundingBox(),
				indicator.boundingBox(),
			]);
			expect(centers[0]).not.toBeNull();
			expect(centers[1]).not.toBeNull();
			expect(
				Math.abs(
					centers[0]!.x +
						centers[0]!.width / 2 -
						(centers[1]!.x + centers[1]!.width / 2),
				),
			).toBeLessThanOrEqual(1);

			await page.locator('#top-row a[data-nav-key="home"]').click();
			await expect(page).toHaveURL(/\/$/);
		}
	});
});
