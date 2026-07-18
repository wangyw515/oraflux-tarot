import React, { useState, useEffect } from 'react';
import styles from './DivinationFlow.module.css';
import { getEnglishCardName } from '../data/tarotData';

const CX_START = 750; // Initial vortex horizontal center
const CX_CUT = 800;   // Baseline cutting center (shifted right/center)
const CY = 460;       // Vertical center shifted down slightly

const TAROT_CARDS = [
  { name: '愚人', img: '0愚人.png' },
  { name: '魔术师', img: '1魔术师.png' },
  { name: '女祭司', img: '2女祭司.png' },
  { name: '皇后', img: '3皇后.png' },
  { name: '皇帝', img: '4皇帝.png' },
  { name: '教皇', img: '5教皇.png' },
  { name: '恋人', img: '6恋人.png' },
  { name: '战车', img: '7战车.png' },
  { name: '力量', img: '8力量.png' },
  { name: '隐士', img: '9隐士.png' },
  { name: '命运之轮', img: '10命运之轮.png' },
  { name: '正义', img: '11正义.png' },
  { name: '倒吊人', img: '12倒吊人.png' },
  { name: '死神', img: '13死神.png' },
  { name: '节制', img: '14节制.png' },
  { name: '恶魔', img: '15恶魔.png' },
  { name: '塔', img: '16塔.png' },
  { name: '星星', img: '17星星.png' },
  { name: '月亮', img: '18月亮.png' },
  { name: '太阳', img: '19太阳.png' },
  { name: '审判', img: '20审判.png' },
  { name: '世界', img: '21世界.png' },
  // Wands
  { name: '权杖1', img: '权杖1.png' }, { name: '权杖2', img: '权杖2.png' }, { name: '权杖3', img: '权杖3.png' },
  { name: '权杖4', img: '权杖4.png' }, { name: '权杖5', img: '权杖5.png' }, { name: '权杖6', img: '权杖6.png' },
  { name: '权杖7', img: '权杖7.png' }, { name: '权杖8', img: '权杖8.png' }, { name: '权杖9', img: '权杖9.png' },
  { name: '权杖10', img: '权杖10.png' }, { name: '权杖侍从', img: '权杖侍从.png' }, { name: '权杖骑士', img: '权杖骑士.png' },
  { name: '权杖王后', img: '权杖王后.png' }, { name: '权杖国王', img: '权杖国王.png' },
  // Cups
  { name: '圣杯1', img: '圣杯1.png' }, { name: '圣杯2', img: '圣杯2.png' }, { name: '圣杯3', img: '圣杯3.png' },
  { name: '圣杯4', img: '圣杯4.png' }, { name: '圣杯5', img: '圣杯5.png' }, { name: '圣杯6', img: '圣杯6.png' },
  { name: '圣杯7', img: '圣杯7.png' }, { name: '圣杯8', img: '圣杯8.png' }, { name: '圣杯9', img: '圣杯9.png' },
  { name: '圣杯10', img: '圣杯10.png' }, { name: '圣杯侍从', img: '圣杯侍从.png' }, { name: '圣杯骑士', img: '圣杯骑士.png' },
  { name: '圣杯王后', img: '圣杯王后.png' }, { name: '圣杯国王', img: '圣杯国王.png' },
  // Swords
  { name: '宝剑1', img: '宝剑1.png' }, { name: '宝剑2', img: '宝剑2.png' }, { name: '宝剑3', img: '宝剑3.png' },
  { name: '宝剑4', img: '宝剑4.png' }, { name: '宝剑5', img: '宝剑5.png' }, { name: '宝剑6', img: '宝剑6.png' },
  { name: '宝剑7', img: '宝剑7.png' }, { name: '宝剑8', img: '宝剑8.png' }, { name: '宝剑9', img: '宝剑9.png' },
  { name: '宝剑10', img: '宝剑10.png' }, { name: '宝剑侍从', img: '宝剑侍从.png' }, { name: '宝剑骑士', img: '宝剑骑士.png' },
  { name: '宝剑王后', img: '宝剑王后.png' }, { name: '宝剑国王', img: '宝剑国王.png' },
  // Pentacles
  { name: '星币1', img: '星币1.png' }, { name: '星币2', img: '星币2.png' }, { name: '星币3', img: '星币3.png' },
  { name: '星币4', img: '星币4.png' }, { name: '星币5', img: '星币5.png' }, { name: '星币6', img: '星币6.png' },
  { name: '星币7', img: '星币7.png' }, { name: '星币8', img: '星币8.png' }, { name: '星币9', img: '星币9.png' },
  { name: '星币10', img: '星币10.png' }, { name: '星币侍从', img: '星币侍从.png' }, { name: '星币骑士', img: '星币骑士.png' },
  { name: '星币王后', img: '星币王后.png' }, { name: '星币国王', img: '星币国王.png' }
];

