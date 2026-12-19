// One entry per original certificate. The same work can win at multiple stages.
const ncda = 'NCDA 未来设计师·全国高校数字艺术设计大赛';
const orient = '东方设计奖·全国高校创新设计大赛';
const creative = '中国好创意暨全国数字艺术设计大赛';
const milan = '米兰设计周中国高校设计学科师生优秀作品展';

export const certificates = [
  { id: 'ncda-wash', work: '洗乐多', event: ncda, label: 'NCDA', prize: '全国总决赛一等奖' },
  { id: 'oda-airflick', work: 'AirFlick · 无感坐姿健康管家', event: orient, label: '东方设计奖', prize: '全国决赛二等奖' },
  { id: 'ncda-ruishou', work: 'RUISHOU', event: ncda, label: 'NCDA', prize: '全国总决赛三等奖' },
  { id: 'oda-garden', work: '心栖花园 · 逝宠纪念型疗愈服务系统', event: orient, label: '东方设计奖', prize: '全国决赛三等奖' },
  { id: 'trans-a', work: '启伴 · AI 辅助教育机器人', event: '亚洲 TRANS-A 设计创新奖', label: '亚洲 TRANS-A 设计创新奖', prize: '铜奖', year: 2025 },
  { id: 'ncda-js-wash', work: '洗乐多', event: ncda, label: 'NCDA', prize: '江苏赛区一等奖' },
  { id: 'ncda-js-ruishou', work: 'RUISHOU', event: ncda, label: 'NCDA', prize: '江苏赛区一等奖' },
  { id: 'ncda-js-airflick', work: 'AirFlick · 无感坐姿健康管家', event: ncda, label: 'NCDA', prize: '江苏赛区二等奖' },
  { id: 'ncda-js-mask', work: '铜仁傩面', event: ncda, label: 'NCDA', prize: '江苏赛区三等奖' },
  { id: 'ncda-js-watch', work: '食伴 · 饮食管理手环', event: ncda, label: 'NCDA', prize: '江苏赛区三等奖' },
  { id: 'creative-garden', work: '心栖花园 · 逝宠纪念型疗愈服务系统', event: creative, label: '中国好创意', prize: '江苏赛区二等奖' },
  { id: 'creative-coaster', work: '不焦虑盲盒杯垫', event: creative, label: '中国好创意', prize: '江苏赛区二等奖' },
  { id: 'creative-stamps', work: '十二经典瑞兽邮票文创设计', event: creative, label: '中国好创意', prize: '江苏赛区三等奖' },
  { id: 'milan-window', work: '窗景时序 · 一部苏州园林的节气视觉索引', event: milan, label: '米兰设计周', prize: '江苏赛区三等奖' },
  { id: 'milan-zodiac', work: '瑞兽十二辰', event: milan, label: '米兰设计周', prize: '江苏赛区三等奖' },
  { id: 'lanqiao', work: '寸心赴途 · 互动文旅智能设备', event: '第十七届蓝桥杯大赛 · 视觉艺术设计赛', label: '蓝桥杯', prize: '江苏赛区三等奖' },
].map(item => ({ year: 2026, ...item }));
