// Tarot cards dataset containing 78 cards (22 Major Arcana + 56 Minor Arcana)

export const getEnglishCardName = (name) => {
  const majorEN = [
    'The Fool', 'The Magician', 'The High Priestess', 'The Empress', 'The Emperor', 
    'The Hierophant', 'The Lovers', 'The Chariot', 'Strength', 'The Hermit', 
    'Wheel of Fortune', 'Justice', 'The Hanged Man', 'Death', 'Temperance', 
    'The Devil', 'The Tower', 'The Star', 'The Moon', 'The Sun', 'Judgement', 'The World'
  ];
  const majorCN = [
    '愚人', '魔术师', '女祭司', '皇后', '皇帝', '教皇', '恋人', '战车', 
    '力量', '隐士', '命运之轮', '正义', '倒吊人', '死神', '节制', '恶魔', 
    '塔', '星星', '月亮', '太阳', '审判', '世界'
  ];
  const majorIdx = majorCN.indexOf(name);
  if (majorIdx !== -1) return majorEN[majorIdx];

  const suits = {
    '权杖': 'Wands',
    '圣杯': 'Cups',
    '宝剑': 'Swords',
    '星币': 'Pentacles'
  };
  const numbers = {
    '一': 'Ace', '二': 'Two', '三': 'Three', '四': 'Four', '五': 'Five', 
    '六': 'Six', '七': 'Seven', '八': 'Eight', '九': 'Nine', '十': 'Ten',
    '1': 'Ace', '2': 'Two', '3': 'Three', '4': 'Four', '5': 'Five',
    '6': 'Six', '7': 'Seven', '8': 'Eight', '9': 'Nine', '10': 'Ten'
  };
  const courts = {
    '侍从': 'Page', '骑士': 'Knight', '王后': 'Queen', '国王': 'King'
  };

  for (const suitCN in suits) {
    if (name.startsWith(suitCN)) {
      const remainder = name.substring(suitCN.length);
      const suitEN = suits[suitCN];
      if (numbers[remainder]) return `${numbers[remainder]} of ${suitEN}`;
      if (courts[remainder]) return `${courts[remainder]} of ${suitEN}`;
    }
  }
  return name;
};

export const keywordTranslations = {
  '出发': 'Beginning', '冒险': 'Adventure', '纯真': 'Innocence', '潜能': 'Potential',
  '创造力': 'Creativity', '专注': 'Focus', '行动': 'Action', '掌控': 'Control',
  '直觉': 'Intuition', '潜意识': 'Subconscious', '静止': 'Stillness', '智慧': 'Wisdom',
  '丰收': 'Abundance', '母性': 'Motherhood', '自然': 'Nature', '热情': 'Passion',
  '权力': 'Power', '秩序': 'Order', '理性': 'Reason', '稳固': 'Stability',
  '传统': 'Tradition', '精神引领': 'Guidance', '体制': 'Institutions', '信仰': 'Belief',
  '选择': 'Choice', '和谐': 'Harmony', '结合': 'Union', '价值观': 'Values',
  '意志': 'Willpower', '胜利': 'Victory', '控制': 'Control', '冲锋': 'Drive',
  '力量': 'Strength', '勇气': 'Courage', '宽容': 'Patience', '自律': 'Discipline',
  '内省': 'Introspection', '孤独': 'Solitude', '寻求真理': 'Truth Seeking', '静思': 'Reflection',
  '命运': 'Destiny', '转变': 'Change', '契机': 'Opportunity', '轮回': 'Cycles',
  '公正': 'Justice', '决断': 'Decision', '因果': 'Karma', '诚实': 'Honesty',
  '牺牲': 'Sacrifice', '顺从': 'Surrender', '换个角度': 'New Perspective', '等待': 'Waiting',
  '终结': 'Endings', '转化': 'Transition', '新生': 'Rebirth', '破旧立新': 'Renewal',
  '平衡': 'Balance', '调和': 'Harmony', '净化': 'Purification', '协作': 'Cooperation',
  '诱惑': 'Temptation', '束缚': 'Bondage', '欲望': 'Materialism', '物质沉迷': 'Addiction',
  '剧变': 'Upheaval', '崩塌': 'Collapse', '启示': 'Revelation', '觉醒': 'Awakening',
  '希望': 'Hope', '灵感': 'Inspiration', '信心': 'Faith', '宁静': 'Serenity',
  '不安': 'Anxiety', '幻想': 'Illusion', '迷茫': 'Confusion',
  '活力': 'Vitality', '成功': 'Success', '荣耀': 'Glory', '快乐': 'Joy',
  '清算': 'Reckoning', '召唤': 'Calling', '因果救赎': 'Absolution',
  '圆满': 'Completion', '整合': 'Integration', '旅程终点': 'End of Journey',
  '学习': 'Study', '消息': 'Message', '好奇心': 'Curiosity', '开始': 'Beginning',
  '冲刺': 'Sprint', '行动力': 'Execution', '寻找': 'Search',
  '成熟': 'Maturity', '关怀': 'Nurture', '包容': 'Empathy',
  '领袖': 'Leader', '经验': 'Experience', '权威': 'Authority',
  '爱': 'Love', '关系': 'Relationship', '冲突': 'Conflict', '理智': 'Intellect',
  '思维': 'Mind', '决策': 'Decision', '挑战': 'Challenge', '能量': 'Energy',
  '财务': 'Finance', '务实': 'Practicality'
};

