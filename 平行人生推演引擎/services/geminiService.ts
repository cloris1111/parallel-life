
import { GoogleGenAI, Type } from "@google/genai";
import { UserProfile, OriginalReviewData, ParallelResultData } from "../types";

const API_KEY = process.env.API_KEY || "";

export const analyzeOriginalTimeline = async (profile: UserProfile): Promise<OriginalReviewData> => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const baziInfo = profile.baziString ? `精准八字排盘：${profile.baziString}` : '请根据出生信息自行推算八字';

  const prompt = `
    作为【平行人生推演引擎】，请分析以下用户的原始人生轨迹。
    
    用户基本资料：
    - 性别：${profile.gender === 'male' ? '男' : '女'}
    - 出生日期：${profile.birthDate} ${profile.birthTime} (${profile.isLunar ? '农历' : '公历'})
    - 出生地：${profile.birthPlace}
    - ${baziInfo}
    - 遗憾发生年份：${profile.regretYear}
    - 遗憾发生时的居住地：${profile.regretPlace}
    - 遗憾内容：${profile.regretDescription}

    请执行以下分析：
    1. 基于提供的【精准八字排盘】，深度分析其命理核心、性格特质与在 ${profile.regretYear} 年的流年运势状态。
    2. 回顾 ${profile.regretYear} 年 ${profile.regretPlace} 的具体宏观经济背景（如当地房价、行业变迁、政策红利或冲击）。
    3. 输出【原世界线复盘】：结合其性格、所在地环境、历史波动的合力，分析用户当年为何做出此种选择。

    返回JSON格式：
    {
      "baziAnalysis": {
        "pillars": "${profile.baziString || '四柱数据'}",
        "personality": "简短性格分析",
        "luckStatus": "当年的流年运势分析"
      },
      "macroHistory": "当时所在地与整体历史背景简述",
      "reviewText": "深度复盘文字"
    }
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      tools: [{ googleSearch: {} }]
    }
  });

  try {
    return JSON.parse(response.text || "{}");
  } catch (e) {
    throw new Error("Failed to parse AI response");
  }
};

export const simulateParallelPath = async (
  profile: UserProfile, 
  review: OriginalReviewData
): Promise<ParallelResultData> => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const prompt = `
    作为【平行人生推演引擎】，基于精准八字分析、当时所在地和用户的遗憾，推演一个“遗憾被修正”后的平行结局。

    用户八字：${review.baziAnalysis.pillars}
    当时居住地：${profile.regretPlace}
    原始遗憾：${profile.regretDescription} (发生于 ${profile.regretYear} 年)
    命理根基：${review.baziAnalysis.personality}
    流年运势：${review.baziAnalysis.luckStatus}
    
    推演任务：
    模拟如果用户在 ${profile.regretYear} 年在 ${profile.regretPlace} 做出了正确的、相反的、或者更符合命理的决策（即没有产生这个遗憾），其人生轨迹会如何改变。
    
    推演要求：
    - 逻辑严密：考虑 ${profile.regretPlace} 的历史机遇（如特定年份的拆迁、房价爆发、特区政策等）。
    - 尊重历史：考虑真实走向（如2019年后突发的疫情、行业变迁）。
    - 现实主义：体现“得与失”的守衡。

    返回JSON格式：
    {
      "identity": "2026年的身份与职业",
      "assetValue": "资产估值（需结合 ${profile.regretPlace} 与全国历史涨跌幅计算）",
      "emotionStatus": "情感状态描述",
      "healthValue": 0-100的数值,
      "aiComment": "一针见血的哲理性总结",
      "detailedPath": "从 ${profile.regretYear} 年 ${profile.regretPlace} 抉择点到2026年的关键转折简述"
    }
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      thinkingConfig: { thinkingBudget: 4000 }
    }
  });

  try {
    return JSON.parse(response.text || "{}");
  } catch (e) {
    throw new Error("Failed to parse AI response");
  }
};