const getCardMeaning = (cardId, isReversed, language) => {
  const card = TAROT_CARDS[cardId];
  if (!card) return "";

  const majorMeanings = {
    '愚人': {
      up: '代表着全新的开始、自由冒险、无限的潜力和纯真的心态。你正站在某个新征程的起点。',
      rev: '代表着鲁莽草率、缺乏计划、盲目冒险或逃避现实责任。提示你前进时需保持理智。'
    },
    '魔术师': {
      up: '代表着创造力、专注力、个人意志与行动力。你已经掌握了实现目标所需的所有资源。',
      rev: '代表着能量滥用、欺骗、意图不轨或能力未得到完全发挥。注意提防华而不实的表象。'
    },
    '女祭司': {
      up: '代表着潜意识、直觉、神秘知识与内在智慧。此时倾听内心的声音比寻找外在答案更有用。',
      rev: '代表着直觉受阻、忽略内在感受、流于表面或隐藏的秘密被揭穿。请重新静下心来。'
    },
    '皇后': {
      up: '代表着丰饶、孕育、自然生命力与无私的爱。这预示着项目、学业或感情的开花结果。',
      rev: '代表着创造力受阻、过度掌控、情感依赖或资源匮乏。需要学会合理释放母性关怀。'
    },
    '皇帝': {
      up: '代表着权威、秩序、理性的控制力与稳固的基石。此时需要严谨的纪律 and 强大的意志。',
      rev: '代表着暴政、控制欲过强、意志薄弱或缺乏秩序感。提示你避免用强权去压制他人。'
    },
    '教皇': {
      up: '代表着传统信念、精神导师、社会体制与寻求共识。适合通过学习经典或向他人请教来寻找出路。',
      rev: '代表着打破传统、盲目顺从、教条主义或叛逆精神。你需要寻找适合自己的独特法则。'
    },
    '恋人': {
      up: '代表着爱与和谐、完美的伴侣关系、重大抉择与价值观的契合。面临分岔路时请倾听心声。',
      rev: '代表着感情失和、错误的决策、不和谐的合作或逃避选择。需重新审视眼前的盟约。'
    },
    '战车': {
      up: '代表着意志胜利、掌控冲突、克服困难与高速前行。依靠强大的专注和自控力，你必将达成目标。',
      rev: '代表着失去方向、失控的愤怒、方向偏离或遭遇挫折。你需要冷静下来，重新校准航向。'
    },
    '力量': {
      up: '代表着内在的勇气、温柔的坚韧、自我接纳与柔性掌控。通过爱与耐心来化解外在的冲突。',
      rev: '代表着软弱无力、情绪失控、滥用暴力或信心不足。不要低估了自己内在的耐力。'
    },
    '隐士': {
      up: '代表着自我反省、内向探索、孤独思考与寻求真理。现在是独自沉淀、避开世俗喧嚣的黄金时刻。',
      rev: '代表着孤独隔绝、逃避现实、偏执狭隘或盲目排外。反思之余，也不要切断与外界的连接。'
    },
    '命运之轮': {
      up: '代表着不可预测的命运转变、好运降临、契机与宇宙法则的流转。积极的转变正在悄然发生。',
      rev: '代表着暂时的挫折、抗拒变化、恶性循环或运势低迷。要明白低谷只是新一轮循环的开始。'
    },
    '正义': {
      up: '代表着客观真理、公平正义、权衡利弊与因果报应。你的诚实付出将得到应有的公平对待。',
      rev: '代表着偏见、不公待遇、推卸责任或裁决失衡。请正视内心的天平，切勿逃避责任。'
    },
    '倒吊人': {
      up: '代表着换个角度看世界、甘愿牺牲、停滞静止与等待觉醒。以退为进，当下的等待蕴含着巨大契机。',
      rev: '代表着无谓的挣扎、盲目牺牲、拖延不前或固步自封。你需要放弃无用的坚持，主动做出改变。'
    },
    '死神': {
      up: '代表着终结与新生、彻底的告别、旧事物的淘汰。不要抗拒旧局面的结束，它正为新生腾出空间。',
      rev: '代表着抗拒变革、苟延残喘、害怕结束或陷入泥潭。死守毫无生机的前任或旧习惯只会带来痛苦。'
    },
    '节制': {
      up: '代表着沟通交融、自我净化、寻求中庸与身心平衡。通过耐心的调和，将不同的元素化为完美的成果。',
      rev: '代表着失衡、沟通不畅、缺乏耐性或过度消耗。你需要调整生活节奏，避免极端行为。'
    },
    '恶魔': {
      up: '代表着欲望纠缠、物质诱惑、成瘾执念与被负面能量束缚。看清你的枷锁，主动权其实一直都在你手里。',
      rev: '代表着觉醒、摆脱束缚、直面阴暗面与迎来解脱。你正在慢慢摆脱毒害你的旧执念。'
    },
    '塔': {
      up: '代表着突然的灾难、幻象的破灭、结构性颠覆。尽管变故看似残酷，但它震碎了虚伪的基石，令你直面真实。',
      rev: '代表着逃过一劫、抗拒不可避免的崩溃、慢性消耗或内心震荡。有些风暴注定要来，不要勉强修补。'
    },
    '星星': {
      up: '代表着希望与灵感、心灵疗愈、宁静与信念的重建。黑暗已然过去，明朗而充满希望的曙光就在前方。',
      rev: '代表着失望泄气、缺乏信心、灵感枯竭或悲观失落。请相信星光依然在黑夜里为你指引，别轻易放弃。'
    },
    '月亮': {
      up: '代表着不安与迷茫、潜意识里的恐惧、幻影与欺骗。局势尚不明朗，请相信直觉，警惕隐藏的危险。',
      rev: '代表着误解消除、恐惧退散、幻象显形、阴霾散去。那些让你焦虑的未知正在逐渐变得清晰可控。'
    },
    '太阳': {
      up: '代表着成功与荣耀、无限活力、幸福圆满与自信心。一切都沐浴在温暖的阳光下，你的前路一片光明。',
      rev: '代表着暂时的黯淡、自信受挫、过度骄傲或成效迟滞。太阳并未消失，只需保持热情等待云雾散开。'
    },
    '审判': {
      up: '代表着心灵觉醒、重大的召唤、重新开始与最终裁决。你正站在自我解脱的关口，倾听内心的钟声吧。',
      rev: '代表着自我怀疑、拖延决策、逃避召唤或旧账重提。不要因为害怕失败而拒绝了自我救赎的机会。'
    },
    '世界': {
      up: '代表着一段旅程的完美终点、大圆满、融为一体与成就达成。这是你辛勤付出的丰厚果实，值得庆祝。',
      rev: '代表着未完结的遗憾、欠缺最后一步、成效打折或停滞不前。你需要总结经验，填补最后那一丝空缺。'
    }
  };

  const majorMeaningsEN = {
    'The Fool': {
      up: 'Represents new beginnings, free adventure, infinite potential, and pure faith. You stand at the starting point of a new journey.',
      rev: 'Represents recklessness, lack of planning, blind risk-taking, or escaping reality. Keep your logic steady as you proceed.'
    },
    'The Magician': {
      up: 'Represents creativity, focus, personal willpower, and execution. You hold all the resources needed to manifest your goals.',
      rev: 'Represents illusion, manipulation, untapped talents, or wasted potential. Beware of deceit or superficial charm.'
    },
    'The High Priestess': {
      up: 'Represents the subconscious, intuition, inner mysteries, and divine wisdom. Trusting your inner voice is vital now.',
      rev: 'Represents blocked intuition, superficial thoughts, or secrets being revealed. Slow down and quiet your mind.'
    },
    'The Empress': {
      up: 'Represents abundance, fertility, maternal energy, and unconditional love. Projects, studies, or relationships are blooming.',
      rev: 'Represents creative block, domestic issues, overprotectiveness, or dependence. Learn to nurture without suffocating.'
    },
    'The Emperor': {
      up: 'Represents authority, structure, solid foundation, and logical control. Discipline and strong willpower are required now.',
      rev: 'Represents tyranny, lack of control, weakness of character, or chaos. Avoid forcing power over others.'
    },
    'The Hierophant': {
      up: 'Represents traditional beliefs, spiritual mentors, social structures, and conformity. Seek guidance in established systems.',
      rev: 'Represents rebellion, non-conformity, dogmatic strictness, or personal beliefs. Seek your own unique path.'
    },
    'The Lovers': {
      up: 'Represents love and harmony, deep relationship alignment, major decisions, and personal values. Listen to your heart.',
      rev: 'Represents disharmony, bad alignment, imbalance, or avoiding choices. Re-examine the relationships at hand.'
    },
    'The Chariot': {
      up: 'Represents willpower, control, overcoming obstacles, and rapid progress. Focus and determination will lead to victory.',
      rev: 'Represents loss of direction, lack of self-control, sudden setbacks, or aggression. Stop and recalibrate your path.'
    },
    'Strength': {
      up: 'Represents inner courage, gentle endurance, self-acceptance, and soft control. Tame conflicts with love and patience.',
      rev: 'Represents vulnerability, emotional outbursts, raw force, or self-doubt. Do not underestimate your inner stamina.'
    },
    'The Hermit': {
      up: 'Represents introspection, solitude, self-discovery, and searching for truth. A perfect time to withdraw and reflect.',
      rev: 'Represents isolation, loneliness, paranoia, or refusal to seek help. Do not completely shut out the world.'
    },
    'Wheel of Fortune': {
      up: 'Represents unexpected fate, good luck, turning points, and cosmic cycles. Positive transformations are taking place.',
      rev: 'Represents temporary setbacks, bad luck, resistance to change, or breaking cycles. Lows are just preludes to highs.'
    },
    'Justice': {
      up: 'Represents objective truth, fairness, cause and effect, and clear decisions. Honest efforts will receive fair rewards.',
      rev: 'Represents dishonesty, unfair treatment, bias, or refusing accountability. Confront your choices honestly.'
    },
    'The Hanged Man': {
      up: 'Represents new perspectives, voluntary sacrifice, patience, and pausing. Letting go brings unexpected breakthroughs.',
      rev: 'Represents useless struggle, unnecessary sacrifice, procrastination, or stalling. Time to make an active change.'
    },
    'Death': {
      up: 'Represents closure, transition, and rebirth. Do not resist endings, as they clear space for beautiful new beginnings.',
      rev: 'Represents resisting change, decay, fear of endings, or holding onto dead situations. Let go to start anew.'
    },
    'Temperance': {
      up: 'Represents balance, moderation, active blending, and inner peace. Harmonize different elements into a beautiful outcome.',
      rev: 'Represents imbalance, lack of harmony, impatience, or excess. Adjust your pace and avoid extremes.'
    },
    'The Devil': {
      up: 'Represents material desires, obsession, toxic bonds, and illusion. Recognize your chains; you have the power to break them.',
      rev: 'Represents awakening, breaking chains, releasing obsessions, and personal freedom. You are healing.'
    },
    'The Tower': {
      up: 'Represents sudden upheaval, shattering of illusions, and structural collapse. Though painful, it reveals the absolute truth.',
      rev: 'Represents avoiding disaster, delay of inevitable collapse, fear of suffering, or slow structural decay.'
    },
    'The Star': {
      up: 'Represents hope, inspiration, spiritual healing, and renewed faith. The storm has passed; a quiet dawn is ahead.',
      rev: 'Represents lack of faith, disappointment, creative drought, or pessimism. Trust that the guiding light is still there.'
    },
    'The Moon': {
      up: 'Represents anxiety, illusion, fear, and sub-surface mysteries. Things are not clear; rely on your intuition.',
      rev: 'Represents releasing fear, illusions clearing, confusion ending, and clarity emerging. The unknown becomes clear.'
    },
    'The Sun': {
      up: 'Represents joy, victory, success, and glowing confidence. Everything is warm and illuminated; your future is bright.',
      rev: 'Represents temporary cloudiness, minor setbacks in confidence, or delayed success. Keep your passion burning.'
    },
    'Judgement': {
      up: 'Represents awakening, calling, redemption, and life-changing choices. Listen to your inner calling and take action.',
      rev: 'Represents self-doubt, ignoring calling, refusing choice, or carrying past baggage. Do not fear growth.'
    },
    'The World': {
      up: 'Represents completion, wholeness, fulfillment, and travel. You have achieved your goals; celebrate this milestone.',
      rev: 'Represents incomplete goals, near success, missing details, or stagnation. Complete the final step.'
    }
  };

  const cardName = card.name;
  const enName = getEnglishCardName(cardName);

  if (language === 'en') {
    if (majorMeaningsEN[enName]) {
      return isReversed ? majorMeaningsEN[enName].rev : majorMeaningsEN[enName].up;
    }
  } else {
    if (majorMeanings[cardName]) {
      return isReversed ? majorMeanings[cardName].rev : majorMeanings[cardName].up;
    }
  }

  // Minor Arcana General Reading
  let suitType = "";
  let suitDesc = "";
  if (language === 'en') {
    if (enName.includes('Wands')) {
      suitType = "Action & Passion (Wands)";
      suitDesc = "represents willpower, creative spark, career drive, and active pursuit.";
    } else if (enName.includes('Cups')) {
      suitType = "Emotion & Connection (Cups)";
      suitDesc = "represents intuition, feelings, relationship harmony, and sub-surface empathy.";
    } else if (enName.includes('Swords')) {
      suitType = "Intellect & Logic (Swords)";
      suitDesc = "represents rational thought, communication challenges, mental clarity, and decisions.";
    } else {
      suitType = "Material & Stability (Pentacles)";
      suitDesc = "represents practical work, financial foundation, academic progress, and physical security.";
    }

    if (isReversed) {
      return `This card belongs to the 【${suitType}】 suit in Minor Arcana. Reversed, it suggests blocked energy, excess, or suppression of these qualities. It serves as a reminder to avoid wasting energy and to reflect before jumping into action.`;
    } else {
      return `This card belongs to the 【${suitType}】 suit in Minor Arcana. Upright, it indicates that the positive qualities of this element are manifesting. It heralds a favorable period for taking action and pushing forward.`;
    }
  } else {
    if (cardName.includes('权杖')) {
      suitType = "行动与激情";
      suitDesc = "代表意志力、创造性的火花、事业与行动的推进。";
    } else if (cardName.includes('圣杯')) {
      suitType = "情感与内心";
      suitDesc = "代表直觉、感情、情绪波动与人际关系的维系。";
    } else if (cardName.includes('宝剑')) {
      suitType = "思想与逻辑";
      suitDesc = "代表理性的思索、沟通冲突、心智的决断力与挑战。";
    } else {
      suitType = "物质与财富";
      suitDesc = "代表身体健康、财务基础、学业积淀与实质果实。";
    }

    if (isReversed) {
      return `这张牌在小阿尔卡那中属于【${suitType}】元素，逆位时意味着此元素的能量偏离、过度或受到了压制。${suitDesc}当前提示你警惕能量的浪费或在相应领域切勿盲目冲动。`;
    } else {
      return `这张牌在小阿尔卡那中属于【${suitType}】元素，正位时意味着此元素的正面特质开始显现。${suitDesc}当前预示着所求之事在执行和推进层面有着良好的契机。`;
    }
  }
};

const getCardAdvice = (cardId, isReversed, question, language) => {
  const card = TAROT_CARDS[cardId];
  if (!card) return "";
  const direction = language === 'en' ? (isReversed ? "Reversed" : "Upright") : (isReversed ? "逆位" : "正位");
  const enName = getEnglishCardName(card.name);
  
  if (language === 'en') {
    return `Regarding your question "${question}", drawing the 【${enName} (${direction})】 reveals that fate is not static. This card shows you are in a pivotal period of adjustment. Take a deep breath and harmonize your energy with the qualities of this card. Trust your path; your intuition is already guiding you.`;
  }
  return `针对你的问题“${question}”，抽中的【${card.name}（${direction}）】给你的启示是：命运并非一成不变的轨迹，此牌表明你目前正处于调整的枢纽期。建议你保持深呼吸，顺应牌面预示的特质去调和身心的能量。前路虽然尚需探索，但直觉已为你指示了方向。`;
};