const majorNames = [
  '愚人', '魔术师', '女祭司', '皇后', '皇帝', '教皇', '恋人', '战车', 
  '力量', '隐士', '命运之轮', '正义', '倒吊人', '死神', '节制', '恶魔', 
  '塔', '星星', '月亮', '太阳', '审判', '世界'
];

const suitNames = {
  wands: '权杖',
  cups: '圣杯',
  swords: '宝剑',
  pentacles: '星币'
};

const numberNames = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];
const courtNames = ['侍从', '骑士', '王后', '国王'];

// Helper to generate major cards
const majorArcana = majorNames.map((name, index) => {
  const keywordsList = [
    ['出发', '冒险', '纯真', '潜能'],
    ['创造力', '专注', '行动', '掌控'],
    ['直觉', '潜意识', '静止', '智慧'],
    ['丰收', '母性', '自然', '热情'],
    ['权力', '秩序', '理性', '稳固'],
    ['传统', '精神引领', '体制', '信仰'],
    ['选择', '和谐', '结合', '价值观'],
    ['意志', '胜利', '控制', '冲锋'],
    ['力量', '勇气', '宽容', '自律'],
    ['内省', '孤独', '寻求真理', '静思'],
    ['命运', '转变', '契机', '轮回'],
    ['公正', '决断', '因果', '诚实'],
    ['牺牲', '顺从', '换个角度', '等待'],
    ['终结', '转化', '新生', '破旧立新'],
    ['平衡', '调和', '净化', '协作'],
    ['诱惑', '束缚', '欲望', '物质沉迷'],
    ['剧变', '崩塌', '启示', '觉醒'],
    ['希望', '灵感', '信心', '宁静'],
    ['不安', '幻想', '潜意识', '迷茫'],
    ['活力', '成功', '荣耀', '快乐'],
    ['清算', '召唤', '觉醒', '因果救赎'],
    ['圆满', '成功', '整合', '旅程终点']
  ];

  const enName = getEnglishCardName(name);

  return {
    id: `major_${index}`,
    suit: 'major',
    name: name,
    image: `/public/塔罗牌面/${index}${name}.png`,
    displayImage: `/塔罗牌面/${index}${name}.png`,
    keywords: keywordsList[index] || ['神秘', '未知'],
    upright: `代表着在${name}牌面中展现的核心能量：遵循正面、建设性的指引，顺应命运的变化。`,
    reversed: `代表着${name}能量的过度或缺失：需要注意逆位所带来的警示，调整心态面对挑战。`,
    uprightEN: `Represents the core energy shown in ${enName}: following positive, constructive guidance and adapting to the flow of destiny.`,
    reversedEN: `Represents the excess or block of ${enName} energy: take note of the warnings of the reversal and adjust your mindset to face challenges.`
  };
});

