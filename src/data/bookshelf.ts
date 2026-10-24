// 书架数据配置
// 封面放在 public/images/story-cover/ 下，文件名即书名
export type BookStatus = "read" | "reading" | "dropped";

export type Book = {
	title: string;
	author: string;
	cover?: string; // 留空则显示书名首字占位图
	categories: string[]; // 分类标签，可多个，例如 ["玄幻", "克苏鲁"]
	status?: BookStatus; // 已读完 / 在读 / 弃坑
	rating?: number; // 0-10
	year?: string; // 大概哪一年看的
	note?: string; // 一句话回忆
	link?: string; // 阅读地址
};

// 数组顺序就是展示顺序，想置顶的放前面
export const bookshelfData: Book[] = [
	{
		title: "与公主互穿后，朕杀穿皇城登女帝",
		author: "吴一二",
		cover: "/images/story-cover/与公主互穿后，朕杀穿皇城登女帝.jpg",
		categories: ["穿越"],
	},
	{
		title: "丧尸专列",
		author: "北北北馥",
		cover: "/images/story-cover/丧尸专列.png",
		categories: ["末世"],
	},
	{
		title: "从前有座镇妖关",
		author: "你二家的猫",
		cover: "/images/story-cover/从前有座镇妖关.jpg",
		categories: ["玄幻"],
	},
	{
		title: "宗门收徒，我能看见属性词条",
		author: "长涂山的黄金兽",
		cover: "/images/story-cover/宗门收徒，我能看见属性词条.png",
		categories: ["仙侠"],
	},
	{
		title: "开学报到：我开了一架直升机",
		author: "白玉汤",
		cover: "/images/story-cover/开学报到：我开了一架直升机.jpg",
		categories: ["都市"],
	},
	{
		title: "我当国安那些年",
		author: "别慌我还能更",
		cover: "/images/story-cover/我当国安那些年.jpg",
		categories: ["都市"],
	},
	{
		title: "我想救个人，可她活在一千年前",
		author: "享个腿儿",
		cover: "/images/story-cover/我想救个人，可她活在一千年前.jpg",
		categories: ["穿越"],
	},
	{
		title: "我的房东是偶像歌手",
		author: "131313",
		cover: "/images/story-cover/我的房东是偶像歌手.jpg",
		categories: ["都市"],
	},
	{
		title: "机娘纪元：我的机娘都是世界级",
		author: "睡不醒的企鹅",
		cover: "/images/story-cover/机娘纪元：我的机娘都是世界级.jpg",
		categories: ["科幻"],
	},
	{
		title: "柯南世界里的失控玩家",
		author: "六月流萤",
		cover: "/images/story-cover/柯南世界里的失控玩家.png",
		categories: ["同人"],
	},
];
