import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { getEnglishCardName } from '../data/tarotData';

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
import styles from './HistoryModal.module.css';

// Markdown-to-HTML parser helper for PDF export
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

export default function HistoryModal({ isOpen, onClose, language }) {
  const [activeTab, setActiveTab] = useState('list'); // 'list' | 'journey'
  const [historyList, setHistoryList] = useState([]);
  const [selectedRecord, setSelectedRecord] = useState(null);
  
  // AI journey state
  const [journeyLoading, setJourneyLoading] = useState(false);
  const [journeyError, setJourneyError] = useState(null);
  const [journeyResult, setJourneyResult] = useState('');

  const [isRendered, setIsRendered] = useState(isOpen);
  const [isClosing, setIsClosing] = useState(false);

  // Load history from localStorage
  useEffect(() => {
    if (isOpen) {
      setIsRendered(true);
      setIsClosing(false);
      
      const saved = localStorage.getItem('tarot_history');
      if (saved) {
        try {
          setHistoryList(JSON.parse(saved).reverse()); // newest first
        } catch (e) {
          console.error(e);
        }
      }
      
      const savedJourney = localStorage.getItem(`tarot_journey_analysis_${language}`);
      if (savedJourney) {
        setJourneyResult(savedJourney);
      }
    } else if (isRendered) {
      setIsClosing(true);
      const timer = setTimeout(() => {
        setIsRendered(false);
        setIsClosing(false);
      }, 450);
      return () => clearTimeout(timer);
    }
  }, [isOpen, isRendered]);

  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // ESC key listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (selectedRecord) {
          setSelectedRecord(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, selectedRecord]);

  if (!isRendered) return null;

  // Delete individual record
  const handleDelete = (id, e) => {
    e.stopPropagation();
    const updated = historyList.filter(rec => rec.id !== id);
    setHistoryList(updated);
    // Reverse back to store chronologically in localStorage
    localStorage.setItem('tarot_history', JSON.stringify([...updated].reverse()));
    
    // Clear journey cache since history changed
    localStorage.removeItem('tarot_journey_analysis_zh');
    localStorage.removeItem('tarot_journey_analysis_en');
    setJourneyResult('');
  };

  // Clear all history
  const handleClearAll = () => {
    if (window.confirm(language === 'en' ? 'Are you sure you want to clear all history records?' : '确定要清空所有的占卜记录吗？')) {
      setHistoryList([]);
      localStorage.removeItem('tarot_history');
      localStorage.removeItem('tarot_journey_analysis_zh');
      localStorage.removeItem('tarot_journey_analysis_en');
      setJourneyResult('');
      setSelectedRecord(null);
    }
  };

  // Generate journey analysis
  const handleGenerateJourney = async () => {
    if (historyList.length < 2) return;
    
    setJourneyLoading(true);
    setJourneyError(null);
    
    try {
      const historySummary = [...historyList].reverse().map((rec, index) => {
        const cardNamesStr = rec.selectedCards.map(cid => {
          const meta = TAROT_CARDS[cid];
          return meta ? meta.name : '';
        }).join(', ');
        return `[Record #${index + 1}] Date: ${new Date(rec.date).toLocaleDateString()}, Question: "${rec.question}", Drawn cards: ${cardNamesStr}`;
      }).join('\n');

      const systemPromptText = language === 'en'
        ? 'You are a professional psychologist and tarot expert specializing in life theme classification and personal growth trajectory analysis.'
        : '你是一位专业的心理学家与塔罗牌专家，擅长对用户的生活主题进行分类，并从时间维度分析其心路历程与成长轨迹。';
      
      const userPrompt = language === 'en'
        ? `The user has conducted multiple divination sessions over time. Here is the chronological history of their questions and cards drawn:

${historySummary}

Please write a comprehensive personal growth and spiritual journey synthesis report. Follow this structure strictly:

## 🏷️ Core Theme Classification
Group and classify all the questions above into 3-5 core life themes (e.g. "Career Exploration", "Emotional Relationships", "Self-Discovery", "Financial Anxiety"). For each theme, list which question records belong to it, and briefly explain why they share this theme.

## 🕰️ Chronological Inner Journey
Trace the user's psychological evolution over time in chronological order. Analyze how their concerns shifted, deepened, or resolved from the first reading to the last. Highlight turning points or recurring patterns in their emotional trajectory.

## 🌱 Growth Summary & Guidance
Provide a compassionate, constructive summary with psychological insights. Help them understand their current life stage and inner state, and offer empowering, actionable advice for the future.

Write in English. Use clean markdown formatting with headings, bullet points, and numbered lists. Do not use raw HTML.`
        : `用户在不同时间进行了多次塔罗占卜，以下是按时间排列的占卜记录：

${historySummary}

请根据这些记录，撰写一份全面的个人成长与心路历程综合分析报告。请严格按照以下结构输出：

## 🏷️ 核心主题分类
将上述所有占卜问题归纳分类为 3-5 个核心生活主题（如「事业探索」「情感关系」「自我认知」「经济焦虑」等）。每个主题下列出属于该分类的问题记录编号，并简要说明它们共享该主题的原因。

## 🕰️ 时间线心路轨迹
按时间顺序追踪用户的心理变化历程。分析他们的关注点如何从第一次占卜到最近一次逐步转移、深化或得到化解。标注情绪轨迹中的转折点或反复出现的模式。

## 🌱 成长总结与前行建议
提供温暖而有建设性的心理学洞察总结。帮助用户理解自己当前的人生阶段与内心状态，并给出赋能性的、可操作的未来建议。

请用中文撰写。使用清晰的 markdown 格式，包含标题、要点列表和编号列表。不要输出原始 HTML。`;

      const response = await fetch('/api/divine', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          messages: [
            { role: 'system', content: systemPromptText },
            { role: 'user', content: userPrompt }
          ],
          aiType: 'deepseek-chat',
          rootAiType: 'xinference',
          chatInfo: userPrompt
        })
      });
      
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || `API returned status ${response.status}`);
      }
      
      if (data.success && data.content) {
        setJourneyResult(data.content);
        localStorage.setItem(`tarot_journey_analysis_${language}`, data.content);
      } else {
        throw new Error(data.error || (language === 'en' ? 'No valid analysis text returned' : '未获取到有效的分析文本'));
      }
    } catch (err) {
      setJourneyError(err.message || 'Failed to fetch');
    } finally {
      setJourneyLoading(false);
    }
  };

  // Render markdown helper inside screen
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
    const lines = rawText.split('\n');
    return lines.map((line, index) => {
      let trimmed = line.trim();
      trimmed = trimmed.replace(/^[,，\.。!！\?？;；:：\)）\]\}、\s]+/, '');
      if (!trimmed || trimmed === '*' || trimmed === '**') {
        return <div key={index} style={{ height: '8px' }} />;
      }
      if (/^(?:-{3,}|—{3,}|={3,})$/.test(trimmed)) {
        return <div key={index} style={{ height: '1px', background: 'linear-gradient(90deg, rgba(168, 85, 247, 0) 0%, rgba(168, 85, 247, 0.25) 20%, rgba(168, 85, 247, 0.25) 80%, rgba(168, 85, 247, 0) 100%)', margin: '12px 0' }} />;
      }
      if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
        const cells = trimmed.split('|').slice(1, -1).map(c => c.trim()).filter(c => c !== '');
        const isHeader = cells.some(c => c.includes('位置') || c.includes('牌面') || c.includes('能量') || c.includes('Position') || c.includes('Card') || c.includes('Energy'));
        if (isHeader) {
          return (
            <div key={index} style={{ display: 'flex', background: 'rgba(168, 85, 247, 0.12)', border: '1px solid rgba(168, 85, 247, 0.3)', borderRadius: '6px', padding: '8px 12px', fontWeight: 'bold', color: '#e9d5ff', marginTop: '12px', gap: '12px' }}>
              {cells.map((cell, idx) => (
                <div key={idx} style={{ flex: idx === 2 ? 2.5 : 1, fontSize: '13.5px' }}>
                  {parseBoldText(cell)}
                </div>
              ))}
            </div>
          );
        }
        return (
          <div key={index} style={{ display: 'flex', background: 'rgba(255, 255, 255, 0.02)', borderBottom: '1px solid rgba(168, 85, 247, 0.1)', padding: '10px 12px', color: '#cbd5e1', gap: '12px', alignItems: 'center' }}>
            {cells.map((cell, idx) => (
              <div key={idx} style={{ flex: idx === 2 || cells.length === 2 ? 2.5 : 1, fontSize: '13.5px' }}>
                {parseBoldText(cell)}
              </div>
            ))}
          </div>
        );
      }

      const headingMatch = trimmed.match(/^(?:#{1,6}\s+)(.*)$/);
      if (headingMatch) {
        return (
          <h4 key={index} style={{ color: '#c084fc', margin: '16px 0 8px', fontSize: '1.1em', fontWeight: 'bold', textShadow: '0 0 6px rgba(168, 85, 247, 0.3)' }}>
            {parseBoldText(headingMatch[1])}
          </h4>
        );
      }

      const numberedMatch = trimmed.match(/^(\d+)[\.、\s]\s*(.*)$/);
      if (numberedMatch) {
        return (
          <div key={index} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', paddingLeft: '10px', margin: '4px 0', lineHeight: '1.6' }}>
            <span style={{ color: '#c084fc', fontWeight: 'bold', fontSize: '14.5px', minWidth: '18px' }}>{numberedMatch[1]}.</span>
            <span style={{ flex: 1, color: '#cbd5e1', fontSize: '14.5px' }}>{parseBoldText(numberedMatch[2])}</span>
          </div>
        );
      }

      const listMatch = trimmed.match(/^[\*\-\+]\s*(.*)$/);
      if (listMatch) {
        return (
          <div key={index} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', paddingLeft: '10px', margin: '4px 0', lineHeight: '1.6' }}>
            <span style={{ color: '#a855f7', marginTop: '2px', fontSize: '14px' }}>•</span>
            <span style={{ flex: 1, color: '#cbd5e1', fontSize: '14.5px' }}>{parseBoldText(listMatch[1])}</span>
          </div>
        );
      }

      return (
        <p key={index} style={{ margin: '0 0 12px 0', lineHeight: '1.7', color: '#cbd5e1', fontSize: '14.5px', textAlign: 'justify' }}>
          {parseBoldText(trimmed)}
        </p>
      );
    });
  };

  // PDF Export for specific history record
  const exportRecordToPDF = (rec) => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    const spreadName = rec.allowedCardCount === 1 
      ? (rec.language === 'en' ? 'Single Card' : '单牌') 
      : rec.allowedCardCount === 3 
        ? (rec.language === 'en' ? 'Three Cards' : '三牌三角') 
        : (rec.language === 'en' ? 'Seven Cards' : '七牌十字');

    const formattedDate = new Date(rec.date).toLocaleDateString(rec.language === 'en' ? 'en-US' : 'zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    const cardListHTML = rec.selectedCards.map((id, index) => {
      const meta = TAROT_CARDS[id];
      if (!meta) return '';
      
      let posText = "";
      if (rec.allowedCardCount === 3) {
        if (index === 0) posText = rec.language === 'en' ? "Bottom · Core" : "底部 · 核心根基";
        if (index === 1) posText = rec.language === 'en' ? "Left-Top · Obstacle" : "左上 · 外部阻碍";
        if (index === 2) posText = rec.language === 'en' ? "Right-Top · Guidance" : "右上 · 潜在指引";
      } else if (rec.allowedCardCount === 7) {
        if (index === 0) posText = rec.language === 'en' ? "Top · Future" : "顶端 · 未来趋势";
        if (index === 1) posText = rec.language === 'en' ? "Right-Bottom · Support" : "右下 · 外部助力";
        if (index === 2) posText = rec.language === 'en' ? "Left-Bottom · Subconscious" : "左下 · 潜意识根源";
        if (index === 3) posText = rec.language === 'en' ? "Bottom · Reality" : "底端 · 现实基石";
        if (index === 4) posText = rec.language === 'en' ? "Left-Top · Obstacle" : "左上 · 内部阻碍";
        if (index === 5) posText = rec.language === 'en' ? "Right-Top · Change" : "右上 · 近期变化";
        if (index === 6) posText = rec.language === 'en' ? "Center · Current" : "中心 · 当下现状";
      } else {
        posText = rec.language === 'en' ? "Core Significator" : "核心指示牌";
      }

      const imgPath = window.location.origin + `/塔罗牌面/${meta.img}`;
      const cardName = rec.language === 'en' ? getEnglishCardName(meta.name) : meta.name;

      return `
        <div class="card-report-item">
          <div class="card-img-wrapper">
            <img src="${imgPath}" alt="${meta.name}" />
          </div>
          <div class="card-report-meta">
            <h3>${cardName}</h3>
            <p class="pos-tag">${posText}</p>
          </div>
        </div>
      `;
    }).join('');

    const lines = rec.apiResult.split('\n');
    let markdownHTML = '';
    let currentTableRows = [];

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
        if (currentTableRows.length > 0) {
          markdownHTML += closeTable(currentTableRows);
          currentTableRows = [];
        }
        return;
      }

      if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
        const cells = trimmed.split('|').slice(1, -1).map(c => c.trim()).filter(c => c !== '');
        if (!/^[\s\-:|]+$/.test(trimmed)) {
          currentTableRows.push(cells);
        }
        return;
      }

      if (currentTableRows.length > 0) {
        markdownHTML += closeTable(currentTableRows);
        currentTableRows = [];
      }

      if (/^(?:-{3,}|—{3,}|={3,})$/.test(trimmed)) {
        markdownHTML += `<hr class="report-hr" />`;
        return;
      }

      const headingMatch = trimmed.match(/^(?:#{1,6}\s+)(.*)$/);
      if (headingMatch) {
        markdownHTML += `<h4 class="report-heading">${parseBoldToHTML(headingMatch[1])}</h4>`;
        return;
      }

      const numberedMatch = trimmed.match(/^(\d+)[\.、\s]\s*(.*)$/);
      if (numberedMatch) {
        const num = numberedMatch[1];
        const content = numberedMatch[2];
        markdownHTML += `<div class="report-list-item"><span class="report-list-num">${num}.</span><span class="report-list-text">${parseBoldToHTML(content)}</span></div>`;
        return;
      }

      const listMatch = trimmed.match(/^[\*\-\+]\s*(.*)$/);
      if (listMatch) {
        const content = listMatch[1];
        markdownHTML += `<div class="report-list-item"><span class="report-list-bullet">•</span><span class="report-list-text">${parseBoldToHTML(content)}</span></div>`;
        return;
      }

      markdownHTML += `<p class="report-p">${parseBoldToHTML(trimmed)}</p>`;
    });

    if (currentTableRows.length > 0) {
      markdownHTML += closeTable(currentTableRows);
    }

    printWindow.document.write(`
      <html>
      <head>
        <title>塔罗牌阵解读报告 - ${spreadName}</title>
        <style>
          @import url('https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@400;700&display=swap');
          body {
            font-family: 'Noto Serif SC', 'Georgia', serif;
            color: #1e1b4b;
            background: #ffffff;
            margin: 0;
            padding: 40px;
            line-height: 1.8;
            font-size: 15px;
          }
          .report-sheet {
            max-width: 800px;
            margin: 0 auto;
          }
          .report-header {
            border-bottom: 3px double #6b21a8;
            padding-bottom: 12px;
            margin-bottom: 25px;
          }
          .report-title {
            font-size: 26px;
            color: #581c87;
            margin: 0 0 4px 0;
            font-weight: 700;
          }
          .report-subtitle {
            font-size: 11px;
            color: #701a75;
            letter-spacing: 2px;
            text-transform: uppercase;
          }
          .meta-info {
            background: #faf5ff;
            border-left: 4px solid #a855f7;
            padding: 12px 16px;
            margin-bottom: 30px;
            font-size: 13.5px;
          }
          .meta-info p {
            margin: 4px 0;
          }
          .section-title {
            font-size: 18px;
            color: #581c87;
            border-bottom: 1px solid #e9d5ff;
            padding-bottom: 4px;
            margin-top: 35px;
            margin-bottom: 20px;
            font-weight: 700;
          }
          .cards-grid {
            display: flex;
            flex-wrap: wrap;
            gap: 20px;
            margin-bottom: 35px;
            justify-content: flex-start;
          }
          .card-report-item {
            display: flex;
            flex-direction: column;
            align-items: center;
            width: 110px;
            background: #faf8ff;
            border: 1px solid #f3e8ff;
            border-radius: 6px;
            padding: 10px;
          }
          .card-img-wrapper {
            width: 85px;
            height: 145px;
            border-radius: 4px;
            overflow: hidden;
            border: 1px solid #e9d5ff;
            background: #ffffff;
          }
          .card-img-wrapper img {
            width: 100%;
            height: 100%;
            object-fit: cover;
          }
          .card-report-meta {
            text-align: center;
            margin-top: 8px;
          }
          .card-report-meta h3 {
            font-size: 13px;
            margin: 0;
            color: #3b0764;
          }
          .pos-tag {
            font-size: 10.5px;
            color: #701a75;
            margin: 2px 0 0 0;
            font-weight: 500;
          }
          .report-p {
            margin: 0 0 16px 0;
            text-align: justify;
          }
          .report-heading {
            font-size: 16px;
            color: #581c87;
            margin: 25px 0 12px 0;
            font-weight: 700;
            border-left: 3px solid #a855f7;
            padding-left: 8px;
          }
          .report-list-item {
            display: flex;
            align-items: flex-start;
            gap: 8px;
            margin: 6px 0;
          }
          .report-list-num {
            color: #6b21a8;
            font-weight: bold;
            min-width: 20px;
          }
          .report-list-bullet {
            color: #6b21a8;
            font-weight: bold;
            font-size: 16px;
            line-height: 1;
          }
          .report-list-text {
            flex: 1;
            text-align: justify;
          }
          .report-hr {
            border: none;
            height: 1px;
            background: linear-gradient(90deg, rgba(168, 85, 247, 0) 0%, rgba(168, 85, 247, 0.2) 20%, rgba(168, 85, 247, 0.2) 80%, rgba(168, 85, 247, 0) 100%);
            margin: 20px 0;
          }
          .report-table {
            width: 100%;
            border-collapse: collapse;
            margin: 20px 0;
          }
          .report-table th, .report-table td {
            border: 1px solid #e9d5ff;
            padding: 10px 12px;
            text-align: left;
            font-size: 13.5px;
          }
          .report-table th {
            background-color: #f5f3ff;
            color: #581c87;
            font-weight: 700;
          }
          .report-table tr:nth-child(even) {
            background-color: #fafaf9;
          }
          @media print {
            body {
              padding: 0;
            }
            .no-print {
              display: none;
            }
          }
        </style>
      </head>
      <body>
        <div class="report-sheet">
          <div class="report-header">
            <h1 class="report-title">${rec.language === 'en' ? '🔮 Tarot Spread Interpretation Report' : '🔮 塔罗牌阵解读报告'}</h1>
            <div class="report-subtitle">RIDER-WAITE-SMITH TAROT & PSYCHOLOGY REPORT</div>
          </div>
          <div class="meta-info">
            <p><strong>${rec.language === 'en' ? 'Question: ' : '占卜问题：'}</strong>${rec.question}</p>
            <p><strong>${rec.language === 'en' ? 'Spread Type: ' : '牌阵类型：'}</strong>${spreadName} (${rec.allowedCardCount} cards)</p>
            <p><strong>${rec.language === 'en' ? 'Date: ' : '占卜时间：'}</strong>${formattedDate}</p>
          </div>
          
          <div class="section-title">${rec.language === 'en' ? '✨ Drawn Cards Layout' : '✨ 牌阵抽选状况'}</div>
          <div class="cards-grid">
            ${cardListHTML}
          </div>

          <div class="section-title">${rec.language === 'en' ? '🕯️ Fate Revelation & Deep Interpretation' : '🕯️ 命运启示与深度解读'}</div>
          <div class="report-body">
            ${markdownHTML}
          </div>
        </div>
        <script>
          window.onload = function() {
            window.print();
          };
        </script>
      </body>
      </html>
    `);
    printWindow.document.close();
  };

  return createPortal(
    <>
      <div className={`${styles.overlay} ${isClosing ? styles.closing : ''}`} onClick={onClose}>
        <div className={`${styles.modal} ${isClosing ? styles.closing : ''}`} onClick={(e) => e.stopPropagation()}>
          
          {/* Header */}
          <div className={styles.modalHeader}>
            <div className={styles.modalTitle}>
              {language === 'en' ? '📖 Destiny Chronicle Journal' : '📖 纪事手帐'}
            </div>
            
            {/* Tabs */}
            {!selectedRecord && (
              <div className={styles.tabsContainer}>
                <button 
                  className={`${styles.tabBtn} ${activeTab === 'list' ? styles.activeTab : ''}`}
                  onClick={() => setActiveTab('list')}
                >
                   {language === 'en' ? 'Destiny Timeline' : '占卜历史'}
                </button>
                <button 
                  className={`${styles.tabBtn} ${activeTab === 'journey' ? styles.activeTab : ''}`}
                  onClick={() => setActiveTab('journey')}
                >
                   {language === 'en' ? 'Spiritual Journey' : '心路历程'}
                </button>
              </div>
            )}
          </div>

          {/* Body Content */}
          <div className={styles.modalBody}>
            {selectedRecord ? (
              /* Sub-view: Detailed single record report */
              <div className={styles.recordDetailView}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                  <button className={styles.backBtn} onClick={() => setSelectedRecord(null)}>
                    {language === 'en' ? '◀ Back to Timeline' : '◀ 返回历史时间线'}
                  </button>
                  <button className={styles.pdfBtn} onClick={() => exportRecordToPDF(selectedRecord)}>
                    {language === 'en' ? '📥 Export PDF' : '📥 导出 PDF 报告'}
                  </button>
                </div>
                
                <div className={styles.detailCard}>
                  <div className={styles.detailHeader}>
                    <h3>{language === 'en' ? '🔮 Historical Divination Reading' : '🔮 历史占卜报告'}</h3>
                    <p style={{ margin: '4px 0 0 0', fontSize: '12px', color: '#a78bfa' }}>
                      {new Date(selectedRecord.date).toLocaleString(language === 'en' ? 'en-US' : 'zh-CN')}
                    </p>
                  </div>
                  
                  <div className={styles.detailMetaInfo}>
                    <p><strong>{language === 'en' ? 'Question: ' : '占卜问题：'}</strong>{selectedRecord.question}</p>
                    <p><strong>{language === 'en' ? 'Spread: ' : '抽选牌阵：'}</strong>{
                      selectedRecord.allowedCardCount === 1 ? (language === 'en' ? 'Single Card' : '单牌') :
                      selectedRecord.allowedCardCount === 3 ? (language === 'en' ? 'Three Cards Triangle' : '三牌三角') :
                      (language === 'en' ? 'Seven Cards Cross' : '七牌十字')
                    }</p>
                  </div>
                  
                  <h4 className={styles.detailSecTitle}>{language === 'en' ? '🃏 Cards Drawn' : '🃏 抽选卡牌'}</h4>
                  <div className={styles.detailCardsGrid}>
                    {selectedRecord.selectedCards.map((cid, idx) => {
                      const meta = TAROT_CARDS[cid];
                      if (!meta) return null;
                      return (
                        <div key={idx} className={styles.detailCardItem}>
                          <div className={styles.detailCardImg}>
                            <img src={`/塔罗牌面/${meta.img}`} alt={meta.name} />
                          </div>
                          <span className={styles.detailCardName}>
                            {language === 'en' ? getEnglishCardName(meta.name) : meta.name}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                  
                  <h4 className={styles.detailSecTitle}>{language === 'en' ? '🕯️ Interpretation Report' : '🕯️ 牌意解读报告'}</h4>
                  <div className={styles.detailTextContent}>
                    {renderFormattedContent(selectedRecord.apiResult)}
                  </div>
                </div>
              </div>
            ) : activeTab === 'list' ? (
              /* Tab 1: Scrollable list of history records */
              <div className={styles.timelineView}>
                {historyList.length === 0 ? (
                  <div className={styles.emptyState}>
                    <p>{language === 'en' ? 'No destiny prints left yet... Ask questions to start your chronicle!' : '星象天球上尚无命运印记... 开始你的占卜来书写你的纪事手账吧！'}</p>
                  </div>
                ) : (
                  <>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                      <span className={styles.recordCount}>
                        {language === 'en' ? `Total ${historyList.length} readings` : `共计 ${historyList.length} 次命运占卜`}
                      </span>
                      <button className={styles.clearAllBtn} onClick={handleClearAll}>
                        {language === 'en' ? '🗑️ Clear All' : '🗑️ 清空全部历史'}
                      </button>
                    </div>
                    
                    <div className={styles.timelineList}>
                      {historyList.map((rec) => {
                        const cardNamesStr = rec.selectedCards.map(cid => {
                          const meta = TAROT_CARDS[cid];
                          return meta ? (language === 'en' ? getEnglishCardName(meta.name) : meta.name) : '';
                        }).join(', ');
                        
                        return (
                          <div key={rec.id} className={styles.timelineItem} onClick={() => setSelectedRecord(rec)}>
                            <div className={styles.timelineBadge}>✦</div>
                            <div className={styles.timelineContent}>
                              <div className={styles.timelineMeta}>
                                <span className={styles.timelineDate}>{new Date(rec.date).toLocaleDateString(language === 'en' ? 'en-US' : 'zh-CN')}</span>
                                <span className={styles.timelineCardsCount}>
                                  {rec.allowedCardCount === 1 ? (language === 'en' ? '1 Card' : '单牌') : 
                                   rec.allowedCardCount === 3 ? (language === 'en' ? '3 Cards' : '三牌') : 
                                   (language === 'en' ? '7 Cards' : '七牌')}
                                </span>
                              </div>
                              <h4 className={styles.timelineQuestion}>"{rec.question}"</h4>
                              <p className={styles.timelineCardsList}>{cardNamesStr}</p>
                              
                              <div className={styles.timelineActions}>
                                <button className={styles.viewLinkBtn}>
                                  {language === 'en' ? 'Read report ➔' : '查看完整解读报告 ➔'}
                                </button>
                                <button className={styles.deleteBtn} onClick={(e) => handleDelete(rec.id, e)} title="Delete">
                                  🗑️
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </>
                )}
              </div>
            ) : (
              /* Tab 2: Spiritual Journey Analysis */
              <div className={styles.journeyView}>
                {historyList.length < 2 ? (
                  <div className={styles.emptyState}>
                    <p style={{ maxWidth: '400px', margin: '0 auto', lineHeight: '1.6' }}>
                      {language === 'en' 
                        ? '⚠️ You need at least 2 divination history records to analyze your psychological development over time.' 
                       : '⚠️ 您的手帐中需要至少有两次命运占卜，星象仪才能提取能量并分析你近期的心理成长与心路历程。'}
                    </p>
                  </div>
                ) : journeyLoading ? (
                  <div className={styles.journeyLoadingContainer}>
                    <div className={styles.journeySpinner} />
                    <p className={styles.journeyLoadingText}>
                      {language === 'en' ? 'Analyzing your spiritual trajectory and life themes...' : '正在汇聚星宿轨迹，提炼心路历程分析中...'}
                    </p>
                  </div>
                ) : journeyError ? (
                  <div className={styles.journeyErrorContainer}>
                    <div className={styles.journeyErrorIcon}>⚠️</div>
                    <p className={styles.journeyErrorText}>
                      {language === 'en' ? 'Failed to generate journey analysis' : '心路历程分析生成失败'}
                    </p>
                    <p className={styles.journeyErrorDetail}>{journeyError}</p>
                    <button className={styles.generateJourneyBtn} onClick={handleGenerateJourney}>
                      {language === 'en' ? '🔄 Retry Analysis' : '🔄 重新尝试分析'}
                    </button>
                  </div>
                ) : journeyResult ? (
                  <div className={styles.journeyResultWrapper}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                      <h3 style={{ color: '#c084fc', margin: 0, fontSize: '16px' }}>
                         {language === 'en' ? '✨ Spiritual Trajectory Analysis' : '✨ 心路历程'}
                      </h3>
                      <button className={styles.regenerateBtn} onClick={handleGenerateJourney}>
                        {language === 'en' ? '🔄 Recalculate Trajectory' : '🔄 重新汇聚能量分析'}
                      </button>
                    </div>
                    
                    <div className={styles.journeyReportScroll}>
                      {renderFormattedContent(journeyResult)}
                    </div>
                  </div>
                ) : (
                  <div className={styles.journeyWelcome}>
                    <p style={{ marginBottom: '20px', fontSize: '14.5px', color: '#cbd5e1', lineHeight: '1.7' }}>
                      {language === 'en'
                        ? 'Through the temporal sequence of your questions, the AI will classify your core themes (e.g. career path, relationship issues) and trace the evolution of your inner state, outlining your growth trajectory.'
                         : '心路历程将读取你这段时间来占卜的全部话题与时间节点，利用心理塔罗整合模型，对你的占卜主题进行宏观分类（如情感抉择、事业焦虑等），并将你的问题按时间脉络串联，分析你近期的潜意识心境变迁与心路历程成长。'}
                    </p>
                    <button className={styles.generateJourneyBtn} onClick={handleGenerateJourney}>
                       {language === 'en' ? '🔮 Generate Spiritual Journey Chronicle' : '🔮 生成心路历程分析'}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className={styles.modalFooter}>
            <button className={styles.closeModalBtn} onClick={onClose}>
               {language === 'en' ? 'Close Chronicle' : '合上手帐'}
            </button>
          </div>

        </div>
      </div>
    </>,
    document.body
  );
}