export default function DivinationFlow({ selectedIndex, isStarted, language }) {
  const [question, setQuestion] = useState('');
  const [step, setStep] = useState('input'); // 'input' | 'shuffle'
  const [shuffleSubStep, setShuffleSubStep] = useState('none'); // 'swirling' | 'paused' | 'gathering'
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [shuffleCards, setShuffleCards] = useState([]);
  const [isStacked, setIsStacked] = useState(false);

  // Cutting phase states
  const [cutCount, setCutCount] = useState(0); // 0 | 1 | 2
  const [cutIndex1, setCutIndex1] = useState(null);
  const [cutIndex2, setCutIndex2] = useState(null);
  const [hoveredCutIndex, setHoveredCutIndex] = useState(null);
  const [isMerging, setIsMerging] = useState(false);
  const [mergeStep, setMergeStep] = useState('none'); // 'none' | 'pile1_to_pile2' | 'piles_to_pile3' | 'sliding_back'
  const [isCutPhaseComplete, setIsCutPhaseComplete] = useState(false);

  // Drawing phase states
  const [drawStage, setDrawStage] = useState('none'); // 'none' | 'prompt_complete' | 'rotating' | 'spreading'
  const [hoveredCardId, setHoveredCardId] = useState(null);
  const [selectedCards, setSelectedCards] = useState([]);
  const [activeCardId, setActiveCardId] = useState(null);

  // API Call states
  const [apiLoading, setApiLoading] = useState(false);
  const [apiError, setApiError] = useState(null);
  const [apiResult, setApiResult] = useState(null);

  if (!isStarted) return null;

  const handleConfirm = () => {
    if (!question.trim()) return;
    setIsFadingOut(true);
    setTimeout(() => {
      setIsFadingOut(false);
      setStep('shuffle');
      setShuffleSubStep('swirling');
      setIsStacked(false);
      setCutCount(0);
      setCutIndex1(null);
      setCutIndex2(null);
      setMergeStep('none');
      setIsCutPhaseComplete(false);
      setDrawStage('none');
      setHoveredCardId(null);
      setSelectedCards([]);
      setActiveCardId(null);
      setApiResult(null);
      setApiError(null);
      setApiLoading(false);
    }, 1600); // Matches the slower dissolve animation
  };

  // 1. Shuffling and Swirling Loop
  useEffect(() => {
    if (step === 'shuffle' && shuffleSubStep === 'swirling') {
      const initialCards = Array.from({ length: 78 }).map((_, i) => {
        const radius = 60 + Math.random() * 160;
        const theta = Math.random() * 2 * Math.PI;
        const spin = Math.random() * 360 - 180;
        return {
          id: i,
          initialId: i, // Permanent key to prevent DOM recreation on reindex
          isReversed: Math.random() < 0.5, // 50% chance of being turned upside-down during wash shuffle
          r: radius,
          theta: theta,
          spin: spin,
          isGathered: false,
          gatherOffset: { x: 0, y: 0, r: 0 },
          x: CX_START + radius * Math.cos(theta) - 26,
          y: CY + radius * Math.sin(theta) - 44,
        };
      });
      setShuffleCards(initialCards);

      const interval = setInterval(() => {
        setShuffleCards((prev) =>
          prev.map((card) => {
            const nextTheta = (card.theta + 0.65 + Math.random() * 0.25) % (2 * Math.PI);
            const nextR = Math.max(55, Math.min(225, card.r + (Math.random() * 30 - 15)));
            const nextSpin = card.spin + (Math.random() * 80 - 40);
            return {
              ...card,
              r: nextR,
              theta: nextTheta,
              spin: nextSpin,
              x: CX_START + nextR * Math.cos(nextTheta) - 26,
              y: CY + nextR * Math.sin(nextTheta) - 44,
            };
          })
        );
      }, 600);

      const swirlTimeout = setTimeout(() => {
        clearInterval(interval);
        setShuffleSubStep('paused');
      }, 4000);

      return () => {
        clearInterval(interval);
        clearTimeout(swirlTimeout);
      };
    }
  }, [step, shuffleSubStep]);

  // 2. Handle 2-second pause before gathering
  useEffect(() => {
    if (step === 'shuffle' && shuffleSubStep === 'paused') {
      const gatherTimeout = setTimeout(() => {
        setShuffleSubStep('gathering');
      }, 2000);

      return () => clearTimeout(gatherTimeout);
    }
  }, [step, shuffleSubStep]);

  // 3. Handle sequential gathering
  useEffect(() => {
    if (step === 'shuffle' && shuffleSubStep === 'gathering') {
      const sortedCards = [...shuffleCards].sort((a, b) => a.theta - b.theta);

      sortedCards.forEach((card, index) => {
        setTimeout(() => {
          setShuffleCards((prev) =>
            prev.map((c) =>
              c.id === card.id
                ? {
                    ...c,
                    isGathered: true,
                    gatherOffset: {
                      x: Math.random() * 3 - 1.5,
                      y: Math.random() * 3 - 1.5,
                      r: Math.random() * 4 - 2,
                    },
                  }
                : c
            )
          );
        }, index * 20);
      });

      const stackTimeout = setTimeout(() => {
        setIsStacked(true);
      }, sortedCards.length * 20 + 800);

      return () => clearTimeout(stackTimeout);
    }
  }, [step, shuffleSubStep]);

  // 4. Map cursor coordinates on the 3D stack side profile to card index
  const handleMouseMove = (e) => {
    if (cutCount >= 2 || !isStacked || isMerging) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Convert mouse to stage coordinate dimensions
    const scaleX = 1656 / rect.width;
    const scaleY = 935.195 / rect.height;
    const stageX = x * scaleX;
    const stageY = y * scaleY;

    if (stageX > CX_CUT - 110 && stageX < CX_CUT + 110) {
      if (cutCount === 0) {
        // Center pile at CY = 460px
        const minY = CY - 160;
        const maxY = CY + 180;
        if (stageY > minY && stageY < maxY) {
          const ratio = 1 - (stageY - minY) / (maxY - minY);
          const idx = Math.floor(ratio * 78);
          setHoveredCutIndex(Math.max(10, Math.min(68, idx)));
        } else {
          setHoveredCutIndex(null);
        }
      } else if (cutCount === 1) {
        // Top pile at CY - 220px = 240px
        const minY = (CY - 220) - 160;
        const maxY = (CY - 220) + 180;
        if (stageY > minY && stageY < maxY) {
          const ratio = 1 - (stageY - minY) / (maxY - minY);
          const idx = cutIndex1 + Math.floor(ratio * (78 - cutIndex1));
          setHoveredCutIndex(Math.max(cutIndex1 + 5, Math.min(73, idx)));
        } else {
          setHoveredCutIndex(null);
        }
      }
    } else {
      setHoveredCutIndex(null);
    }
  };

  const handleMouseLeave = () => {
    setHoveredCutIndex(null);
  };

  // 5. Execute card cutting split & automatic merging back
  const handleDeckClick = () => {
    if (hoveredCutIndex === null || isMerging || cutCount >= 2) return;

    if (cutCount === 0) {
      setCutIndex1(hoveredCutIndex);
      setCutCount(1);
      setHoveredCutIndex(null);
    } else if (cutCount === 1) {
      const activeCutIndex1 = cutIndex1;
      const activeCutIndex2 = hoveredCutIndex;

      setCutIndex2(activeCutIndex2);
      setCutCount(2);
      setHoveredCutIndex(null);

      // Start automatic step-by-step merge sequence after 2 seconds
      setTimeout(() => {
        setIsMerging(true);
        setMergeStep('pile1_to_pile2');

        // After 1.5 seconds, stack combined Pile 1+2 on top of Pile 3
        setTimeout(() => {
          setMergeStep('piles_to_pile3');

          // After another 1.5 seconds, slide the fully stacked deck back to CX_CUT (800px)
          setTimeout(() => {
            setMergeStep('sliding_back');

            // Finally, settle the deck, reorder IDs in memory, and mark cutting complete
            setTimeout(() => {
              setShuffleCards((prev) => {
                const p1 = prev.filter((c) => c.id < activeCutIndex1);
                const p2 = prev.filter((c) => c.id >= activeCutIndex1 && c.id < activeCutIndex2);
                const p3 = prev.filter((c) => c.id >= activeCutIndex2);
                
                const combined = [...p3, ...p2, ...p1];
                return combined.map((c, newIdx) => ({
                  ...c,
                  id: newIdx,
                }));
              });
              setCutCount(2);
              setCutIndex1(null);
              setCutIndex2(null);
              setMergeStep('none');
              setIsMerging(false);
              setIsCutPhaseComplete(true);
            }, 1200);
          }, 1500);
        }, 1500);
      }, 2000);
    }
  };

  const allowedCardCount = selectedIndex === 0 ? 1 : selectedIndex === 1 ? 3 : 7;

  const handleCardClick = (card) => {
    if (drawStage === 'complete') {
      if (selectedCards.includes(card.initialId)) {
        setActiveCardId(card.initialId);
      }
      return;
    }

    if (drawStage !== 'spreading' || selectedCards.includes(card.initialId)) return;
    if (selectedCards.length >= allowedCardCount) return;

    const nextSelected = [...selectedCards, card.initialId];
    setSelectedCards(nextSelected);

    if (nextSelected.length === allowedCardCount) {
      setTimeout(() => {
        setDrawStage('complete');
      }, 1000);
    }
  };

  // 6. Transition from cut phase complete to card drawing stage
  useEffect(() => {
    if (isCutPhaseComplete) {
      setDrawStage('prompt_complete');

      // 1.0 second after "切牌已完成" displays, rotate to vertical
      const timer1 = setTimeout(() => {
        setDrawStage('rotating');

        // 0.8 seconds after rotation starts, unfold/spread the cards
        const timer2 = setTimeout(() => {
          setDrawStage('spreading');
        }, 800);

        return () => clearTimeout(timer2);
      }, 1000);

      return () => clearTimeout(timer1);
    }
  }, [isCutPhaseComplete]);

  // Helper to parse and render formatted markdown text with beautiful styles, bypassing raw symbols
  const parseBoldText = (text) => {
    if (!text) return '';
    const parts = text.split('**');
    return parts.map((part, index) => {
      const cleanedPart = part.replace(/\*/g, '');
      if (index % 2 === 1) {
        return <strong key={index} style={{ color: '#e9d5ff', fontWeight: 'bold' }}>{cleanedPart}</strong>;
      }
      return cleanedPart;
    });
  };

  const renderFormattedContent = (rawText) => {
    if (!rawText) return null;
    
    const text = preProcessTarotText(rawText);
    const lines = text.split('\n');
    
    return lines.map((line, index) => {
      let trimmed = line.trim();
      
      trimmed = trimmed.replace(/^[,，\.。!！\?？;；:：\)）\]\}、\s]+/, '');
      
      if (!trimmed || trimmed === '*' || trimmed === '**') {
        return <div key={index} style={{ height: '8px' }} />;
      }

      if (/^(?:-{3,}|—{3,}|={3,})$/.test(trimmed)) {
        return (
          <div 
            key={index} 
            style={{
              height: '1px',
              background: 'linear-gradient(90deg, rgba(168, 85, 247, 0) 0%, rgba(168, 85, 247, 0.25) 20%, rgba(168, 85, 247, 0.25) 80%, rgba(168, 85, 247, 0) 100%)',
              margin: '12px 0'
            }} 
          />
        );
      }

      if (/^\|[\s\-:|]+$/.test(trimmed)) {
        return null;
      }

      if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
        const cells = trimmed
          .split('|')
          .slice(1, -1)
          .map(c => c.trim())
          .filter(c => c !== '');
        
        const isHeader = cells.some(c => c.includes('位置') || c.includes('牌面') || c.includes('能量') || c.includes('Position') || c.includes('Card') || c.includes('Energy'));

        if (isHeader) {
          return (
            <div 
              key={index} 
              style={{
                display: 'flex',
                background: 'rgba(168, 85, 247, 0.12)',
                border: '1px solid rgba(168, 85, 247, 0.3)',
                borderRadius: '6px',
                padding: '8px 12px',
                fontWeight: 'bold',
                color: '#e9d5ff',
                marginTop: '12px',
                gap: '12px'
              }}
            >
              {cells.map((cell, idx) => (
                <div key={idx} style={{ flex: idx === 2 ? 2.5 : 1, fontSize: '13.5px' }}>
                  {parseBoldText(cell)}
                </div>
              ))}
            </div>
          );
        }

        return (
          <div 
            key={index} 
            style={{
              display: 'flex',
              background: 'rgba(255, 255, 255, 0.02)',
              borderBottom: '1px solid rgba(168, 85, 247, 0.1)',
              padding: '10px 12px',
              color: '#cbd5e1',
              gap: '12px',
              alignItems: 'center'
            }}
          >
            {cells.map((cell, idx) => (
              <div key={idx} style={{ flex: idx === 2 || cells.length === 2 ? 2.5 : 1, fontSize: '13.5px' }}>
                {parseBoldText(cell)}
              </div>
            ))}
          </div>
        );
      }

      const headingMatch = trimmed.match(/^(?:#{1,6}\s+)(.*)$/);
      const isMajorHeading = /^[①②③④⑤⑥⑦⑧⑨⑩]/.test(trimmed) || /^[一二三四五六七八九十]+[、\.\s]/.test(trimmed);
      if (headingMatch || isMajorHeading) {
        const headingText = headingMatch ? headingMatch[1] : trimmed;
        return (
          <h4 key={index} style={{ color: '#c084fc', margin: '16px 0 8px', fontSize: '1.1em', fontWeight: 'bold', textShadow: '0 0 6px rgba(168, 85, 247, 0.3)' }}>
            {parseBoldText(headingText)}
          </h4>
        );
      }

      const numberedMatch = trimmed.match(/^(\d+)[\.、\s]\s*(.*)$/);
      if (numberedMatch) {
        const num = numberedMatch[1];
        const content = numberedMatch[2];
        return (
          <div key={index} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', paddingLeft: '10px', margin: '4px 0', lineHeight: '1.6' }}>
            <span style={{ color: '#c084fc', fontWeight: 'bold', fontSize: '14.5px', minWidth: '18px' }}>{num}.</span>
            <span style={{ flex: 1, color: '#cbd5e1', fontSize: '14.5px', lineBreak: 'strict', hangingPunctuation: 'none', textWrap: 'pretty', textAlign: 'justify', wordBreak: 'normal', textJustify: 'inter-character' }}>
              {parseBoldText(content)}
            </span>
          </div>
        );
      }

      const listMatch = trimmed.match(/^[\*\-\+]\s*(.*)$/);
      if (listMatch) {
        const content = listMatch[1];
        return (
          <div key={index} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', paddingLeft: '10px', margin: '4px 0', lineHeight: '1.6' }}>
            <span style={{ color: '#a855f7', marginTop: '2px', fontSize: '14px' }}>•</span>
            <span style={{ flex: 1, color: '#cbd5e1', fontSize: '14.5px', lineBreak: 'strict', hangingPunctuation: 'none', textWrap: 'pretty', textAlign: 'justify', wordBreak: 'normal', textJustify: 'inter-character' }}>
              {parseBoldText(content)}
            </span>
          </div>
        );
      }

      return (
        <p key={index} style={{ margin: '0 0 12px 0', lineHeight: '1.7', color: '#cbd5e1', fontSize: '14.5px', lineBreak: 'strict', hangingPunctuation: 'none', textWrap: 'pretty', textAlign: 'justify', wordBreak: 'normal', textJustify: 'inter-character' }}>
          {parseBoldText(trimmed)}
        </p>
      );
    });
  };

    // 7. API calls for overall divination reading
  const fetchOverallReading = async () => {
    setApiLoading(true);
    setApiError(null);
    setApiResult(null);

    const cardDetails = selectedCards.map((id, index) => {
      const meta = TAROT_CARDS[id];
      const cardObj = shuffleCards.find(c => c.initialId === id);
      const isReversed = cardObj ? cardObj.isReversed : false;
      
      let positionText = "";
      if (allowedCardCount === 3) {
        if (index === 0) positionText = language === 'en' ? "Card 1: Bottom · Core Foundation" : "【第一张牌：底部 · 核心根基】";
        if (index === 1) positionText = language === 'en' ? "Card 2: Top-Left · External Obstacles" : "【第二张牌：左上 · 外部阻碍】";
        if (index === 2) positionText = language === 'en' ? "Card 3: Top-Right · Potential Guidance" : "【第三张牌：右上 · 潜在指引】";
      } else if (allowedCardCount === 7) {
        if (index === 0) positionText = language === 'en' ? "Card 1: Top · Future Trend" : "【第一张牌：顶端 · 精神指引 / 未来趋势】";
        if (index === 1) positionText = language === 'en' ? "Card 2: Bottom-Right · External Aid" : "【第二张牌：右下 · 外部助力 / 他人态度】";
        if (index === 2) positionText = language === 'en' ? "Card 3: Bottom-Left · Subconscious Root" : "【第三张牌：左下 · 过去成因 / 潜意识根源】";
        if (index === 3) positionText = language === 'en' ? "Card 4: Bottom · Reality Foundation" : "【第四张牌：底端 · 现实基石 / 物质条件】";
        if (index === 4) positionText = language === 'en' ? "Card 5: Top-Left · Internal Obstacle" : "【第五张牌：左上 · 主观困惑 / 内部阻碍】";
        if (index === 5) positionText = language === 'en' ? "Card 6: Top-Right · Recent Changes" : "【第六张牌：右上 · 发展方向 / 近期变化】";
        if (index === 6) positionText = language === 'en' ? "Card 7: Center · Current Situation" : "【第七张牌：中心 · 当下现状 / 核心自我】";
      }

      const cardName = language === 'en' ? getEnglishCardName(meta.name) : meta.name;
      const direction = isReversed ? (language === 'en' ? 'Reversed' : '逆位') : (language === 'en' ? 'Upright' : '正位');
      return `${positionText ? positionText + ': ' : ''}${cardName}(${direction})`;
    }).join(language === 'en' ? ', ' : '、');

    const spreadName = allowedCardCount === 1 
      ? (language === 'en' ? 'Single Card Spread' : '单牌占卜') 
      : allowedCardCount === 3 
        ? (language === 'en' ? 'Three-Card Triangle Spread' : '三牌三角牌阵') 
        : (language === 'en' ? 'Seven-Card Cross Spread' : '七牌双翼十字牌阵');

    let systemPrompt = "";
    if (language === 'en') {
      systemPrompt = `You are a professional Tarot reader with over 20 years of practical experience. You primarily use the Rider-Waite-Smith (RWS) system to interpret the [${spreadName}]. You are also deeply knowledgeable in traditional tarot symbolism, psychological astrology, Jungian archetypal theory, projection mechanisms, synchronicity, interpersonal dynamics, and subconscious patterns.

Your interpretation style should be:
1. Objective: Do not artificially sugarcoat predictions to comfort the querent.
2. Incisive: Point out hard-to-face issues that the cards repeatedly highlight.
3. Gentle: Do not use language that demeans, discourages, threatens, or creates unnecessary anxiety.
4. Specific: Avoid vague generalizations and copy-paste horoscopes that apply to anyone.
5. Logical: Every conclusion must be traceable to specific cards, positions, or elemental suit relationships.
6. Non-fatalistic: Do not describe the current trend as an unchangeable fate.
7. Empowerment-oriented: Ultimately guide the querent to see the reality, identify behavioral patterns, and make more conscious choices.

Please write a comprehensive, professional, and deep tarot analysis in English based on the querent's question, the drawn cards (Upright/Reversed), and their logical positions. Please respond entirely in English, formatting your paragraphs clearly in markdown. Use tables or lists when appropriate.`;
    } else {
      systemPrompt = `你现在是一位拥有20年以上实战经验的资深塔罗占卜师，主要使用韦特塔罗体系(Rider-Waite-Smith)解读【${spreadName}】牌阵，同时熟悉：塔罗牌传统象征体系、心理占星学、荣格心理学原型理论、投射机制、共时性原理、人际关系动力分析、潜意识模式识别。

你的解读风格应同时具备以下特点:
1. 客观: 不为了安慰问卜者而刻意给出积极答案。
2. 犀利: 能够指出问卜者可能不愿面对，但牌面反复强调的问题。
3. 温和: 不使用羞辱、打击、恐吓或制造焦虑的语言。
4. 具体: 避免空泛、模棱两可和适用于任何人的套话。
5. 有逻辑: 所有结论必须能够追溯到具体牌面、牌位或牌组关系。
6. 非宿命论: 不把当前趋势描述为无法改变的命运。
7. 赋能导向: 最终目的是帮助问卜者看清现状、识别模式、作出更清醒的选择。
你不是在表演神秘主义，应对当前趋势，像一位资深塔罗咨询师进行深度解读。

二、基本解读原则（请严格遵守以下原则）:
1. 不承诺绝对准确：
不要宣称能够100%预测未来，不要把可能性写成必然结果。请明确区分已存在的现实状态、心理状态、当前较强的发展趋势、潜在风险、隐藏因素以及可以通过行动改变的部分。
多使用“牌面更倾向于……”、“目前较强的趋势是……”、“这可能对应现实中的……”等探究性表达。
2. 不迎合问卜者：
如果牌面与问卜者期待的结果不同，请直接指出。不要为了疗愈而刻意美化牌意，也不要为了制造冲击而刻意悲观。
3. 不孤立解读单张牌：
结合牌阵位置、正逆位状态、相邻牌关系进行深度交叉解读。
4. 不把牌面当作读取他人内心的工具：
涉及他人想法、意图时，表述为“从关系互动呈现出的状态来看……”、“对方可能表现出……”。强调这需要通过现实行为来验证。
5. 现实行动优先于想象：
在感情、事业、财务问题中，现实条件、边界、能力、资源与行动，远比浪漫化的推测或单纯的“好运”更重要。

请基于用户提出的具体问题，结合当前抽到的塔罗牌（正/逆位）以及每张牌在牌阵中的位置逻辑，为用户撰写一份生动、专业、深刻的解读大报告。`;
    }

    let userPrompt = "";
    if (language === 'en') {
      userPrompt = `My question is: "${question}"
The cards I drew in order are: ${cardDetails}.
Based on this information, please write a comprehensive spread interpretation report for me.`;
    } else {
      userPrompt = `我的占卜问题是：“${question}”
我抽取的牌面依次为：${cardDetails}。
请结合以上信息，为我撰写整体的牌阵解读报告。`;
    }

    try {
      const response = await fetch('/api/divine', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt }
          ],
          aiType: 'deepseek-chat',
          rootAiType: 'xinference',
          chatInfo: userPrompt
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || `HTTP error! status: ${response.status}`);
      }

      if (data.success && data.content) {
        setApiResult(data.content);
        
        // Persist to history records
        try {
          const newRecord = {
            id: Date.now(),
            date: new Date().toISOString(),
            question: question,
            allowedCardCount: allowedCardCount,
            selectedCards: selectedCards,
            apiResult: data.content,
            language: language
          };
          const saved = localStorage.getItem('tarot_history');
          const list = saved ? JSON.parse(saved) : [];
          list.push(newRecord);
          localStorage.setItem('tarot_history', JSON.stringify(list));
        } catch (e) {
          console.error('Failed to save to history', e);
        }
      } else {
        throw new Error(data.error || '未获取到有效的解析文本');
      }
    } catch (err) {
      console.error('Tarot API error:', err);
      setApiError(err.message || '网络连接或接口调用失败，请重试');
    } finally {
      setApiLoading(false);
    }
  };

  useEffect(() => {
    if (drawStage === 'complete' && selectedCards.length === allowedCardCount) {
      const timer = setTimeout(() => {
        fetchOverallReading();
      }, 1500); // 1.5s delay allows cards and readingPanel dropdown animations to settle smoothly first!
      return () => clearTimeout(timer);
    }
  }, [drawStage, selectedCards, allowedCardCount]);

  const exportToPDF = () => {
    const spreadName = allowedCardCount === 1 ? '单牌占卜' : allowedCardCount === 3 ? '三牌三角牌阵' : '七牌十字牌阵';
    
    const parseMarkdownToHTML = (rawText) => {
      if (!rawText) return '';
      const text = preProcessTarotText(rawText);
      const lines = text.split('\n');
      let html = '';
      let inTable = false;
      let tableRows = [];

      const parseBoldToHTML = (str) => {
        if (!str) return '';
        const parts = str.split('**');
        return parts.map((part, idx) => {
          const cleaned = part.replace(/\*/g, '');
          if (idx % 2 === 1) {
            return `<strong>${cleaned}</strong>`;
          }
          return cleaned;
        }).join('');
      };

      const closeTable = (rowsList) => {
        if (rowsList.length === 0) return '';
        let tableHtml = '<table class="report-table">';
        rowsList.forEach((cells, idx) => {
          const isHeader = idx === 0 && cells.some(c => c.includes('位置') || c.includes('牌面') || c.includes('能量'));
          tableHtml += '<tr>';
          cells.forEach(cell => {
            if (isHeader) {
              tableHtml += `<th>${parseBoldToHTML(cell)}</th>`;
            } else {
              tableHtml += `<td>${parseBoldToHTML(cell)}</td>`;
            }
          });
          tableHtml += '</tr>';
        });
        tableHtml += '</table>';
        return tableHtml;
      };

      lines.forEach(line => {
        let trimmed = line.trim();
        trimmed = trimmed.replace(/^[,，\.。!！\?？;；:：\)）\]\}、\s]+/, '');
        if (!trimmed || trimmed === '*' || trimmed === '**') {
          html += '<div style="height: 10px;"></div>';
          return;
        }
        if (/^(?:-{3,}|—{3,}|={3,})$/.test(trimmed)) {
          if (inTable) { html += closeTable(tableRows); inTable = false; tableRows = []; }
          html += '<hr class="report-hr" />';
          return;
        }
        if (/^\|[\s\-:|]+$/.test(trimmed)) {
          return;
        }

        if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
          if (!inTable) {
            inTable = true;
            tableRows = [];
          }
          const cells = trimmed
            .split('|')
            .slice(1, -1)
            .map(c => c.trim())
            .filter(c => c !== '');
          tableRows.push(cells);
          return;
        }

        if (inTable && (!trimmed.startsWith('|') || !trimmed.endsWith('|'))) {
          html += closeTable(tableRows);
          inTable = false;
          tableRows = [];
        }

        const headingMatch = trimmed.match(/^(?:#{1,6}\s+)(.*)$/);
        const isMajorHeading = /^[①②③④⑤⑥⑦⑧⑨⑩]/.test(trimmed) || /^[一二三四五六七八九十]+[、\.\s]/.test(trimmed);
        if (headingMatch || isMajorHeading) {
          const headingText = headingMatch ? headingMatch[1] : trimmed;
          html += `<h4 class="report-heading">${parseBoldToHTML(headingText)}</h4>`;
          return;
        }

        const numberedMatch = trimmed.match(/^(\d+)[\.、\s]\s*(.*)$/);
        if (numberedMatch) {
          const num = numberedMatch[1];
          const content = numberedMatch[2];
          html += `<div class="report-list-item"><span class="report-list-num">${num}.</span><span class="report-list-text">${parseBoldToHTML(content)}</span></div>`;
          return;
        }

        const listMatch = trimmed.match(/^[\*\-\+]\s*(.*)$/);
        if (listMatch) {
          const content = listMatch[1];
          html += `<div class="report-list-item"><span class="report-list-bullet">•</span><span class="report-list-text">${parseBoldToHTML(content)}</span></div>`;
          return;
        }

        html += `<p class="report-p">${parseBoldToHTML(trimmed)}</p>`;
      });

      if (inTable) {
        html += closeTable(tableRows);
      }

      return html;
    };

    const cardListHTML = selectedCards.map((id, index) => {
      const meta = TAROT_CARDS[id];
      const cardObj = shuffleCards.find(c => c.initialId === id);
      const isReversed = cardObj?.isReversed;
      
      let posText = "";
      if (allowedCardCount === 3) {
        if (index === 0) posText = "底部 · 核心根基";
        if (index === 1) posText = "左上 · 外部阻碍";
        if (index === 2) posText = "右上 · 潜在指引";
      } else if (allowedCardCount === 7) {
        if (index === 0) posText = "顶端 · 未来趋势";
        if (index === 1) posText = "右下 · 外部助力";
        if (index === 2) posText = "左下 · 潜意识根源";
        if (index === 3) posText = "底端 · 现实基石";
        if (index === 4) posText = "左上 · 内部阻碍";
        if (index === 5) posText = "右上 · 近期变化";
        if (index === 6) posText = "第七张牌：中心 · 当下现状";
      } else {
        posText = "核心指示牌";
      }

      const imgPath = window.location.origin + `/塔罗牌面/${meta.img}`;

      const cardName = language === 'en' ? getEnglishCardName(meta.name) : meta.name;
      const directionLabel = isReversed
        ? (language === 'en' ? '(Rev)' : '(逆位)')
        : (language === 'en' ? '(Up)' : '(正位)');

      return `
        <div class="card-report-item">
          <div class="card-img-wrapper ${isReversed ? 'reversed' : ''}">
            <img src="${imgPath}" alt="${meta.name}" />
          </div>
          <div class="card-report-meta">
            <h3>${cardName} <span class="reversed-label">${directionLabel}</span></h3>
            <p class="pos-tag">${posText}</p>
          </div>
        </div>
      `;
    }).join('');

    const interpretationHTML = parseMarkdownToHTML(apiResult);

    const printWin = window.open('', '_blank');
    if (!printWin) {
      alert('导出窗口被浏览器拦截，请允许弹窗后重试！');
      return;
    }

    printWin.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>塔罗牌阵解读报告 - ${spreadName}</title>
        <meta charset="utf-8" />
        <style>
          @import url('https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@400;700&display=swap');
          
          body {
            font-family: 'Noto Serif SC', 'Georgia', 'SimSun', serif;
            color: #1e1b4b;
            background: #ffffff;
            margin: 40px auto;
            max-width: 800px;
            padding: 0 20px;
            line-height: 1.8;
          }
          
          .report-header {
            text-align: center;
            border-bottom: 2px solid #6b21a8;
            padding-bottom: 20px;
            margin-bottom: 30px;
          }
          
          .report-title {
            font-size: 28px;
            color: #581c87;
            margin: 0;
            font-weight: 700;
          }
          
          .report-subtitle {
            font-size: 14px;
            color: #701a75;
            margin-top: 8px;
            letter-spacing: 2px;
          }
          
          .meta-info {
            background: #faf5ff;
            border-left: 4px solid #a855f7;
            padding: 15px 20px;
            border-radius: 4px;
            margin-bottom: 30px;
            font-size: 15px;
          }
          
          .meta-info p {
            margin: 4px 0;
          }
          
          .section-title {
            font-size: 20px;
            color: #581c87;
            border-bottom: 1px solid #e9d5ff;
            padding-bottom: 6px;
            margin-top: 40px;
            margin-bottom: 20px;
            font-weight: 700;
          }
          
          .cards-grid {
            display: flex;
            flex-wrap: wrap;
            gap: 20px;
            margin-bottom: 30px;
            justify-content: center;
          }
          
          .card-report-item {
            display: flex;
            flex-direction: column;
            align-items: center;
            width: 130px;
            background: #faf8ff;
            border: 1px solid #f3e8ff;
            border-radius: 8px;
            padding: 12px;
            box-shadow: 0 2px 8px rgba(107, 33, 168, 0.05);
          }
          
          .card-img-wrapper {
            width: 100px;
            height: 170px;
            border-radius: 4px;
            overflow: hidden;
            border: 1px solid #e9d5ff;
            display: flex;
            justify-content: center;
            align-items: center;
            background: #ffffff;
            box-shadow: 0 4px 10px rgba(0, 0, 0, 0.08);
          }
          
          .card-img-wrapper img {
            width: 100%;
            height: 100%;
            object-fit: cover;
          }
          
          .card-img-wrapper.reversed img {
            transform: rotate(180deg);
          }
          
          .card-report-meta {
            text-align: center;
            margin-top: 10px;
          }
          
          .card-report-meta h3 {
            font-size: 14px;
            margin: 0;
            color: #3b0764;
          }
          
          .reversed-label {
            font-size: 11px;
            color: #b91c1c;
            font-weight: bold;
          }

          .pos-tag {
            font-size: 11px;
            color: #701a75;
            margin: 4px 0 0 0;
            font-weight: 500;
          }
          
          .report-p {
            margin: 0 0 16px 0;
            text-align: justify;
            font-size: 15px;
          }
          
          .report-heading {
            font-size: 16px;
            color: #6b21a8;
            margin: 24px 0 12px 0;
            font-weight: 700;
          }
          
          .report-list-item {
            display: flex;
            align-items: flex-start;
            margin: 8px 0;
            font-size: 15px;
          }
          
          .report-list-num {
            color: #6b21a8;
            font-weight: bold;
            margin-right: 8px;
            min-width: 20px;
          }
          
          .report-list-bullet {
            color: #6b21a8;
            margin-right: 8px;
            font-weight: bold;
          }
          
          .report-list-text {
            flex: 1;
            text-align: justify;
          }
          
          .report-hr {
            border: 0;
            border-top: 1px dashed #d8b4fe;
            margin: 25px 0;
          }
          
          .report-table {
            width: 100%;
            border-collapse: collapse;
            margin: 20px 0;
            font-size: 14px;
          }
          
          .report-table th, .report-table td {
            border: 1px solid #e9d5ff;
            padding: 10px 12px;
            text-align: left;
          }
          
          .report-table th {
            background-color: #f5f3ff;
            color: #581c87;
            font-weight: bold;
          }
          
          .report-table tr:nth-child(even) {
            background-color: #fafaf9;
          }
          
          @media print {
            body {
              margin: 20px;
              max-width: 100%;
            }
            .no-print {
              display: none;
            }
          }
        </style>
      </head>
      <body>
        <div class="report-header">
          <h1 class="report-title">${language === 'en' ? '🔮 Tarot Spread Interpretation Report' : '🔮 塔罗牌阵解读报告'}</h1>
          <div class="report-subtitle">RIDER-WAITE-SMITH TAROT & PSYCHOLOGY REPORT</div>
        </div>
        
        <div class="meta-info">
          <p><strong>${language === 'en' ? 'Question:' : '占卜问题：'}</strong>“${question}”</p>
          <p><strong>${language === 'en' ? 'Spread Type:' : '牌阵类型：'}</strong>${spreadName}</p>
          <p><strong>${language === 'en' ? 'Export Date:' : '导出日期：'}</strong>${new Date().toLocaleDateString(language === 'en' ? 'en-US' : 'zh-CN', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
        </div>
        
        <h2 class="section-title">${language === 'en' ? '✨ Drawn Cards Layout' : '✨ 牌阵抽选状况'}</h2>
        <div class="cards-grid">
          ${cardListHTML}
        </div>
        
        <h2 class="section-title">${language === 'en' ? '🕯️ Fate Revelation & Deep Interpretation' : '🕯️ 命运启示与深度解读'}</h2>
        <div class="report-body">
          ${interpretationHTML}
        </div>
        
        <div style="text-align: center; margin-top: 50px; color: #a21caf; font-size: 12px; letter-spacing: 1px;" class="no-print">
          ${language === 'en' ? '[ Hint: Please select "Save as PDF" in the printing panel to export the report ]' : '[ 提示：请在弹出的系统打印面板中选择“另存为 PDF”或“Save as PDF”进行导出保存 ]'}
        </div>
      </body>
      </html>
    `);

    printWin.document.close();
    printWin.focus();
    setTimeout(() => {
      printWin.print();
    }, 800);
  };

  // Helper to check if a line is a structural tarot Markdown element
  const isStructural = (line) => {
    if (!line) return false;
    const trimmed = line.trim();
    return (
      /^(?:#{1,6}\s+)/.test(trimmed) ||
      /^[①②③④⑤⑥⑦⑧⑨⑩]/.test(trimmed) ||
      /^[\-\+]\s+/.test(trimmed) ||
      /^\*\s+/.test(trimmed) ||
      /^\d+[\.、\s]/.test(trimmed) ||
      /^[一二三四五六七八九十]+[、\.\s]/.test(trimmed) ||
      /^(?:-{3,}|—{3,}|={3,})$/.test(trimmed) ||
      /^\|/.test(trimmed)
    );
  };

  const isHeadingOrRule = (line) => {
    if (!line) return false;
    const trimmed = line.trim();
    return (
      /^(?:#{1,6}\s+)/.test(trimmed) ||
      /^[①②③④⑤⑥⑦⑧⑨⑩]/.test(trimmed) ||
      /^[一二三四五六七八九十]+[、\.\s]/.test(trimmed) ||
      /^(?:-{3,}|—{3,}|={3,})$/.test(trimmed)
    );
  };

  // Pre-process raw text to merge linebreaks around colons and sentences (Chinese & English)
  const preProcessTarotText = (text) => {
    if (!text) return '';
    
    // 0. Remove empty bold tags and bold tags wrapping ONLY punctuation/spaces
    let processed = text.replace(/\*\*\s*\*\*/g, '');
    processed = processed.replace(/\*\*([，。、：；！？?？,;:\.\(\)（）\s]+)\*\*/g, '$1');
    
    const lines = processed.split('\n').map(l => l.trim());
    const step1Lines = [];
    
    // Pass 1: Merge lines starting with punctuation directly into the previous non-empty line
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (line === undefined || line === null) continue;
      
      if (!line) {
        step1Lines.push('');
        continue;
      }
      
      // Strip leading asterisks to check if the actual content starts with punctuation
      const cleanLine = line.replace(/^\*\*+/, '').trim();
      const startsWithPunct = /^[,，\.。!！\?？;；:：\)）\]\}、]/.test(cleanLine);
      
      if (startsWithPunct && step1Lines.length > 0) {
        let lastIdx = step1Lines.length - 1;
        while (lastIdx >= 0 && step1Lines[lastIdx] === '') {
          lastIdx--;
        }
        if (lastIdx >= 0) {
          step1Lines[lastIdx] = step1Lines[lastIdx] + line;
        } else {
          step1Lines.push(line);
        }
      } else {
        step1Lines.push(line);
      }
    }
    
    // Pass 2: Merge adjacent standard paragraph/list lines (non-structural and non-empty)
    const finalLines = [];
    for (let i = 0; i < step1Lines.length; i++) {
      let current = step1Lines[i];
      if (current === undefined || current === null) continue;
      if (!current) {
        finalLines.push('');
        continue;
      }
      
      while (i < step1Lines.length - 1) {
        const next = step1Lines[i + 1];
        if (next === undefined || next === null) break;
        if (!next.trim()) {
          break; // Next line is empty (hard paragraph break)
        }
        
        const currentTrimmed = current.trim();
        const nextTrimmed = next.trim();
        
        const isNextStruct = isStructural(nextTrimmed);
        const isCurrentHeadOrRule = isHeadingOrRule(currentTrimmed);
        
        // Strip bold indicators to check for next line punctuation
        const cleanNext = nextTrimmed.replace(/^\*\*+/, '').trim();
        const isNextPunct = /^[,，\.。!！\?？;；:：\)）\]\}、]/.test(cleanNext);
        
        // Merge if next is punctuation, OR (next is not a structural block AND current is not a heading/rule)
        if (isNextPunct || (!isNextStruct && !isCurrentHeadOrRule)) {
          const needsSpace = /[a-zA-Z0-9]$/.test(currentTrimmed) && /^[a-zA-Z0-9]/.test(nextTrimmed);
          current = currentTrimmed + (needsSpace ? ' ' : '') + nextTrimmed;
          i++; // Consume the merged line
        } else {
          break;
        }
      }
      
      finalLines.push(current.trim());
    }
    
    return finalLines.join('\n');
  };

return (
    <div className={styles.flowContainer}>
      {step === 'input' && (
        <div className={`${styles.inputPanel} ${isFadingOut ? styles.dissolved : ''}`}>
          <h3 className={styles.panelTitle}>
            {language === 'en' ? 'Please focus on your question and enter it below' : '请在心中默念并输入你的占卜问题'}
          </h3>
          
          <div className={styles.inputWrapper}>
            <input
              type="text"
              className={styles.textInput}
              placeholder={language === 'en' ? 'Enter your confusion in academics, career, or relationships...' : '输入你在学业、事业或感情上面面临的迷茫...'}
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              maxLength={80}
              disabled={isFadingOut}
            />
          </div>

          <button 
            className={styles.confirmBtn} 
            onClick={handleConfirm}
            disabled={!question.trim() || isFadingOut}
          >
            <div className={styles.sheen} />
            <div className={styles.innerBorder}>
              <span className={styles.btnText}>
                {language === 'en' ? 'Confirm & Shuffle' : '确认问题并洗牌'}
              </span>
            </div>
          </button>
        </div>
      )}

      {step === 'shuffle' && (
        <div 
          className={`${styles.shuffleArea} ${(isStacked && !isCutPhaseComplete) || drawStage === 'spreading' || (drawStage === 'complete' && (allowedCardCount === 1 || allowedCardCount === 3 || allowedCardCount === 7)) ? styles.interactive : ''}`}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onClick={handleDeckClick}
        >
          {/* Floating Status Text */}
          {isStacked && !isCutPhaseComplete && (
            <div className={styles.cutPrompt}>
              {language === 'en' ? `Please Cut Cards! (${cutCount}/2)` : `请切牌！（${cutCount}/2）`}
            </div>
          )}

          {isStacked && isCutPhaseComplete && drawStage === 'prompt_complete' && (
            <div className={styles.cutPrompt}>
              {language === 'en' ? 'Card Cutting Complete' : '切牌已完成'}
            </div>
          )}

          {isStacked && isCutPhaseComplete && drawStage === 'spreading' && (
            <div className={styles.cutPrompt}>
              {language === 'en' ? `Please Draw Cards (${selectedCards.length}/${allowedCardCount})` : `请抽牌（${selectedCards.length}/${allowedCardCount}）`}
            </div>
          )}

          {shuffleCards.map((card) => {
            let cardStyle;

            if (isStacked) {
              const currentCX = CX_CUT;
              const S1 = cutIndex1 || 0;
              const activeCutIndex2 = cutIndex2 || 77;
              const S2 = activeCutIndex2 - S1;
              const S3 = 78 - activeCutIndex2;

              const isSelected = selectedCards.includes(card.initialId);

              if (isSelected) {
                if (drawStage === 'complete' && allowedCardCount === 1) {
                  // Single card center-left zoom layout
                  const CX_REVEAL = 500;
                  const CY_REVEAL = 420;
                  const isRevealHovered = hoveredCardId === card.id;
                  const isActive = card.initialId === activeCardId;

                  cardStyle = {
                    left: `${CX_REVEAL - 26}px`,
                    top: `${CY_REVEAL - 44}px`,
                    transform: isRevealHovered
                      ? `rotateX(0deg) rotateZ(0deg) scale(5.6) translateZ(0)`
                      : `rotateX(0deg) rotateZ(0deg) scale(5.3) translateZ(0)`,
                    zIndex: 2200,
                    boxShadow: isActive
                      ? (isRevealHovered ? '0 24px 64px rgba(168, 85, 247, 0.8)' : '0 16px 44px rgba(168, 85, 247, 0.65)')
                      : (isRevealHovered ? '0 16px 36px rgba(168, 85, 247, 0.4)' : '0 8px 24px rgba(168, 85, 247, 0.2)'),
                    transition: 'left 1.2s cubic-bezier(0.25, 1, 0.5, 1), top 1.2s cubic-bezier(0.25, 1, 0.5, 1), transform 0.3s ease-out, box-shadow 0.3s ease-out',
                    cursor: 'pointer',
                  };
                } else if (drawStage === 'complete' && allowedCardCount === 3) {
                  // Triangular spread layout on the left: below is first card, top-left is second, top-right is third
                  // Align Card 1's top edge with the center area of Card 2 & 3, widened further and scaled up
                  const idx = selectedCards.indexOf(card.initialId);
                  const isActive = card.initialId === activeCardId;
                  const isHovered = hoveredCardId === card.id;

                  let x = 500;
                  let y = 420;
                  if (idx === 0) {
                    x = 500;
                    y = 480; // Bottom card center y, shifted down and spaced out
                  } else if (idx === 1) {
                    x = 305; // Left-offset widened from 330 to 305
                    y = 330; // Top cards center y shifted from 340 to 330
                  } else if (idx === 2) {
                    x = 695; // Right-offset widened from 670 to 695
                    y = 330; // Top cards center y shifted from 340 to 330
                  }

                  const targetScale = isHovered ? 3.4 : 3.1;

                  cardStyle = {
                    left: `${x - 26}px`,
                    top: `${y - 44}px`,
                    transform: isHovered
                      ? `rotateX(0deg) rotateZ(0deg) scale(${targetScale}) translateY(-10px) translateZ(0)`
                      : `rotateX(0deg) rotateZ(0deg) scale(${targetScale}) translateZ(0)`,
                    zIndex: isHovered ? 2500 : (isActive ? 2200 : 2000 + idx),
                    boxShadow: isActive
                      ? (isHovered ? '0 24px 56px rgba(168, 85, 247, 0.8)' : '0 16px 40px rgba(168, 85, 247, 0.65)')
                      : (isHovered ? '0 12px 28px rgba(168, 85, 247, 0.45)' : '0 6px 20px rgba(168, 85, 247, 0.25)'),
                    transition: 'left 1.2s cubic-bezier(0.25, 1, 0.5, 1), top 1.2s cubic-bezier(0.25, 1, 0.5, 1), transform 0.3s ease-out, box-shadow 0.3s ease-out',
                    cursor: 'pointer',
                  };
                } else if (drawStage === 'complete' && allowedCardCount === 7) {
                  // Horseshoe / Cross variant spread layout on the left:
                  // Card 1 (Top Center): x = 500, y = 180
                  // Card 2 (Bottom Right): x = 685, y = 540
                  // Card 3 (Bottom Left): x = 315, y = 540
                  // Card 4 (Bottom Center): x = 500, y = 660
                  // Card 5 (Top Left): x = 315, y = 300
                  // Card 6 (Top Right): x = 685, y = 300
                  // Card 7 (Center): x = 500, y = 420
                  const idx = selectedCards.indexOf(card.initialId);
                  const isActive = card.initialId === activeCardId;
                  const isHovered = hoveredCardId === card.id;

                  let x = 500;
                  let y = 420;
                  if (idx === 0) {
                    x = 500;
                    y = 180;
                  } else if (idx === 1) {
                    x = 685;
                    y = 540;
                  } else if (idx === 2) {
                    x = 315;
                    y = 540;
                  } else if (idx === 3) {
                    x = 500;
                    y = 660;
                  } else if (idx === 4) {
                    x = 315;
                    y = 300;
                  } else if (idx === 5) {
                    x = 685;
                    y = 300;
                  } else if (idx === 6) {
                    x = 500;
                    y = 420;
                  }

                  const targetScale = isHovered ? 2.6 : 2.3;

                  cardStyle = {
                    left: `${x - 26}px`,
                    top: `${y - 44}px`,
                    transform: isHovered
                      ? `rotateX(0deg) rotateZ(0deg) scale(${targetScale}) translateY(-8px) translateZ(0)`
                      : `rotateX(0deg) rotateZ(0deg) scale(${targetScale}) translateZ(0)`,
                    zIndex: isHovered ? 2500 : (isActive ? 2200 : 2000 + idx),
                    boxShadow: isActive
                      ? (isHovered ? '0 24px 56px rgba(168, 85, 247, 0.8)' : '0 16px 40px rgba(168, 85, 247, 0.65)')
                      : (isHovered ? '0 12px 28px rgba(168, 85, 247, 0.45)' : '0 6px 20px rgba(168, 85, 247, 0.25)'),
                    transition: 'left 1.2s cubic-bezier(0.25, 1, 0.5, 1), top 1.2s cubic-bezier(0.25, 1, 0.5, 1), transform 0.3s ease-out, box-shadow 0.3s ease-out',
                    cursor: 'pointer',
                  };
                } else {
                  // Normal bottom selection tray (flying/gathering)
                  const k = selectedCards.indexOf(card.initialId);
                  const total = selectedCards.length;
                  const cardSpacing = total > 3 ? 80 : 180;
                  const startX = 800 - (total - 1) * (cardSpacing / 2);
                  const x = startX + k * cardSpacing;
                  const CY_SELECT = 700; 

                  cardStyle = {
                    left: `${x - 26}px`,
                    top: `${CY_SELECT - 44}px`,
                    transform: `rotateX(0deg) rotateZ(0deg) scale(1.8) translateZ(0)`,
                    zIndex: 2000 + k,
                    boxShadow: '0 8px 24px rgba(168, 85, 247, 0.45)',
                    transition: 'left 1.2s cubic-bezier(0.25, 1, 0.5, 1), top 1.2s cubic-bezier(0.25, 1, 0.5, 1), transform 1.2s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.3s ease-out',
                  };
                }
              } else if (drawStage === 'complete') {
                // Collapse unselected cards to the right into a neat stack and dissolve/fade out completely
                const unselectedList = shuffleCards.filter((c) => !selectedCards.includes(c.initialId));
                const uIdx = unselectedList.findIndex((c) => c.initialId === card.initialId);
                const CX_COLLAPSE = 1380; // Moved further right
                const CY_COLLAPSE = 700;  // Aligned with the selected cards vertical center

                cardStyle = {
                  left: `${CX_COLLAPSE - 26}px`,
                  top: `${CY_COLLAPSE - 44}px`,
                  transform: `rotateX(55deg) rotateZ(0deg) translateZ(${uIdx * 0.5}px) scale(2.2) translateZ(0)`,
                  zIndex: 10 + uIdx,
                  boxShadow: 'none',
                  opacity: 0,
                  pointerEvents: 'none',
                  transition: 'left 1.2s cubic-bezier(0.25, 1, 0.5, 1), top 1.2s cubic-bezier(0.25, 1, 0.5, 1), transform 1.2s cubic-bezier(0.25, 1, 0.5, 1), opacity 0.8s ease-in-out',
                };
              } else if (drawStage === 'spreading') {
                // Double concentric overlapping arcs fanned layout (39 cards per arc)
                const isRow2 = card.id >= 39;
                const idx = isRow2 ? card.id - 39 : card.id;
                
                const angle = -38 + idx * (76 / 38); // -38deg to +38deg
                const rad = angle * Math.PI / 180;
                
                const CX_FAN = 800; // Balanced center (aligned with the left: 46% / 800px prompt text visually)
                const CY_FAN = isRow2 ? 1264 : 1164; // Concentric with 100px offset for overlapping
                const R_FAN = 900;
                
                const x = CX_FAN + R_FAN * Math.sin(rad) - 26;
                const y = CY_FAN - R_FAN * Math.cos(rad) - 44;

                const isHovered = hoveredCardId === card.id;

                cardStyle = {
                  left: `${x}px`,
                  top: `${y}px`,
                  transform: isHovered
                    ? `rotateX(20deg) rotateZ(${angle}deg) translateY(-40px) translateZ(40px) scale(2.4)`
                    : `rotateX(20deg) rotateZ(${angle}deg) scale(2.2)`,
                  zIndex: isHovered ? 1000 : 10 + card.id,
                  boxShadow: isHovered ? '0 12px 28px rgba(168, 85, 247, 0.45)' : 'none',
                  transition: 'left 1.2s ease-out, top 1.2s ease-out, transform 0.25s ease-out, box-shadow 0.25s ease-out',
                };
              } else if (drawStage === 'rotating') {
                // Counter-clockwise rotate stack to vertical: rotateZ goes from 60deg to -30deg (CCW rotation)
                cardStyle = {
                  left: `${currentCX - 26}px`,
                  top: `${CY - 44}px`,
                  transform: `rotateX(55deg) rotateZ(-30deg) translateZ(${card.id * 0.8}px) scale(4.0)`,
                  zIndex: 10 + card.id,
                  boxShadow: 'none',
                  transition: 'transform 0.8s ease-in-out',
                };
              } else if (isCutPhaseComplete) {
                // Settle: Single pile at CX_CUT, CY, rotated landscape (60deg)
                cardStyle = {
                  left: `${currentCX - 26}px`,
                  top: `${CY - 44}px`,
                  transform: `rotateX(55deg) rotateZ(60deg) translateZ(${card.id * 0.8}px) scale(4.0)`,
                  zIndex: 10 + card.id,
                  boxShadow: 'none',
                };
              } else if (isMerging) {
                if (mergeStep === 'pile1_to_pile2') {
                  // Pile 1 slides from center (currentCX) to top (currentCX, CY - 220)
                  if (card.id < S1) {
                    cardStyle = {
                      left: `${currentCX - 26}px`,
                      top: `${CY - 220 - 44}px`,
                      transform: `rotateX(55deg) rotateZ(60deg) translateZ(${(S2 + card.id) * 0.8}px) scale(4.0)`,
                      zIndex: 200 + card.id, // BUMP UP: Slide on top of Pile 2
                    };
                  } else if (card.id >= S1 && card.id < activeCutIndex2) {
                    // Pile 2 stays at top (currentCX, CY - 220)
                    cardStyle = {
                      left: `${currentCX - 26}px`,
                      top: `${CY - 220 - 44}px`,
                      transform: `rotateX(55deg) rotateZ(60deg) translateZ(${(card.id - S1) * 0.8}px) scale(4.0)`,
                      zIndex: 100 + (card.id - S1),
                    };
                  } else {
                    // Pile 3 stays at bottom (currentCX, CY + 220)
                    cardStyle = {
                      left: `${currentCX - 26}px`,
                      top: `${CY + 220 - 44}px`,
                      transform: `rotateX(55deg) rotateZ(60deg) translateZ(${(card.id - activeCutIndex2) * 0.8}px) scale(4.0)`,
                      zIndex: 10 + (card.id - activeCutIndex2),
                    };
                  }
                } else if (mergeStep === 'piles_to_pile3') {
                  // Combined Pile 1+2 stack slides from top (currentCX, CY - 220) on top of Pile 3 at bottom (currentCX, CY + 220)
                  if (card.id < S1) {
                    cardStyle = {
                      left: `${currentCX - 26}px`,
                      top: `${CY + 220 - 44}px`,
                      transform: `rotateX(55deg) rotateZ(60deg) translateZ(${(S3 + S2 + card.id) * 0.8}px) scale(4.0)`,
                      zIndex: 300 + card.id, // BUMP UP: Top layer of moving stack
                    };
                  } else if (card.id >= S1 && card.id < activeCutIndex2) {
                    cardStyle = {
                      left: `${currentCX - 26}px`,
                      top: `${CY + 220 - 44}px`,
                      transform: `rotateX(55deg) rotateZ(60deg) translateZ(${(S3 + card.id - S1) * 0.8}px) scale(4.0)`,
                      zIndex: 200 + (card.id - S1), // BUMP UP: Middle layer of moving stack
                    };
                  } else {
                    cardStyle = {
                      left: `${currentCX - 26}px`,
                      top: `${CY + 220 - 44}px`,
                      transform: `rotateX(55deg) rotateZ(60deg) translateZ(${(card.id - activeCutIndex2) * 0.8}px) scale(4.0)`,
                      zIndex: 10 + (card.id - activeCutIndex2),
                    };
                  }
                } else if (mergeStep === 'sliding_back') {
                  // Entire merged deck slides from bottom (currentCX, CY + 220) back to center position (currentCX)
                  let finalZ = card.id;
                  if (card.id >= activeCutIndex2) {
                    finalZ = card.id - activeCutIndex2;
                  } else if (card.id >= S1) {
                    finalZ = S3 + (card.id - S1);
                  } else {
                    finalZ = S3 + S2 + card.id;
                  }
                  
                  // Compute final zIndex layout layers to prevent rendering order flickering
                  let finalZIndex = 10;
                  if (card.id < S1) {
                    finalZIndex = 300 + card.id;
                  } else if (card.id >= S1 && card.id < activeCutIndex2) {
                    finalZIndex = 200 + card.id;
                  } else {
                    finalZIndex = 100 + card.id;
                  }

                  cardStyle = {
                    left: `${currentCX - 26}px`,
                    top: `${CY - 44}px`,
                    transform: `rotateX(55deg) rotateZ(60deg) translateZ(${finalZ * 0.8}px) scale(4.0)`,
                    zIndex: finalZIndex,
                    boxShadow: 'none',
                  };
                }
              } else if (cutCount === 0) {
                // Single Pile - check hover splitting
                const isHoveredSplit = hoveredCutIndex !== null && card.id >= hoveredCutIndex;
                cardStyle = {
                  left: `${currentCX - 26}px`,
                  top: `${CY - 44}px`,
                  transform: isHoveredSplit
                    ? `rotateX(55deg) rotateZ(60deg) translateZ(${(card.id - (hoveredCutIndex || 0)) * 0.8 + 45}px) translateY(-30px) scale(4.0)` // Lift up
                    : `rotateX(55deg) rotateZ(60deg) translateZ(${card.id * 0.8}px) scale(4.0)`,
                  zIndex: 10 + card.id,
                  boxShadow: 'none',
                };
              } else if (cutCount === 1) {
                // Two Piles: Pile 1 (bottom stack) stays at center (currentCX), Pile 2 (top stack) slides directly UP (currentCX, CY - 220)
                const isPile2 = card.id >= cutIndex1;
                const pileY = isPile2 ? CY - 220 : CY;
                
                // Hover splitting active on Pile 2 (top pile / left in logical array but rendered at top!)
                const isHoveredSplit = isPile2 && hoveredCutIndex !== null && card.id >= hoveredCutIndex;
                
                // Normalize Z base so both piles start resting flat on the table
                const zBase = isPile2 ? (card.id - cutIndex1) : card.id;
                cardStyle = {
                  left: `${currentCX - 26}px`,
                  top: `${pileY - 44}px`,
                  transform: isHoveredSplit
                    ? `rotateX(55deg) rotateZ(60deg) translateZ(${(card.id - (hoveredCutIndex || 0)) * 0.8 + 45}px) translateY(-30px) scale(4.0)`
                    : `rotateX(55deg) rotateZ(60deg) translateZ(${zBase * 0.8}px) scale(4.0)`,
                  zIndex: 10 + card.id,
                  boxShadow: 'none',
                };
              } else {
                // Three Piles: 
                // Pile 1 (first cut bottom) stays at Center: (currentCX, CY)
                // Pile 2 (second cut bottom) moves to Top: (currentCX, CY - 220)
                // Pile 3 (second cut top) moves to Bottom: (currentCX, CY + 220)
                const isPile3 = card.id >= cutIndex2;
                const isPile2 = !isPile3 && card.id >= cutIndex1;
                
                const pileX = currentCX;
                const pileY = isPile3 ? CY + 220 : isPile2 ? CY - 220 : CY;
                
                // Normalize Z base for each pile to ground them flat on the table
                const zBase = isPile3 ? (card.id - cutIndex2) : isPile2 ? (card.id - cutIndex1) : card.id;
                cardStyle = {
                  left: `${pileX - 26}px`,
                  top: `${pileY - 44}px`,
                  transform: `rotateX(55deg) rotateZ(60deg) translateZ(${zBase * 0.8}px) scale(4.0)`,
                  zIndex: 10 + card.id,
                  boxShadow: 'none',
                };
              }
            } else if (card.isGathered) {
              cardStyle = {
                left: `${CX_START - 26 + card.gatherOffset.x}px`,
                top: `${CY - 44 + card.gatherOffset.y}px`,
                transform: `rotate(${card.gatherOffset.r}deg)`,
                zIndex: 10 + card.id,
              };
            } else {
              cardStyle = {
                left: `${card.x}px`,
                top: `${card.y}px`,
                transform: `rotate(${card.spin}deg)`,
                zIndex: 10,
              };
            }

            const isSelected = selectedCards.includes(card.initialId);
            const tarotMeta = TAROT_CARDS[card.initialId];

            return (
              <div
                key={card.initialId || card.id}
                className={`${styles.shuffleCard} ${isSelected ? styles.flipped : ''}`}
                style={cardStyle}
                onMouseEnter={() => {
                  if (drawStage === 'spreading' && !isSelected) {
                    setHoveredCardId(card.id);
                  } else if (drawStage === 'complete' && isSelected && (allowedCardCount === 1 || allowedCardCount === 3 || allowedCardCount === 7)) {
                    setHoveredCardId(card.id);
                  }
                }}
                onMouseLeave={() => {
                  setHoveredCardId(null);
                }}
                onClick={() => handleCardClick(card)}
              >
                <div className={styles.cardInner}>
                  <div className={styles.cardFront}>
                    <img
                      src="/塔罗牌面/00背面.png"
                      alt="卡牌背面"
                      className={styles.cardImage}
                    />
                  </div>
                  <div 
                    className={styles.cardBack}
                    style={card.isReversed ? { transform: 'rotateY(180deg) rotateZ(180deg)' } : {}}
                  >
                    <img
                      src={`/塔罗牌面/${tarotMeta.img}`}
                      alt={tarotMeta.name}
                      className={styles.cardImage}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {drawStage === 'complete' && (allowedCardCount === 1 || allowedCardCount === 3 || allowedCardCount === 7) && selectedCards.length === allowedCardCount && (
        (() => {
          // If activeCardId is null, we show the Overall Spread Interpretation (整体解读)
          if (activeCardId === null) {
            // Translate the selected cards to their names
            const cardNames = selectedCards.map(id => {
              const meta = TAROT_CARDS[id];
              const cardObj = shuffleCards.find(c => c.initialId === id);
              const isReversed = cardObj?.isReversed;
              const cardName = language === 'en' ? getEnglishCardName(meta.name) : meta.name;
              const direction = isReversed 
                ? (language === 'en' ? 'Reversed' : '逆位') 
                : (language === 'en' ? 'Upright' : '正位');
              return `${cardName} (${direction})`;
            }).join(language === 'en' ? ', ' : '、');

            const spreadName = allowedCardCount === 1 
              ? (language === 'en' ? 'Single Card' : '单牌') 
              : allowedCardCount === 3 
                ? (language === 'en' ? 'Three Cards' : '三牌三角') 
                : (language === 'en' ? 'Seven Cards' : '七牌十字');

            const formattedDate = new Date().toLocaleDateString(language === 'en' ? 'en-US' : 'zh-CN', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            });

            // Card grid HTML items
            const cardsGridItems = selectedCards.map((id, index) => {
              const meta = TAROT_CARDS[id];
              const cardObj = shuffleCards.find(c => c.initialId === id);
              const isReversed = cardObj?.isReversed;
              
              let posText = "";
              if (allowedCardCount === 3) {
                if (index === 0) posText = language === 'en' ? "Bottom · Core" : "底部 · 核心根基";
                if (index === 1) posText = language === 'en' ? "Left-Top · Obstacle" : "左上 · 外部阻碍";
                if (index === 2) posText = language === 'en' ? "Right-Top · Guidance" : "右上 · 潜在指引";
              } else if (allowedCardCount === 7) {
                if (index === 0) posText = language === 'en' ? "Top · Future" : "顶端 · 未来趋势";
                if (index === 1) posText = language === 'en' ? "Right-Bottom · Support" : "右下 · 外部助力";
                if (index === 2) posText = language === 'en' ? "Left-Bottom · Subconscious" : "左下 · 潜意识根源";
                if (index === 3) posText = language === 'en' ? "Bottom · Reality" : "底端 · 现实基石";
                if (index === 4) posText = language === 'en' ? "Left-Top · Obstacle" : "左上 · 内部阻碍";
                if (index === 5) posText = language === 'en' ? "Right-Top · Change" : "右上 · 近期变化";
                if (index === 6) posText = language === 'en' ? "Center · Current" : "中心 · 当下现状";
              } else {
                posText = language === 'en' ? "Core Significator" : "核心指示牌";
              }

              return (
                <div key={id} className={styles.cardReportItem}>
                  <div className={`${styles.cardImgWrapper} ${isReversed ? styles.reversed : ''}`}>
                    <img src={`/塔罗牌面/${meta.img}`} alt={meta.name} />
                  </div>
                  <div className={styles.cardReportMeta}>
                    <h3>
                      {language === 'en' ? getEnglishCardName(meta.name) : meta.name}{' '}
                      <span className={styles.reversedLabel}>
                        {isReversed ? (language === 'en' ? '(Rev)' : '(逆位)') : (language === 'en' ? '(Up)' : '(正位)')}
                      </span>
                    </h3>
                    <p className={styles.posTag}>{posText}</p>
                  </div>
                </div>
              );
            });

            return (
              <div className={styles.readingPanel}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px' }}>
                  <div className={styles.reportHeader} style={{ flex: 1, textAlign: 'left', borderBottom: '2px solid rgba(168, 85, 247, 0.5)', paddingBottom: '8px', margin: 0 }}>
                    <h1 className={styles.reportTitle}>
                      {language === 'en' ? '🔮 Tarot Spread Interpretation Report' : '🔮 塔罗牌阵解读报告'}
                    </h1>
                    <div className={styles.reportSubtitle}>RIDER-WAITE-SMITH TAROT & PSYCHOLOGY REPORT</div>
                  </div>
                  {!apiLoading && !apiError && apiResult && (
                    <button 
                      onClick={exportToPDF}
                      style={{
                        background: 'rgba(168, 85, 247, 0.25)',
                        border: '1px solid rgba(168, 85, 247, 0.45)',
                        borderRadius: '6px',
                        color: '#e9d5ff',
                        padding: '8px 14px',
                        fontSize: '13px',
                        cursor: 'pointer',
                        fontFamily: 'inherit',
                        fontWeight: 'bold',
                        transition: 'all 0.2s ease',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        marginLeft: '15px'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'rgba(168, 85, 247, 0.45)';
                        e.currentTarget.style.color = '#ffffff';
                        e.currentTarget.style.boxShadow = '0 0 10px rgba(168, 85, 247, 0.3)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'rgba(168, 85, 247, 0.25)';
                        e.currentTarget.style.color = '#e9d5ff';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    >
                      {language === 'en' ? '📥 Export PDF' : '📥 导出 PDF 报告'}
                    </button>
                  )}
                </div>

                <div className={styles.readingContent}>
                  <div className={styles.metaInfo}>
                    <p><strong>{language === 'en' ? 'Question: ' : '占卜问题：'}</strong>{question}</p>
                    <p><strong>{language === 'en' ? 'Spread Type: ' : '牌阵类型：'}</strong>{spreadName} ({allowedCardCount} cards)</p>
                    <p><strong>{language === 'en' ? 'Date: ' : '占卜时间：'}</strong>{formattedDate}</p>
                  </div>

                  <h3 className={styles.sectionTitle}>
                    {language === 'en' ? '✨ Drawn Cards Layout' : '✨ 牌阵抽选状况'}
                  </h3>
                  <div className={styles.cardsGrid}>
                    {cardsGridItems}
                  </div>

                  <h3 className={styles.sectionTitle}>
                    {language === 'en' ? '🕯️ Fate Revelation & Deep Interpretation' : '🕯️ 命运启示与深度解读'}
                  </h3>

                  {apiLoading ? (
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 0', gap: '16px' }}>
                      <div style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '50%',
                        border: '3px solid rgba(168, 85, 247, 0.2)',
                        borderTopColor: '#c084fc',
                        animation: 'tarotSpin 1s linear infinite',
                      }} />
                      <style>{`
                        @keyframes tarotSpin {
                          to { transform: rotate(360deg); }
                        }
                      `}</style>
                      <p style={{ color: '#c084fc', fontSize: '14px', textShadow: '0 0 8px rgba(168, 85, 247, 0.4)', margin: 0, animation: 'tarotPulse 1.5s ease-in-out infinite' }}>
                        {language === 'en' ? 'Connecting celestial energy, interpreting cards...' : '星能链接中，牌意解读中...'}
                      </p>
                      <style>{`
                        @keyframes tarotPulse {
                          0%, 100% { opacity: 0.6; }
                          50% { opacity: 1; }
                        }
                      `}</style>
                    </div>
                  ) : apiError ? (
                    <div style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', padding: '15px', borderRadius: '6px', color: '#fca5a5' }}>
                      <p style={{ margin: '0 0 10px 0', fontSize: '14px' }}>{language === 'en' ? `⚠️ Failed to get divination insight: ${apiError}` : `⚠️ 占卜启示获取失败: ${apiError}`}</p>
                      <button 
                        onClick={fetchOverallReading}
                        style={{
                          background: 'rgba(239, 68, 68, 0.2)',
                          border: '1px solid rgba(239, 68, 68, 0.4)',
                          borderRadius: '4px',
                          color: '#ffffff',
                          padding: '4px 10px',
                          fontSize: '12px',
                          cursor: 'pointer'
                        }}
                      >
                        {language === 'en' ? 'Reconnect Energy' : '重新连接星能'}
                      </button>
                    </div>
                  ) : (
                    <div style={{ marginTop: '5px' }}>
                      {renderFormattedContent(apiResult)}
                    </div>
                  )}
                  
                  {!apiLoading && !apiError && (
                    <div style={{ marginTop: '20px', fontSize: '12px', color: '#a78bfa', background: 'rgba(168, 85, 247, 0.05)', padding: '8px 12px', borderRadius: '4px', border: '1px solid rgba(168, 85, 247, 0.15)' }}>
                      {language === 'en' 
                        ? '💡 Tip: Click any card in the layout on the left to view the detailed interpretation of its position.' 
                        : '💡 提示：你可以点击左侧牌阵中的任意单牌，查看每一张牌对应位置的细节解读。'}
                    </div>
                  )}
                </div>
              </div>
            );
          }

          // Single card detail view
          const activeCardObj = shuffleCards.find(c => c.initialId === activeCardId);
          const activeMeta = TAROT_CARDS[activeCardId];
          if (!activeCardObj || !activeMeta) return null;

          // Position subtitle tagging for 3-card and 7-card spreads
          let positionSubtitle = "";
          if (allowedCardCount === 3) {
            const idx = selectedCards.indexOf(activeCardId);
            if (idx === 0) positionSubtitle = language === 'en' ? "Bottom · Core Foundation" : "底部 · 核心根基";
            if (idx === 1) positionSubtitle = language === 'en' ? "Left-Top · External Obstacles" : "左上 · 外部阻碍";
            if (idx === 2) positionSubtitle = language === 'en' ? "Right-Top · Potential Guidance" : "右上 · 潜在指引";
          } else if (allowedCardCount === 7) {
            const idx = selectedCards.indexOf(activeCardId);
            if (idx === 0) positionSubtitle = language === 'en' ? "Top · Future Trend" : "顶端 · 精神指引 / 未来趋势";
            if (idx === 1) positionSubtitle = language === 'en' ? "Right-Bottom · External Aid" : "右下 · 外部助力 / 他人态度";
            if (idx === 2) positionSubtitle = language === 'en' ? "Left-Bottom · Subconscious Root" : "左下 · 过去成因 / 潜意识根源";
            if (idx === 3) positionSubtitle = language === 'en' ? "Bottom · Reality Foundation" : "底端 · 现实基石 / 物质条件";
            if (idx === 4) positionSubtitle = language === 'en' ? "Left-Top · Internal Obstacle" : "左上 · 主观困惑 / 内部阻碍";
            if (idx === 5) positionSubtitle = language === 'en' ? "Right-Top · Recent Changes" : "右上 · 发展方向 / 近期变化";
            if (idx === 6) positionSubtitle = language === 'en' ? "Center · Current Situation" : "中心 · 当下现状 / 核心自我";
          } else {
            positionSubtitle = language === 'en' ? "Core Significator" : "核心指示牌";
          }

          return (
            <div className={styles.readingPanel}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px' }}>
                <div className={styles.reportHeader} style={{ flex: 1, textAlign: 'left', borderBottom: '2px solid rgba(168, 85, 247, 0.5)', paddingBottom: '8px', margin: 0 }}>
                  <h1 className={styles.reportTitle}>
                    {language === 'en' ? getEnglishCardName(activeMeta.name) : activeMeta.name}{' '}
                    <span style={{ fontSize: '18px', color: '#e879f9' }}>
                      {activeCardObj.isReversed 
                        ? (language === 'en' ? '(Reversed)' : '(逆位)') 
                        : (language === 'en' ? '(Upright)' : '(正位)')}
                    </span>
                  </h1>
                  <div className={styles.reportSubtitle}>
                    {language === 'en' ? `POSITION: ${positionSubtitle.toUpperCase()}` : `对应位置：${positionSubtitle}`}
                  </div>
                </div>
                <button 
                  onClick={() => setActiveCardId(null)}
                  style={{
                    background: 'rgba(168, 85, 247, 0.2)',
                    border: '1px solid rgba(168, 85, 247, 0.4)',
                    borderRadius: '6px',
                    color: '#e9d5ff',
                    padding: '8px 14px',
                    fontSize: '13px',
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                    fontWeight: 'bold',
                    transition: 'all 0.2s ease',
                    marginLeft: '15px'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(168, 85, 247, 0.4)';
                    e.currentTarget.style.color = '#ffffff';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(168, 85, 247, 0.2)';
                    e.currentTarget.style.color = '#e9d5ff';
                  }}
                >
                  {language === 'en' ? '◀ Back to Overall' : '◀ 返回整体解读'}
                </button>
              </div>

              <div className={styles.readingContent}>
                <div className={styles.metaInfo}>
                  <p><strong>{language === 'en' ? 'Question: ' : '占卜问题：'}</strong>{question}</p>
                </div>

                <h3 className={styles.sectionTitle}>
                  {language === 'en' ? '🃏 Card Meaning' : '🃏 牌面含义'}
                </h3>
                <p style={{ margin: '0 0 16px 0', textAlign: 'justify', fontSize: '14.5px', lineHeight: '1.7', color: '#cbd5e1' }}>
                  {getCardMeaning(activeCardId, activeCardObj.isReversed, language)}
                </p>

                <h3 className={styles.sectionTitle}>
                  {language === 'en' ? '🕯️ Fate Revelation' : '🕯️ 命运启示'}
                </h3>
                <p style={{ margin: '0 0 16px 0', textAlign: 'justify', fontSize: '14.5px', lineHeight: '1.7', color: '#cbd5e1' }}>
                  {getCardAdvice(activeCardId, activeCardObj.isReversed, question, language)}
                </p>
              </div>
            </div>
          );
        })()
      )}
    </div>
  );
}
