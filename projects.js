// 版本、大小、校验值和下载链接对应同一份安装包。
const projects = [
  {
    id: 'luodian',
    title: '落点',
    headline: '归档之后，找得到。',
    description: '给散在不同文件夹里的资料做一份台账，下次用到时能很快定位。',
    highlights: ['归档去向有记录', '按文件名或标签找', '翻查剪贴板历史'],
    platform: 'Windows',
    icon: 'luodian-icon.png',
    release: {
      version: '1.4.7',
      channel: 'stable',
      bytes: 42917503,
      sha256: '1f451d976784a3b3bd526f3a84fea39773f971695c9054e4c76da705a0a26d2e',
      cloudPending: true,
      downloads: {
        github: null,
        cloud: null,
      },
    },
  },
  {
    id: 'hirc',
    title: 'HiRC 桌面待办挂件',
    headline: '待办就放在桌面上。',
    description: '给每天用 Windows 办公、想顺手记下任务的人做的桌面挂件。',
    highlights: ['个人收藏，随手存', '云端存储，方便查阅', 'AI 辅助日报，提炼重点'],
    platform: 'Windows',
    icon: 'hirc-icon.png',
    release: {
      version: '2.0.0-beta15',
      channel: 'preview',
      bytes: 8256711,
      sha256: '2508566df597b67fd429f2c0573d6a934105ecfc320f2c92cd8ab926728dbda2',
      downloads: {
        github: null,
        cloud: null,
      },
    },
  },
  {
    id: 'family',
    title: '家了么',
    headline: '给家人留一张冰箱贴。',
    description: '给一起过日子的家人用，把互相提醒和商量家里的事放到一处。',
    highlights: ['给家人留冰箱贴', '安排一周菜谱', '约好家务分工'],
  },
  {
    id: 'study',
    title: '夏天的错题本',
    headline: '做错的题，留着再做一遍。',
    description: '给陪一年级孩子复习的家长用的 Windows 错题本，整理数学和语文错题。',
    highlights: ['在原卷上圈错题', '跨试卷找同类题', '认读和手写生字'],
    platform: 'Windows',
  },
];