// Helpers to generate minor cards
const generateSuit = (suitKey) => {
  const list = [];
  const suitCN = suitNames[suitKey];
  const suitEN = suitKey.charAt(0).toUpperCase() + suitKey.slice(1);

  // Number cards (1-10)
  for (let i = 1; i <= 10; i++) {
    const cardName = `${suitCN}${numberNames[i - 1]}`;
    const fileName = `${suitCN}${i}`;
    let keywords = [];
    let upright = '';
    let reversed = '';
    let uprightEN = '';
    let reversedEN = '';

    if (suitKey === 'wands') {
      keywords = ['行动', '创造', '能量', '挑战'];
      upright = `代表火元素的行进阶段：充满热情与干劲，积极面对当前的任务或挑战。`;
      reversed = `代表能量受阻或过度消耗：行动力下降，计划可能面临延迟，需注意休息。`;
      uprightEN = `Represents the Fire element: filled with passion and drive, actively facing current tasks or challenges.`;
      reversedEN = `Represents blocked energy or exhaustion: decreased motivation, potential delays in plans, rest is recommended.`;
    } else if (suitKey === 'cups') {
      keywords = ['情感', '关系', '直觉', '爱'];
      upright = `代表水元素的情感流动：人际关系和谐，感性丰富，充满同理心与爱意。`;
      reversed = `代表情感压抑或关系失衡：情绪波动，沟通出现隔阂，可能感到孤立。`;
      uprightEN = `Represents the Water element: harmonious relationships, rich sensitivity, filled with empathy and love.`;
      reversedEN = `Represents emotional suppression or relationship imbalance: mood swings, communication gaps, feeling isolated.`;
    } else if (suitKey === 'swords') {
      keywords = ['思维', '决策', '冲突', '理智'];
      upright = `代表风元素的思想与决策：理智清醒，决断力强，能从复杂局势中理出头绪。`;
      reversed = `代表思维混乱或言语伤害：冲突升级，决策失误，或因过度思考而焦虑。`;
      uprightEN = `Represents the Air element: rational, clear-minded, strong decision-making, able to untangle complex situations.`;
      reversedEN = `Represents mental confusion or hurtful words: escalating conflicts, poor decisions, or anxiety due to overthinking.`;
    } else {
      keywords = ['物质', '财务', '稳定', '务实'];
      upright = `代表土元素的物质积淀：财务状况稳定，务实耕耘，项目正稳步获得回报。`;
      reversed = `代表物质流失或过度贪婪：财务面临风险，项目进展缓慢，需审视实际付出。`;
      uprightEN = `Represents the Earth element: stable financial status, practical efforts, and projects steadily gaining returns.`;
      reversedEN = `Represents loss of assets or excess greed: financial risks, slow progress, need to review actual input.`;
    }

    list.push({
      id: `${suitKey}_${i}`,
      suit: suitKey,
      name: cardName,
      image: `/public/塔罗牌面/${fileName}.png`,
      displayImage: `/塔罗牌面/${fileName}.png`,
      keywords,
      upright,
      reversed,
      uprightEN,
      reversedEN
    });
  }

  // Court cards
  courtNames.forEach((court) => {
    const cardName = `${suitCN}${court}`;
    const fileName = `${suitCN}${court}`;
    
    const courtsMap = { '侍从': 'Page', '骑士': 'Knight', '王后': 'Queen', '国王': 'King' };
    const courtEN = courtsMap[court];
    
    let keywords = [];
    if (court === '侍从') keywords = ['学习', '消息', '好奇心', '开始'];
    else if (court === '骑士') keywords = ['冲刺', '行动力', '寻找', '专注'];
    else if (court === '王后') keywords = ['成熟', '关怀', '包容', '直觉'];
    else keywords = ['掌控', '领袖', '经验', '权威'];

    list.push({
      id: `${suitKey}_${court}`,
      suit: suitKey,
      name: cardName,
      image: `/public/塔罗牌面/${fileName}.png`,
      displayImage: `/塔罗牌面/${fileName}.png`,
      keywords,
      upright: `代表${suitCN}牌组中${court}角色的精髓：体现了出色的专业性、稳健的阶段控制与行事智慧。`,
      reversed: `代表${suitCN}能量在此阶段的扭曲：注意人际隔阂、行动失焦或对权力的盲目滥用。`,
      uprightEN: `Represents the essence of the ${courtEN} of ${suitEN}: embodying excellent professionalism, steady control, and execution wisdom.`,
      reversedEN: `Represents the distortion of ${suitEN} energy at this stage: note interpersonal gaps, loss of action focus, or blind abuse of power.`
    });
  });

  return list;
};

const wandsSuit = generateSuit('wands');
const cupsSuit = generateSuit('cups');
const swordsSuit = generateSuit('swords');
const pentaclesSuit = generateSuit('pentacles');

export const tarotDeck = [
  ...majorArcana,
  ...wandsSuit,
  ...cupsSuit,
  ...swordsSuit,
  ...pentaclesSuit
];

export const suitsInfo = {
  major: {
    name: '大阿卡纳',
    description: '塔罗的核心骨架，揭示重大的精神觉醒、生命课题和不可抗逆的宿命轨迹。包含从 0 到 21 共 22 张经典原型卡牌。',
    count: 22
  },
  wands: {
    name: '权杖牌组',
    description: '象征着火元素的力量。代表行动力、激情、灵感、生命能量、意志和事业创造力。主要映射行动上的决断与自我成长。',
    count: 14
  },
  cups: {
    name: '圣杯牌组',
    description: '象征着水元素的力量。代表情感、人际关系、直觉、潜意识、爱与同理心。着重描绘内心精神的流动与感性链接。',
    count: 14
  },
  swords: {
    name: '宝剑牌组',
    description: '象征着风元素的力量。代表心智、理性思维、抉择、冲突与勇气。主要剖析思维层面的交锋、决断与客观智慧。',
    count: 14
  },
  pentacles: {
    name: '星币牌组',
    description: '象征着土元素的力量。代表物质财富、家庭安全、务实行动、身体健康与长期积累。反映了现实物质层面的一分耕耘一分收获。',
    count: 14
  }
};
