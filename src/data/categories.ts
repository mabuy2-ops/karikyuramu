import type { Category } from '../types';

export const categories: Category[] = [
  {
    id: 'world',
    label: { ja: '世界史', en: 'World History', zh: '世界历史', ko: '세계사' },
    children: [
      {
        id: 'world-ancient',
        label: { ja: '古代', en: 'Ancient', zh: '古代', ko: '고대' },
        children: [
          { id: 'world-ancient-mesopotamia', label: { ja: 'メソポタミア・エジプト文明', en: 'Mesopotamia & Egypt', zh: '美索不达米亚与埃及', ko: '메소포타미아·이집트 문명' } },
          { id: 'world-ancient-greece', label: { ja: 'ギリシア・ローマ', en: 'Greece & Rome', zh: '希腊与罗马', ko: '그리스·로마' } },
          { id: 'world-ancient-asia', label: { ja: 'アジアの古代文明', en: 'Ancient Asian Civilizations', zh: '亚洲古代文明', ko: '아시아 고대 문명' } },
          { id: 'world-ancient-religion', label: { ja: '諸宗教の成立', en: 'Origins of World Religions', zh: '世界宗教的兴起', ko: '세계 종교의 성립' } },
        ],
      },
      {
        id: 'world-medieval',
        label: { ja: '中世', en: 'Medieval', zh: '中世纪', ko: '중세' },
        children: [
          { id: 'world-medieval-islam', label: { ja: 'イスラーム世界', en: 'Islamic World', zh: '伊斯兰世界', ko: '이슬람 세계' } },
          { id: 'world-medieval-europe', label: { ja: 'ヨーロッパ封建社会', en: 'European Feudalism', zh: '欧洲封建社会', ko: '유럽 봉건 사회' } },
          { id: 'world-medieval-eastasia', label: { ja: '東アジアの変動', en: 'Changes in East Asia', zh: '东亚的变化', ko: '동아시아의 변동' } },
          { id: 'world-medieval-mongol', label: { ja: 'モンゴル帝国', en: 'Mongol Empire', zh: '蒙古帝国', ko: '몽골 제국' } },
        ],
      },
      {
        id: 'world-early-modern',
        label: { ja: '近世', en: 'Early Modern', zh: '近世', ko: '근세' },
        children: [
          { id: 'world-em-renaissance', label: { ja: 'ルネサンス・宗教改革', en: 'Renaissance & Reformation', zh: '文艺复兴与宗教改革', ko: '르네상스·종교개혁' } },
          { id: 'world-em-exploration', label: { ja: '大航海時代', en: 'Age of Exploration', zh: '大航海时代', ko: '대항해 시대' } },
          { id: 'world-em-absolutism', label: { ja: '絶対王政と主権国家', en: 'Absolutism & Nation States', zh: '专制主义与主权国家', ko: '절대왕정과 주권국가' } },
          { id: 'world-em-asia-trade', label: { ja: 'アジアの繁栄と貿易', en: 'Asian Prosperity & Trade', zh: '亚洲的繁荣与贸易', ko: '아시아의 번영과 무역' } },
        ],
      },
      {
        id: 'world-modern',
        label: { ja: '近代', en: 'Modern', zh: '近代', ko: '근대' },
        children: [
          { id: 'world-mod-revolution', label: { ja: '市民革命・産業革命', en: 'Civil & Industrial Revolutions', zh: '市民革命与工业革命', ko: '시민혁명·산업혁명' } },
          { id: 'world-mod-nationalism', label: { ja: '国民国家と帝国主義', en: 'Nation-States & Imperialism', zh: '民族国家与帝国主义', ko: '국민국가와 제국주의' } },
          { id: 'world-mod-ww1', label: { ja: '第一次世界大戦', en: 'World War I', zh: '第一次世界大战', ko: '제1차 세계대전' } },
          { id: 'world-mod-interwar', label: { ja: '戦間期と大恐慌', en: 'Interwar Period & Great Depression', zh: '两次大战之间与大萧条', ko: '전간기와 대공황' } },
          { id: 'world-mod-ww2', label: { ja: '第二次世界大戦', en: 'World War II', zh: '第二次世界大战', ko: '제2차 세계대전' } },
        ],
      },
      {
        id: 'world-contemporary',
        label: { ja: '現代', en: 'Contemporary', zh: '当代', ko: '현대' },
        children: [
          { id: 'world-con-coldwar', label: { ja: '冷戦', en: 'Cold War', zh: '冷战', ko: '냉전' } },
          { id: 'world-con-decolonization', label: { ja: '脱植民地化・第三世界', en: 'Decolonization & Third World', zh: '去殖民化与第三世界', ko: '탈식민지화·제3세계' } },
          { id: 'world-con-globalization', label: { ja: 'グローバル化と現代世界', en: 'Globalization & Contemporary World', zh: '全球化与当代世界', ko: '세계화와 현대 세계' } },
          { id: 'world-con-science', label: { ja: '科学技術の発展', en: 'Scientific & Technological Development', zh: '科学技术的发展', ko: '과학기술의 발전' } },
        ],
      },
    ],
  },
  {
    id: 'japan',
    label: { ja: '日本史', en: 'Japanese History', zh: '日本历史', ko: '일본사' },
    children: [
      {
        id: 'japan-ancient',
        label: { ja: '原始・古代', en: 'Prehistoric & Ancient', zh: '原始·古代', ko: '원시·고대' },
        children: [
          { id: 'japan-ancient-jomon', label: { ja: '縄文・弥生時代', en: 'Jomon & Yayoi Period', zh: '绳文·弥生时代', ko: '조몬·야요이 시대' } },
          { id: 'japan-ancient-yamato', label: { ja: '大和政権と古墳時代', en: 'Yamato State & Kofun Period', zh: '大和政权与古坟时代', ko: '야마토 정권과 고분 시대' } },
          { id: 'japan-ancient-nara', label: { ja: '奈良時代', en: 'Nara Period', zh: '奈良时代', ko: '나라 시대' } },
          { id: 'japan-ancient-heian', label: { ja: '平安時代', en: 'Heian Period', zh: '平安时代', ko: '헤이안 시대' } },
        ],
      },
      {
        id: 'japan-medieval',
        label: { ja: '中世', en: 'Medieval Japan', zh: '中世日本', ko: '중세 일본' },
        children: [
          { id: 'japan-medieval-kamakura', label: { ja: '鎌倉時代', en: 'Kamakura Period', zh: '镰仓时代', ko: '가마쿠라 시대' } },
          { id: 'japan-medieval-muromachi', label: { ja: '室町時代', en: 'Muromachi Period', zh: '室町时代', ko: '무로마치 시대' } },
          { id: 'japan-medieval-sengoku', label: { ja: '戦国時代', en: 'Sengoku Period', zh: '战国时代', ko: '전국 시대' } },
        ],
      },
      {
        id: 'japan-early-modern',
        label: { ja: '近世', en: 'Early Modern Japan', zh: '近世日本', ko: '근세 일본' },
        children: [
          { id: 'japan-em-azuchi', label: { ja: '安土桃山時代', en: 'Azuchi-Momoyama Period', zh: '安土桃山时代', ko: '아즈치모모야마 시대' } },
          { id: 'japan-em-edo', label: { ja: '江戸時代', en: 'Edo Period', zh: '江户时代', ko: '에도 시대' } },
          { id: 'japan-em-culture', label: { ja: '江戸の文化・学問', en: 'Edo Culture & Learning', zh: '江户文化与学问', ko: '에도의 문화·학문' } },
        ],
      },
      {
        id: 'japan-modern',
        label: { ja: '近代', en: 'Modern Japan', zh: '近代日本', ko: '근대 일본' },
        children: [
          { id: 'japan-mod-meiji', label: { ja: '明治維新', en: 'Meiji Restoration', zh: '明治维新', ko: '메이지 유신' } },
          { id: 'japan-mod-taisho', label: { ja: '大正デモクラシー', en: 'Taisho Democracy', zh: '大正民主', ko: '다이쇼 데모크라시' } },
          { id: 'japan-mod-showa', label: { ja: '昭和戦前期', en: 'Pre-war Showa', zh: '昭和战前期', ko: '쇼와 전전기' } },
          { id: 'japan-mod-ww2', label: { ja: '太平洋戦争', en: 'Pacific War', zh: '太平洋战争', ko: '태평양 전쟁' } },
        ],
      },
      {
        id: 'japan-contemporary',
        label: { ja: '現代', en: 'Contemporary Japan', zh: '当代日本', ko: '현대 일본' },
        children: [
          { id: 'japan-con-postwar', label: { ja: '戦後復興', en: 'Postwar Recovery', zh: '战后复兴', ko: '전후 부흥' } },
          { id: 'japan-con-growth', label: { ja: '高度経済成長', en: 'High Economic Growth', zh: '高度经济增长', ko: '고도 경제 성장' } },
          { id: 'japan-con-modern', label: { ja: '現代日本と国際社会', en: 'Modern Japan & International Society', zh: '现代日本与国际社会', ko: '현대 일본과 국제 사회' } },
        ],
      },
    ],
  },
  {
    id: 'general',
    label: { ja: '歴史総合', en: 'General History', zh: '历史综合', ko: '역사 종합' },
    children: [
      {
        id: 'general-themes',
        label: { ja: 'テーマ別', en: 'By Theme', zh: '按主题', ko: '주제별' },
        children: [
          { id: 'general-trade', label: { ja: '交易・交流の歴史', en: 'History of Trade & Exchange', zh: '贸易与交流的历史', ko: '교역·교류의 역사' } },
          { id: 'general-religion', label: { ja: '宗教と文化の伝播', en: 'Spread of Religion & Culture', zh: '宗教与文化的传播', ko: '종교와 문화의 전파' } },
          { id: 'general-science', label: { ja: '科学・技術の歴史', en: 'History of Science & Technology', zh: '科学技术史', ko: '과학·기술의 역사' } },
          { id: 'general-women', label: { ja: '女性と社会', en: 'Women & Society', zh: '女性与社会', ko: '여성과 사회' } },
          { id: 'general-economy', label: { ja: '経済と生活の歴史', en: 'History of Economy & Daily Life', zh: '经济与生活的历史', ko: '경제와 생활의 역사' } },
          { id: 'general-environment', label: { ja: '環境と人類', en: 'Environment & Humanity', zh: '环境与人类', ko: '환경과 인류' } },
        ],
      },
      {
        id: 'general-region',
        label: { ja: '地域別', en: 'By Region', zh: '按地区', ko: '지역별' },
        children: [
          { id: 'general-eastasia', label: { ja: '東アジア', en: 'East Asia', zh: '东亚', ko: '동아시아' } },
          { id: 'general-southasia', label: { ja: '南アジア・東南アジア', en: 'South & Southeast Asia', zh: '南亚与东南亚', ko: '남아시아·동남아시아' } },
          { id: 'general-middleeast', label: { ja: '中東・アフリカ', en: 'Middle East & Africa', zh: '中东与非洲', ko: '중동·아프리카' } },
          { id: 'general-europe', label: { ja: 'ヨーロッパ', en: 'Europe', zh: '欧洲', ko: '유럽' } },
          { id: 'general-americas', label: { ja: 'アメリカ大陸', en: 'The Americas', zh: '美洲大陆', ko: '아메리카 대륙' } },
        ],
      },
    ],
  },
];
