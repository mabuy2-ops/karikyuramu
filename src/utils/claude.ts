import type { WikipediaResult, Level, Language, CurriculumSection } from '../types';

const LEVEL_LABEL: Record<Level, string> = {
  elementary: '小学生（わかりやすい言葉・具体的な例・身近なたとえ話を使う）',
  middle: '中学生（基本的な歴史用語を使い、背景もわかりやすく説明する）',
  high: '高校生（専門用語を使い、歴史的意義や因果関係も含める）',
  adult: '大人・社会人（専門的・多角的な視点・現代社会との関連も含める）',
};

const LANG_LABEL: Record<Language, string> = {
  ja: '日本語',
  en: '英語',
  zh: '中国語（簡体字）',
  ko: '韓国語',
};

export interface GeneratedCurriculum {
  title: string;
  sections: CurriculumSection[];
  positiveHints: string[];
}

export interface TokenUsage {
  inputTokens: number;
  outputTokens: number;
}

// claude-haiku-4-5 の料金 (USD per token)
const PRICE_INPUT_PER_TOKEN = 0.80 / 1_000_000;
const PRICE_OUTPUT_PER_TOKEN = 2.40 / 1_000_000;

export function calcCost(usage: TokenUsage): number {
  return usage.inputTokens * PRICE_INPUT_PER_TOKEN + usage.outputTokens * PRICE_OUTPUT_PER_TOKEN;
}

export async function generateCurriculumFromSources(
  sources: WikipediaResult[],
  level: Level,
  language: Language,
  categoryPath: string[],
  classDuration: number = 60,
  _existingTitle?: string
): Promise<{ curriculum: GeneratedCurriculum; usage: TokenUsage }> {
  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;
  if (!apiKey || apiKey.includes('ここに')) {
    throw new Error('APIキーが設定されていません。.env.localファイルを確認してください。');
  }

  const sourceTexts = sources
    .map((s, i) => `【資料${i + 1}】${s.title}\n${s.extract}`)
    .join('\n\n');

  const prompt = `あなたは歴史教育の専門家です。以下のWikipedia資料をもとに、60分授業用の歴史学習カリキュラムを作成してください。

## 条件
- 対象：${LEVEL_LABEL[level]}
- 出力言語：${LANG_LABEL[language]}
- 分野：${categoryPath.join(' > ') || '（指定なし）'}
- 授業時間：合計${classDuration}分（各セクションのtimeMinutesの合計が必ず${classDuration}分になるよう調整すること）
- 資料に書かれた事実のみを使用すること（情報の捏造・推測は禁止）
- 複数の解釈がある場合は「諸説あり」として両論を紹介する
- ネガティブな出来事にも触れつつ、将来・現代への前向きな繋がりを重視する

## Wikipedia資料
${sourceTexts}

## 出力形式（必ずJSON形式で返すこと）
\`\`\`json
{
  "title": "授業タイトル（資料の内容を反映した具体的なタイトル）",
  "sections": [
    {
      "id": "toc",
      "title": "目次",
      "content": "1. 学習目標\\n2. 概要\\n3. 詳細内容\\n4. 今後の展望\\n5. ワクワクポイント",
      "timeMinutes": 2
    },
    {
      "id": "objectives",
      "title": "学習目標",
      "content": "この授業で学ぶことを3〜5点の箇条書きで記述",
      "timeMinutes": 5
    },
    {
      "id": "overview",
      "title": "概要",
      "content": "資料をもとにした概要（300字程度）",
      "timeMinutes": 8
    },
    {
      "id": "content",
      "title": "詳細内容",
      "content": "資料をもとにした詳細な解説（800〜1200字）。重要な出来事・人物・背景・影響を含める。複数の解釈がある場合は諸説を紹介する。",
      "timeMinutes": 30
    },
    {
      "id": "outlook",
      "title": "今後の展望・将来への活用",
      "content": "この歴史的事実が現代・未来にどう繋がるかを解説（300字程度）",
      "timeMinutes": 10
    },
    {
      "id": "positive",
      "title": "ワクワクポイント・現代への繋がり",
      "content": "生徒が興味を持てる驚きの事実・現代生活との具体的な繋がり（200字程度）",
      "timeMinutes": 5
    }
  ],
  "positiveHints": [
    "現代社会への具体的な繋がりのヒント1",
    "将来の可能性や夢に繋がるヒント2",
    "生徒が驚く意外な事実3"
  ]
}
\`\`\``;

  const response = await fetch('/anthropic-api/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 4096,
      messages: [{ role: 'user', content: prompt }],
    }),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`API エラー (${response.status}): ${err}`);
  }

  const data = await response.json();
  const text: string = data.content?.[0]?.text ?? '';

  const jsonMatch = text.match(/```json\n([\s\S]*?)\n```/) || text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new Error('AIの応答を解析できませんでした。');

  const jsonStr = jsonMatch[1] ?? jsonMatch[0];
  const curriculum = JSON.parse(jsonStr) as GeneratedCurriculum;

  // 合計時間を検証・自動補正
  curriculum.sections = adjustSectionTimes(curriculum.sections, classDuration);

  const usage: TokenUsage = {
    inputTokens: data.usage?.input_tokens ?? 0,
    outputTokens: data.usage?.output_tokens ?? 0,
  };

  return { curriculum, usage };
}

/**
 * セクションの合計時間が classDuration と一致するよう自動補正する。
 * 差分は最も時間の長いセクション（詳細内容）に加減する。
 */
function adjustSectionTimes(
  sections: CurriculumSection[],
  target: number
): CurriculumSection[] {
  const total = sections.reduce((sum, s) => sum + (s.timeMinutes ?? 0), 0);
  const diff = target - total;
  if (diff === 0) return sections;

  // 差分を吸収するセクション（timeMinutes が最大のもの）
  const maxIdx = sections.reduce(
    (maxI, s, i, arr) => ((s.timeMinutes ?? 0) > (arr[maxI].timeMinutes ?? 0) ? i : maxI),
    0
  );

  return sections.map((s, i) =>
    i === maxIdx
      ? { ...s, timeMinutes: Math.max(1, (s.timeMinutes ?? 0) + diff) }
      : s
  );
}
