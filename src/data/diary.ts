// 日记数据配置
// 用于管理日记页面的数据

export interface DiaryItem {
  id: number;
  content: string;
  date: string;
  images?: string[];
  location?: string;
  mood?: string;
  tags?: string[];
}

// 示例日记数据
const diaryData: DiaryItem[] = [
  {
    id: 1,
    content: "我会保持记日记的习惯吗？我也不知道",
    date: "2026-05-26T22:53:00Z",
  },
  {
    id: 2,
    content:
      "要下雨又没有下雨 今天是下定决心学习的不知道多少天，但是我好像坚持超过了一个星期以上，这应该是一个好兆头吧。也有几天没有打开我的小说了。说实话，我自己也不知道我自己能不能考上，今年做了太多做了一半就预感失败的事情了。找实习，面试，还是擦边推免，以至于两个月后的考研。我没有信心能考上，我在半个月前甚至什么都不想干，我想放弃了，我觉得我做啥都做不成。不过我现在也很洒脱了，我给我现在的状态取了一个名字：充满信心地去送死。就算干不成，也尽力朝这个方向走一步吧。不在意所谓同学朋友的眼光，尽力干一次，本来想说干不成的话我要怎么做的。其实我也没想好，我想说的是再来一次，但是我希望，我许愿自己一次就能上",
    date: "2026-10-05",
  },
];

// 获取日记统计数据
export const getDiaryStats = () => {
  const total = diaryData.length;
  const hasImages = diaryData.filter((item) => item.images && item.images.length > 0).length;
  const hasLocation = diaryData.filter((item) => item.location).length;
  const hasMood = diaryData.filter((item) => item.mood).length;

  return {
    total,
    hasImages,
    hasLocation,
    hasMood,
    imagePercentage: Math.round((hasImages / total) * 100),
    locationPercentage: Math.round((hasLocation / total) * 100),
    moodPercentage: Math.round((hasMood / total) * 100),
  };
};

// 获取日记列表（按时间倒序）
export const getDiaryList = (limit?: number) => {
  const sortedData = diaryData.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );

  if (limit && limit > 0) {
    return sortedData.slice(0, limit);
  }

  return sortedData;
};

// 获取最新的日记
export const getLatestDiary = () => {
  return getDiaryList(1)[0];
};

// 根据ID获取日记
export const getDiaryById = (id: number) => {
  return diaryData.find((item) => item.id === id);
};

// 获取包含图片的日记
export const getDiaryWithImages = () => {
  return diaryData.filter((item) => item.images && item.images.length > 0);
};

// 根据标签筛选日记
export const getDiaryByTag = (tag: string) => {
  return diaryData
    .filter((item) => item.tags?.includes(tag))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

// 获取所有标签
export const getAllTags = () => {
  const tags = new Set<string>();
  diaryData.forEach((item) => {
    if (item.tags) {
      item.tags.forEach((tag) => tags.add(tag));
    }
  });
  return Array.from(tags).sort();
};

export default diaryData;
