/* ==========================================================================
   anon.hk — Three-Layer Application Controller
   Layer 1: ANON HONG KONG (Parody Luxury Streetwear Flagship)
   Layer 2: AVE MUJICA (Hidden Gothic Masquerade Fan Archive)
   Layer 3: PERSONAL WEBAPP TOOLBOX & SITE STUDIO
   ========================================================================== */

(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);

  // ==================== LAYER 1 DATA: ANON HONG KONG ====================
  const PRODUCTS = [
    {
      code: 'AHK-01',
      category: 'tops',
      categoryLabel: '上衣及針織',
      image: './assets/lookbook/ahk-01.png',
      name: 'ANON HONG KONG 寬身重磅短 Tee',
      color: '墨黑底 / 櫻花粉植絨字',
      price: 'HK$ 680',
      tag: '已售罄',
      fabric: '100% 精梳重磅純棉 · 340GSM',
      fit: '落肩微寬剪裁（Chihaya Boxy Fit）',
      origin: '東京打版 · 香港工作室獨立編號',
      notes: '品牌開山之作。靈感源自匆忙塞入倫敦留學行李箱卻依然唔起皺嘅高克重棉質，領口雙針加固，即使喺 Livehouse 前排跳足全場亦絕不變形。'
    },
    {
      code: 'AHK-02',
      category: 'tops',
      categoryLabel: '上衣及針織',
      image: './assets/lookbook/ahk-02.png',
      name: '「絕不逃跑」重磅連帽衛衣',
      color: '水洗炭灰',
      price: 'HK$ 1,480',
      tag: '已售罄',
      fabric: '520GSM 毛圈抓絨純棉 · 酵素石洗',
      fit: '立體雙層風帽 · 隱藏式拇指扣',
      origin: '倫敦 — 東京 — 香港 聯乘限定',
      notes: '專為練團室氣氛凝重卻決定正面迎戰嘅夜晚而設。背後低調印有「LONDON → HONG KONG」航線座標，衫身厚實挺括，給予主唱以外嘅第二主音最強主角氣場。'
    },
    {
      code: 'AHK-03',
      category: 'tops',
      categoryLabel: '上衣及針織',
      image: './assets/lookbook/ahk-03.png',
      name: 'RiNG 抹茶馬海毛針織開衫',
      color: '霧面鼠尾草抹茶綠',
      price: 'HK$ 1,890',
      tag: '候補中',
      fabric: '38% 南非馬海毛 · 32% 美利奴羊毛 · 30% 尼龍',
      fit: '慵懶落肩長袖 · 天然黑蝶貝鈕扣',
      origin: '日本山形縣針織工坊精製',
      notes: '以 Livehouse 吧檯招牌抹茶芭菲為調色基準。毛流感輕盈柔和，適合坐喺角落一邊飲抹茶、一邊聽結他手即興彈奏無名新曲時披上。'
    },
    {
      code: 'AHK-04',
      category: 'accessories',
      categoryLabel: '配飾及袋款',
      image: './assets/lookbook/ahk-04.png',
      name: '假面舞會真絲領巾',
      color: '午夜黑 / 緋紅月蝕提花',
      price: 'HK$ 920',
      tag: '限量 5 件',
      isLimitedCrimson: true,
      isMasqueradeKey: true,
      fabric: '100% 桑蠶斜紋真絲 · 手工捲邊',
      fit: '68 × 68 cm 方形典藏規格',
      origin: '秘密劇場特別企劃 · AVE · HK',
      notes: '系列中最神秘嘅單品，僅製作五條。黑底暗紅星芒與齒輪提花織紋喺舞台側光下會浮現血月光澤；據聞只有獲邀踏入假面舞會嘅觀演者，先讀得明內襯洗水標上嘅拉丁暗語。'
    },
    {
      code: 'AHK-05',
      category: 'accessories',
      categoryLabel: '配飾及袋款',
      image: './assets/lookbook/ahk-05.png',
      name: 'Livehouse 機能斜孭袋',
      color: '啞面防潑水尼龍黑',
      price: 'HK$ 1,250',
      tag: '已售罄',
      fabric: 'CORDURA® 500D 彈道尼龍 · Fidlock 磁吸扣',
      fit: '可容納單顆效果器、備用弦線及 11 吋平板',
      origin: '香港工作室小批量手作',
      notes: '散場後穿越旺角與銅鑼灣霓虹雨夜嘅隨身裝備。內設獨立絨布隔層保護撥片盒與耳機，快拆肩帶可於三秒內切換單肩或貼背模式。'
    },
    {
      code: 'AHK-06',
      category: 'outerwear',
      categoryLabel: '外套',
      image: './assets/lookbook/ahk-06.png',
      name: '維港微雨長身乾濕褸',
      color: '石灰色高密斜紋棉',
      price: 'HK$ 3,600',
      tag: '典藏系列',
      fabric: '雙股高密度防潑水嘎巴甸棉 · 銅氨絲內裡',
      fit: '過膝流線輪廓 · 可拆式防風領片',
      origin: 'AW26 壓軸編號作品',
      notes: '致敬某個春日下午突如其來嘅一場大雨。高密斜紋布料能從容擋開海風與微雨，讓你就算唔記得帶遮，行過天星碼頭依然保持體面。'
    }
  ];

  // ==================== LAYER 2 DATA: AVE MUJICA ====================
  const STAGE_DIALOGUES = [
    {
      speaker: 'OBLIVIONIS · 忘卻之神',
      jp: '「ようこそ。Ave Mujica の世界へ——今宵、憂いも過去もすべて假面の彼方へ。」',
      zh: '歡迎蒞臨 Ave Mujica 嘅世界——今夜，且將一切憂傷與過往盡數交付假面彼端。'
    },
    {
      speaker: 'AMORIS / TIMORIS / MORTIS',
      jp: '「愛では足りないの？」「恐れでは？」「……私が、あなたに死を与えましょう。」',
      zh: '「難道愛還不足夠嗎？」「恐懼亦非你所求？」「……那麼，由我賜予你死亡吧。」'
    },
    {
      speaker: 'DOLORIS · 悲嘆之歌姬',
      jp: '「あなたを忘れる。あなたのそばにいられるなら、この悲しみさえもすべて忘れる。」',
      zh: '我願將你遺忘。只要能留喺你身旁，就連這份悲嘆本身，我亦甘願徹底忘卻。'
    },
    {
      speaker: 'MORTIS · 鏡中低語',
      jp: '「怖がらないで、睦。舞台の上では、私が全部引き受けてあげるから。」',
      zh: '唔使驚，睦。只要站上舞台，所有目光與傷痛都由我替你承受。'
    },
    {
      speaker: 'OBLIVIONIS · 終焉宣言',
      jp: '「たとえ皆が忘れようとも、忘却の神たる私だけは決して忘れない。黄昏の楽園に君臨し続けよう。」',
      zh: '縱使眾人皆忘，唯獨身為忘卻之神嘅我絕不遺忘。直至世界迎來終結之時，我將永遠君臨這座黃昏樂園。'
    }
  ];

  const MEMBERS = [
    {
      id: 'oblivionis',
      roman: 'I',
      codename: 'Oblivionis',
      codenameJp: 'オブリビオニス',
      mare: 'Lacus Oblivionis · 忘卻之湖',
      latinMeaning: 'Oblivio（忘卻 / 救贖之主宰）',
      instrument: 'Keyboard & Band Architect',
      realName: '豐川祥子（Sakiko Togawa）',
      cv: '高尾奏音（Kanon Takao）',
      maskedTitle: 'Oblivionis — 忘卻之神',
      maskedQuote: '「賽は投げられた。退路など最初から存在しませんわ。」',
      maskedDesc: '統率假面舞會嘅創造主與總編劇。端坐於管風琴與雙層鍵盤之後，以古典交響結合哥德金屬編織出宏大而冷冽嘅黃昏樂園，許諾賜予迷途人偶短暫卻完滿嘅忘卻。',
      unmaskedTitle: '豐川祥子 — 背負殘響嘅造神者',
      unmaskedQuote: '「私は……神さまになりたかった。誰にも傷つけられない、完璧な舞台の主に。」',
      unmaskedDesc: '前 CRYCHIC 鍵盤手兼創團者。家道中落與父親沉淪令少女一夜長大，親手埋葬春日舊夢後，以近乎自毀嘅責任感獨力組建 Ave Mujica。經歷解散與重逢後，明知樂園虛幻，仍選擇背負五人嘅命運繼續奏響樂章。'
    },
    {
      id: 'doloris',
      roman: 'II',
      codename: 'Doloris',
      codenameJp: 'ドロリス',
      mare: 'Lacus Doloris · 悲嘆之湖',
      latinMeaning: 'Dolor（悲嘆 / 哀愁之詠嘆）',
      instrument: 'Lead Guitar & Vocals',
      realName: '三角初華（Uika Misumi）',
      cv: '佐佐木李子（Rico Sasaki）',
      maskedTitle: 'Doloris — 悲嘆之騎士',
      maskedQuote: '「月光の下で歌いましょう、二度と夜が明けないように。」',
      maskedDesc: '佇立於血月聚光燈中央嘅主唱兼主音結他手。清澈高亢而帶撕裂感嘅嗓音貫穿重型雙踏與弦樂，扮演踏入樂園祈求忘卻苦痛嘅旅人。',
      unmaskedTitle: '三角初華 — 仰望星辰嘅獨白者',
      unmaskedQuote: '「祥子ちゃんが必要としてくれるなら、私はどんな嘘でも本物にしてみせる。」',
      unmaskedDesc: '人氣偶像組合 sumimi 成員。溫柔完美嘅營業笑容背後，隱藏住對祥子近乎偏執嘅傾慕與身世秘密——第 11 幕長達二十分鐘嘅獨白揭開咗溫柔表象下最深沉嘅孤寂與執念。'
    },
    {
      id: 'mortis',
      roman: 'III',
      codename: 'Mortis',
      codenameJp: 'モーティス',
      mare: 'Lacus Mortis · 死亡之湖',
      latinMeaning: 'Mors（死亡 / 寂靜之終幕）',
      instrument: '7-String Rhythm Guitar',
      realName: '若葉睦（Mutsumi Wakaba）',
      cv: '渡瀨結月（Yuzuki Watase）',
      maskedTitle: 'Mortis — 死亡之騎士',
      maskedQuote: '「眠りなさい。痛みも言葉も届かない深淵で。」',
      maskedDesc: '手持七弦結他嘅沉默人偶。低頻兇悍嘅 Riff 構築出樂團最沉重嘅金屬骨架，喺舞台劇幕間以毫無波瀾嘅語調宣告終結與安息。',
      unmaskedTitle: '若葉睦 ⇄ Mortis — 雙面手鏡中嘅共生',
      unmaskedQuote: '「ギターが歌ってくれないと、私……どうすればいいか分からない。」',
      unmaskedDesc: '演藝世家之女，寡言內斂、總將罪咎攬上身。喺巨大壓力下覺醒出善於交際與表演嘅人格「Mortis」以保護脆弱嘅本體；歷經內心崩塌與重返舞台後，睦喺謝幕手鏡之中看見 Mortis 對自己露出和解嘅微笑。'
    },
    {
      id: 'timoris',
      roman: 'IV',
      codename: 'Timoris',
      codenameJp: 'ティモリス',
      mare: 'Lacus Timoris · 恐懼之湖',
      latinMeaning: 'Timor（恐懼 / 戒律之守衛）',
      instrument: '5-String Bass',
      realName: '八幡海鈴（Umiri Yahata）',
      cv: '岡田夢以（Mei Okada）',
      maskedTitle: 'Timoris — 恐懼之騎士',
      maskedQuote: '「忘却の女神よ、私をあなたの騎士に。」',
      maskedDesc: '以五弦低音結他精準鎖死節奏脈搏嘅冷峻騎士。指彈與撥片切換冷酷無情，如同舞台上永不失誤嘅發條鐘擺。',
      unmaskedTitle: '八幡海鈴 — 渴望歸宿嘅傭兵',
      unmaskedQuote: '「信用されたいんです。……もう二度と、居場所を失わないために。」',
      unmaskedDesc: '同時兼任三十支樂團支援樂手嘅完美主義者。用絕對守時與職業距離掩飾內心對「不被需要」嘅深層恐懼；當 Ave Mujica 分崩離析又再度重聚，終於卸下傭兵防備，展露真正屬於樂團成員嘅滿足神情。'
    },
    {
      id: 'amoris',
      roman: 'V',
      codename: 'Amoris',
      codenameJp: 'アモーリス',
      mare: 'Sinus Amoris · 愛之灣',
      latinMeaning: 'Amor（愛慾 / 狂熱之鼓動）',
      instrument: 'Drums',
      realName: '祐天寺若麥（Nyamu Yūtenji）',
      cv: '米澤茜（Akane Yonezawa）',
      maskedTitle: 'Amoris — 愛之騎士',
      maskedQuote: '「愛こそが舞台を燃やす最後の毒薬でしょう？」',
      maskedDesc: '駕馭高速雙踏與華麗過門嘅狂熱鼓手。以極具侵略性嘅節拍推進整場假面歌劇，質問眾人「難道愛還不足夠嗎？」。',
      unmaskedTitle: '祐天寺にゃむ — 直視怪物嘅野心家',
      unmaskedQuote: '「数字も話題も全部欲しい……なのに、あの子の演技から目が離せない！」',
      unmaskedDesc: '以美妝網紅「にゃむち」身份活躍嘅野心少女，於武道館演出親手扯下假面引爆風暴。原本只為流量與名氣而來，卻喺目睹若葉睦深不可測嘅演技怪物本質後深受震撼，選擇不逃避地留喺舞台磨礪自身對表演嘅真愛。'
    }
  ];

  const DISCOGRAPHY = [
    {
      id: 'alea',
      type: '1st Mini-Album · BRMM-10672',
      title: 'Alea jacta est',
      year: '2023.09',
      note: '拉丁語意為「骰子已被擲下」。從首曲《黒のバースデイ》嘅管風琴與雙踏轟鳴開始，宣告 BanG Dream! 史上最華麗陰鬱嘅哥德交響金屬樂團正式降臨。',
      tracks: [
        { title: '黒のバースデイ (Black Birthday)', len: '3:47' },
        { title: 'ふたつの月 ~Deep Into The Forest~', len: '4:21' },
        { title: "Choir 'S' Choir", len: '4:39' },
        { title: '神さま、バカ', len: '3:34' },
        { title: 'Mas?uerade Rhapsody Re?uest', len: '4:03' },
        { title: 'Ave Mujica', len: '4:16' }
      ]
    },
    {
      id: 'subarashiki',
      type: '1st Single · BRMM-10784',
      title: '素晴らしき世界 でも どこにもない場所',
      year: '2024.04',
      note: '歌頌「無比美好卻無處容身嘅世界」。弦樂四重奏與七弦結他交織出華麗而窒息嘅戲劇張力，B 面曲《Angles》則展現幾何般冷冽嘅變拍編曲。',
      tracks: [
        { title: '素晴らしき世界 でも どこにもない場所', len: '4:31' },
        { title: 'Angles', len: '4:35' }
      ]
    },
    {
      id: 'elements',
      type: '2nd Mini-Album · BRMM-10836',
      title: 'ELEMENTS',
      year: '2024.10',
      note: '以古典鍊金術四元素（火 △、風 🜁、水 ▽、土 🜃）與第五元素《Ether》構築嘅概念迷你專輯，將五位成員各自潛藏嘅情感暗流化為五首交響金屬詩篇。',
      tracks: [
        { title: 'Symbol I : △ (Fire)', len: '5:12' },
        { title: 'Symbol II : Air', len: '3:33' },
        { title: 'Symbol III : ▽ (Water)', len: '4:16' },
        { title: 'Symbol IV : Earth', len: '3:59' },
        { title: 'Ether', len: '4:46' }
      ]
    },
    {
      id: 'killkiss',
      type: '2nd Single · TV Anime OP/ED · BRMM-10885',
      title: 'KiLLKiSS',
      year: '2025.01',
      note: 'TV 動畫《BanG Dream! Ave Mujica》片頭與片尾主題曲單曲。《KiLLKiSS》以疾走弦樂直刺假面崩解瞬間；《Georgette Me, Georgette You》則如薄紗般纏繞哀婉餘韻。',
      tracks: [
        { title: 'KiLLKiSS', len: '3:28' },
        { title: 'Georgette Me, Georgette You', len: '3:54' }
      ]
    },
    {
      id: 'completeness',
      type: '1st Full Album · BRMM-10912',
      title: 'Completeness',
      year: '2025.04',
      note: '收錄動畫全十三話核心劇中曲嘅首張完整專輯。從囚禁執念嘅《Imprisoned XII》、審判般宏大嘅五分鐘史詩《Crucifix X》，到終幕仰望星空嘅《天球のMúsica》，完成假面舞會嘅破滅與重生。',
      tracks: [
        { title: 'KiLLKiSS', len: '3:28' },
        { title: 'Georgette Me, Georgette You', len: '3:54' },
        { title: 'Imprisoned XII', len: '3:08' },
        { title: 'Crucifix X', len: '5:00' },
        { title: '八芒星ダンス (Octagram Dance)', len: '3:49' },
        { title: '顔 (Alter Ego)', len: '4:02' },
        { title: '天球(そら)のMúsica (Musica Caelestis)', len: '4:39' }
      ]
    },
    {
      id: 'avemusica',
      type: 'Best Album & Theatrical Era',
      title: 'Ave Música // prima aurora',
      year: '2026.08 – 10',
      note: '邁向劇場版《prima aurora》與新章嘅精選里程碑。喺承認樂團自身脆弱與無常之後，五人依然選擇披上華服，喺黎明前最深沉嘅夜色中奏響神聖樂章。',
      tracks: [
        { title: 'DIVINE', len: '4:12' },
        { title: 'The Whole Blue World', len: '4:26' },
        { title: '蒼い瞳の中に (Aoi Hitomi no Naka ni)', len: '4:41' },
        { title: "'S/' The Way", len: '3:52' },
        { title: 'Sophie', len: '3:18' }
      ]
    }
  ];

  const THEATRICAL_ACTS = [
    {
      num: 'ACTUS I · SUB ROSA & EXITUS',
      title: '第一幕：武道館假面揭落',
      desc: '以史上最快主流出道之姿登上日本武道館，卻喺聚光燈最高潮處由 Amoris 親手掀開面具。匿名神話一夜瓦解，五人各自懷抱嘅秘密與裂痕被迫暴露於世人眼前。'
    },
    {
      num: 'ACTUS II · SPECULUM MORTIS',
      title: '第二幕：春日亡靈與雙面鏡',
      desc: '樂園崩塌後嘅漫長雨季。若葉睦與「Mortis」喺鏡像深淵中爭奪身體主導權，而昔日 CRYCHIC 嘅最後一曲《春日影》終於讓祥子與過往正式告別。'
    },
    {
      num: 'ACTUS III · SOLILOQUIUM DOLORIS',
      title: '第三幕：觀星者嘅二十分鐘獨白',
      desc: '舞台只餘下一束冷白追光。初華以近乎舞台劇獨角戲嘅方式剖白身世與對祥子嘅執著——哪怕被遺忘、哪怕活喺謊言之中，亦要守護兩人仰望過嘅同一片夜空。'
    },
    {
      num: 'ACTUS IV · PARADISUS CREPUSCULI',
      title: '第四幕：君臨黃昏樂園',
      desc: '與 MyGO!!!!! 直面傷痕走向未來嘅道路相對，Ave Mujica 選擇明知虛幻仍昂首踏入幻想。五位騎士重披戰袍，由忘卻之神親自見證永不落幕嘅假面狂想曲。'
    }
  ];

  // ==================== STATE ====================
  let currentLayer = 'storefront';
  let storefrontCategory = 'all';
  let waitlistCodes = new Set(JSON.parse(sessionStorage.getItem('anon_hk_waitlist') || '[]'));

  let dialogueIdx = 0;
  let activeMemberId = 'oblivionis';
  let unmaskedMode = false;
  let activeReleaseId = 'completeness';

  const DEFAULT_CFG = { owner: 'awch2000-ai', repo: 'anon.hk', branch: 'main', token: '', geminiKey: '' };
  const STORAGE_KEY = 'anon_hk_studio_cfg_v1';
  let appsData = [];
  let selectedCategory = 'All';

  // ==================== TOAST HELPER ====================
  let toastTimer = null;
  function showToast(msg) {
    const el = $('siteToast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('is-hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('is-hidden'), 2800);
  }

  // ==================== LAYER SWITCHING & CURTAIN TRANSITION ====================
  let isTransitioning = false;

  function applyLayerDOM(targetLayer) {
    currentLayer = targetLayer;
    document.body.dataset.layer = targetLayer;

    $('storefrontLayer').classList.toggle('is-hidden', targetLayer !== 'storefront');
    $('mujicaLayer').classList.toggle('is-hidden', targetLayer !== 'mujica');
    $('vaultLayer').classList.toggle('is-hidden', targetLayer !== 'vault');

    if (targetLayer === 'storefront') {
      document.title = 'ANON HONG KONG — 官方旗艦店';
    } else if (targetLayer === 'mujica') {
      document.title = 'Ave Mujica — Masquerade Sanctum';
    } else if (targetLayer === 'vault') {
      document.title = 'anon.hk — 私人工具箱';
      updateStudioStatusUI();
      loadApps();
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function switchLayer(targetLayer, { theatrical = false, epigraph = '', title = '' } = {}) {
    if (targetLayer === currentLayer || isTransitioning) return;
    closeGarmentModal();

    if (!theatrical) {
      applyLayerDOM(targetLayer);
      return;
    }

    isTransitioning = true;
    const veil = $('curtainVeil');
    $('curtainEpigraph').textContent = epigraph || 'ALEA JACTA EST';
    $('curtainTitle').textContent = title || 'ようこそ。Ave Mujica の世界へ';
    veil.classList.add('is-active');

    setTimeout(() => {
      applyLayerDOM(targetLayer);
    }, 740);

    setTimeout(() => {
      veil.classList.remove('is-active');
      isTransitioning = false;
    }, 1360);
  }

  // ==================== LAYER 1: ANON HONG KONG ====================
  function updateWaitlistBadge() {
    $('waitlistCount').textContent = String(waitlistCodes.size);
  }

  function renderStorefrontProducts() {
    const filtered = storefrontCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === storefrontCategory);

    $('productGrid').innerHTML = filtered.map((p) => `
      <article class="ahk-card" data-product-code="${p.code}" tabindex="0" role="button" aria-label="檢視 ${p.name}">
        <div class="ahk-card-frame">
          <div class="ahk-card-badge-row">
            <span class="ahk-card-serial">${p.code}</span>
            <span class="ahk-card-status ${p.isLimitedCrimson ? 'ahk-card-status--limited' : ''}">${p.tag}</span>
          </div>
          <img src="${p.image}" alt="${p.name}" class="ahk-card-img" loading="lazy" />
        </div>
        <div class="ahk-card-meta">
          <div>
            <h3 class="ahk-card-title">${p.name}</h3>
            <p class="ahk-card-color">${p.color}</p>
          </div>
          <span class="ahk-card-price">${p.price}</span>
        </div>
      </article>
    `).join('');

    document.querySelectorAll('[data-product-code]').forEach((card) => {
      const open = () => openGarmentModal(card.dataset.productCode);
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });
  }

  let activeProductCode = null;
  function openGarmentModal(code) {
    const product = PRODUCTS.find((p) => p.code === code);
    if (!product) return;
    activeProductCode = product.code;

    $('garmentModalImg').src = product.image;
    $('garmentModalImg').alt = product.name;
    $('garmentModalCode').textContent = `${product.code} · ${product.categoryLabel}`;
    $('garmentModalTitle').textContent = product.name;
    $('garmentModalPrice').textContent = `${product.price} · ${product.tag}`;
    $('garmentModalNotes').textContent = product.notes;
    $('garmentSpecFabric').textContent = product.fabric;
    $('garmentSpecFit').textContent = product.fit;
    $('garmentSpecOrigin').textContent = product.origin;

    const inList = waitlistCodes.has(product.code);
    $('garmentWaitlistBtn').textContent = inList ? '✓ 已登記私人候補名單' : '加入私人候補名單';

    // Diegetic Easter Egg on AHK-04 Masquerade Silk Scarf
    $('garmentMasqueradeInvite').classList.toggle('is-hidden', !product.isMasqueradeKey);

    $('garmentModal').classList.remove('is-hidden');
    document.body.classList.add('modal-open');
  }

  function closeGarmentModal() {
    $('garmentModal').classList.add('is-hidden');
    document.body.classList.remove('modal-open');
    activeProductCode = null;
  }

  function initStorefront() {
    updateWaitlistBadge();
    renderStorefrontProducts();

    document.querySelectorAll('[data-ahk-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        storefrontCategory = btn.dataset.ahkFilter;
        document.querySelectorAll('[data-ahk-filter]').forEach((b) =>
          b.classList.toggle('is-active', b === btn)
        );
        renderStorefrontProducts();
      });
    });

    $('showroomNavBtn').addEventListener('click', () =>
      showToast('中環安蘭街私人陳列室本季預約已滿，敬請留意下季通知。')
    );
    $('waitlistNavBtn').addEventListener('click', () => {
      if (!waitlistCodes.size) {
        showToast('你的私人候補清單目前為空，可點擊任何單品登記候補。');
      } else {
        showToast(`已登記 ${waitlistCodes.size} 件 AW26 單品候補（編號：${Array.from(waitlistCodes).join(', ')}）。`);
      }
    });
    $('heroWaitlistBtn').addEventListener('click', () =>
      showToast('已將你加入 AW26「迷失維港」私人預覽候補名單。')
    );

    $('footerIgBtn').addEventListener('click', () =>
      showToast('Instagram：@anon.hongkong（僅限獲邀追蹤者檢視）')
    );
    $('footerPressBtn').addEventListener('click', () =>
      showToast('造型借拍及媒體查詢：atelier@anon.hk')
    );
    $('footerShippingBtn').addEventListener('click', () =>
      showToast('所有編號單品均由香港工作室以防潮黑盒直送倫敦、東京及全球。')
    );

    $('closeGarmentModalBtn').addEventListener('click', closeGarmentModal);
    $('garmentModal').addEventListener('click', (e) => {
      if (e.target === $('garmentModal')) closeGarmentModal();
    });

    $('garmentWaitlistBtn').addEventListener('click', () => {
      if (!activeProductCode) return;
      if (waitlistCodes.has(activeProductCode)) {
        waitlistCodes.delete(activeProductCode);
        showToast(`已從候補清單移除 ${activeProductCode}。`);
      } else {
        waitlistCodes.add(activeProductCode);
        showToast(`已登記 ${activeProductCode} 私人補貨通知。`);
      }
      sessionStorage.setItem('anon_hk_waitlist', JSON.stringify(Array.from(waitlistCodes)));
      updateWaitlistBadge();
      $('garmentWaitlistBtn').textContent = waitlistCodes.has(activeProductCode)
        ? '✓ 已登記私人候補名單'
        : '加入私人候補名單';
    });

    // Trigger 1 to Ave Mujica: Woven care-label button inside AHK-04 Masquerade Scarf
    $('unveilMasqueradeBtn').addEventListener('click', () => {
      switchLayer('mujica', {
        theatrical: true,
        epigraph: 'ACTUS I · ALEA JACTA EST',
        title: 'ようこそ。Ave Mujica の世界へ'
      });
    });

    // Trigger 2 to Ave Mujica: Subtle crescent moon emblem in footer
    $('lunarEasterEggBtn').addEventListener('click', () => {
      switchLayer('mujica', {
        theatrical: true,
        epigraph: 'LACUS OBLIVIONIS',
        title: 'ようこそ。Ave Mujica の世界へ'
      });
    });

    // Trigger 3 to Ave Mujica: Classic triple-tap on copyright
    let footerTaps = 0;
    let footerTapTimer = null;
    $('secretTrigger').addEventListener('click', () => {
      footerTaps++;
      clearTimeout(footerTapTimer);
      if (footerTaps >= 3) {
        footerTaps = 0;
        switchLayer('mujica', {
          theatrical: true,
          epigraph: 'SUB ROSA · MASQUERADE',
          title: 'ようこそ。Ave Mujica の世界へ'
        });
      } else {
        footerTapTimer = setTimeout(() => { footerTaps = 0; }, 1200);
      }
    });
  }

  // ==================== LAYER 2: AVE MUJICA FAN ARCHIVE ====================
  function renderStageDialogue() {
    const item = STAGE_DIALOGUES[dialogueIdx];
    $('dialogueSpeaker').textContent = item.speaker;
    $('dialogueJp').textContent = item.jp;
    $('dialogueZh').textContent = item.zh;
  }

  function renderMemberRosterAndDossier() {
    $('mujicaRoster').innerHTML = MEMBERS.map((m) => {
      const active = m.id === activeMemberId;
      return `
        <button
          type="button"
          id="roster-btn-${m.id}"
          data-member-id="${m.id}"
          class="mujica-roster-btn ${active ? 'is-active' : ''}"
        >
          <span>
            <span class="mujica-roster-codename">${m.codename}</span>
            <span class="mujica-roster-sub">${unmaskedMode ? m.realName : m.codenameJp}</span>
          </span>
          <span class="mujica-roster-roman">${m.roman}</span>
        </button>
      `;
    }).join('');

    document.querySelectorAll('[data-member-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeMemberId = btn.dataset.memberId;
        renderMemberRosterAndDossier();
      });
    });

    const m = MEMBERS.find((item) => item.id === activeMemberId) || MEMBERS[0];
    const card = $('mujicaDossierCard');
    card.classList.toggle('is-unmasked', unmaskedMode);

    $('dossierMare').textContent = m.mare;
    $('dossierTitle').textContent = unmaskedMode ? m.unmaskedTitle : m.maskedTitle;
    $('dossierInstrument').textContent = m.instrument;
    $('dossierQuote').textContent = unmaskedMode ? m.unmaskedQuote : m.maskedQuote;
    $('dossierDesc').textContent = unmaskedMode ? m.unmaskedDesc : m.maskedDesc;
    $('dossierMetaIdentity').textContent = unmaskedMode ? m.realName : `${m.codename}（假面騎士）`;
    $('dossierMetaEtymology').textContent = m.latinMeaning;
    $('dossierMetaCast').textContent = m.cv;

    $('maskModeMaskedBtn').classList.toggle('is-active', !unmaskedMode);
    $('maskModeUnmaskedBtn').classList.toggle('is-active', unmaskedMode);
  }

  function renderDiscography() {
    $('mujicaReleaseList').innerHTML = DISCOGRAPHY.map((rel) => {
      const active = rel.id === activeReleaseId;
      return `
        <button
          type="button"
          id="release-btn-${rel.id}"
          data-release-id="${rel.id}"
          class="mujica-release-item ${active ? 'is-active' : ''}"
        >
          <span>
            <span class="mujica-release-type">${rel.type}</span>
            <span class="mujica-release-title">${rel.title}</span>
          </span>
          <span class="mujica-release-year">${rel.year}</span>
        </button>
      `;
    }).join('');

    document.querySelectorAll('[data-release-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeReleaseId = btn.dataset.releaseId;
        renderDiscography();
      });
    });

    const rel = DISCOGRAPHY.find((r) => r.id === activeReleaseId) || DISCOGRAPHY[0];
    $('recordType').textContent = `${rel.type} · ${rel.year}`;
    $('recordTitle').textContent = rel.title;
    $('recordNote').textContent = rel.note;
    $('recordTracklist').innerHTML = rel.tracks.map((t, idx) => `
      <li class="mujica-track">
        <span class="mujica-track-left">
          <span class="mujica-track-idx">${String(idx + 1).padStart(2, '0')}</span>
          <span>${t.title}</span>
        </span>
        <span class="mujica-track-len">${t.len}</span>
      </li>
    `).join('');
  }

  function renderTheatricalActs() {
    $('mujicaActsGrid').innerHTML = THEATRICAL_ACTS.map((act) => `
      <article class="mujica-act-card">
        <span class="mujica-act-num">${act.num}</span>
        <h3 class="mujica-act-title">${act.title}</h3>
        <p class="mujica-act-desc">${act.desc}</p>
      </article>
    `).join('');
  }

  function initMujicaLayer() {
    renderStageDialogue();
    renderMemberRosterAndDossier();
    renderDiscography();
    renderTheatricalActs();

    $('nextDialogueBtn').addEventListener('click', () => {
      dialogueIdx = (dialogueIdx + 1) % STAGE_DIALOGUES.length;
      renderStageDialogue();
    });

    $('maskModeMaskedBtn').addEventListener('click', () => {
      unmaskedMode = false;
      renderMemberRosterAndDossier();
    });

    $('maskModeUnmaskedBtn').addEventListener('click', () => {
      unmaskedMode = true;
      renderMemberRosterAndDossier();
    });

    $('lightingModeBtn').addEventListener('click', () => {
      const layer = $('mujicaLayer');
      const isCandle = layer.dataset.lighting === 'candlelight';
      layer.dataset.lighting = isCandle ? 'crimson' : 'candlelight';
      $('lightingModeBtn').textContent = isCandle ? '舞台燈光：緋紅月蝕' : '舞台燈光：燭光聖堂';
    });

    $('returnToStoreBtn').addEventListener('click', () => {
      switchLayer('storefront', {
        theatrical: true,
        epigraph: 'CURTAIN CALL · 謝幕退場',
        title: 'ANON HONG KONG'
      });
    });

    // Secret Trigger from Layer 2 -> Layer 3 Passcode Gate
    let sanctumTaps = 0;
    let sanctumTimer = null;
    const handleSanctumTap = () => {
      sanctumTaps++;
      clearTimeout(sanctumTimer);
      if (sanctumTaps === 2) {
        showToast('⚙ 齒輪鎖芯正在轉動……再按一下開啟後台機密聖所');
      }
      if (sanctumTaps >= 3) {
        sanctumTaps = 0;
        openAuthModal();
      } else {
        sanctumTimer = setTimeout(() => { sanctumTaps = 0; }, 1600);
      }
    };

    $('sanctumSealTrigger').addEventListener('click', handleSanctumTap);
    $('mujicaHeaderCrestBtn').addEventListener('click', handleSanctumTap);
  }

  // ==================== AUTH GATE -> LAYER 3 ====================
  async function sha256Hex(str) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
    return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
  }

  function openAuthModal() {
    if (sessionStorage.getItem('anon_hk_unlocked') === '1') {
      switchLayer('vault');
      return;
    }
    $('passcodeInput').value = '';
    $('authError').classList.add('is-hidden');
    $('authModal').classList.remove('is-hidden');
    document.body.classList.add('modal-open');
    setTimeout(() => $('passcodeInput').focus(), 50);
  }

  function closeAuthModal() {
    $('authModal').classList.add('is-hidden');
    document.body.classList.remove('modal-open');
  }

  function initAuthGate() {
    $('closeAuthBtn').addEventListener('click', closeAuthModal);
    $('authModal').addEventListener('click', (e) => {
      if (e.target === $('authModal')) closeAuthModal();
    });

    $('authForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const input = $('passcodeInput').value;
      let valid = false;

      if (typeof ACCESS_CONFIG !== 'undefined' && ACCESS_CONFIG.sha256) {
        const hash = await sha256Hex(input);
        valid = hash === ACCESS_CONFIG.sha256;
      } else if (typeof ACCESS_CONFIG !== 'undefined') {
        valid = input === ACCESS_CONFIG.fallback;
      }

      if (valid) {
        sessionStorage.setItem('anon_hk_unlocked', '1');
        closeAuthModal();
        switchLayer('vault');
      } else {
        $('authError').textContent = '通行密碼不正確，請重新確認。';
        $('authError').classList.remove('is-hidden');
        $('passcodeInput').select();
      }
    });

    // Global keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        openAuthModal();
        return;
      }

      if (e.key === 'Escape') {
        if (!$('studioModal').classList.contains('is-hidden')) {
          $('studioModal').classList.add('is-hidden');
          document.body.classList.remove('modal-open');
        } else if (!$('authModal').classList.contains('is-hidden')) {
          closeAuthModal();
        } else if (!$('garmentModal').classList.contains('is-hidden')) {
          closeGarmentModal();
        }
        return;
      }

      if (
        currentLayer === 'vault' &&
        e.key === '/' &&
        document.activeElement &&
        !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)
      ) {
        e.preventDefault();
        $('searchInput').focus();
      }
    });
  }

  // ==================== LAYER 3: PERSONAL WEBAPP TOOLBOX & STUDIO ====================
  function getCfg() {
    try {
      return { ...DEFAULT_CFG, ...JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') };
    } catch {
      return { ...DEFAULT_CFG };
    }
  }

  function saveCfg(cfg) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg));
    updateStudioStatusUI();
  }

  function toBase64(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }

  function fromBase64(b64) {
    const bin = atob(b64.replace(/\n/g, ''));
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    return new TextDecoder().decode(bytes);
  }

  async function ghRequest(path, options = {}) {
    const cfg = getCfg();
    if (!cfg.token) throw new Error('未設定 GitHub Token，請先去「GitHub & 密碼設定」填入 PAT。');
    const cleanPath = path ? `/${path.replace(/^\/+/, '')}` : '';
    const url = `https://api.github.com/repos/${cfg.owner}/${cfg.repo}${cleanPath}`;
    const headers = {
      Authorization: `Bearer ${cfg.token}`,
      Accept: 'application/vnd.github+json',
      ...(options.headers || {})
    };
    if (options.body) headers['Content-Type'] = 'application/json';

    const res = await fetch(url, { ...options, headers });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.message || `GitHub API 錯誤 (${res.status})`);
    }
    return res.status === 204 ? null : res.json();
  }

  async function ghGetFile(filePath) {
    const cfg = getCfg();
    try {
      return await ghRequest(`contents/${filePath}?ref=${cfg.branch}`);
    } catch (e) {
      if (String(e.message).includes('Not Found') || String(e.message).includes('404')) return null;
      throw e;
    }
  }

  async function ghPutFile(filePath, contentStr, message) {
    const cfg = getCfg();
    const existing = await ghGetFile(filePath);
    const body = { message, content: toBase64(contentStr), branch: cfg.branch };
    if (existing && existing.sha) body.sha = existing.sha;
    return ghRequest(`contents/${filePath}`, { method: 'PUT', body: JSON.stringify(body) });
  }

  async function ghDeleteFile(filePath, message) {
    const cfg = getCfg();
    const existing = await ghGetFile(filePath);
    if (!existing) return;
    return ghRequest(`contents/${filePath}`, {
      method: 'DELETE',
      body: JSON.stringify({ message, sha: existing.sha, branch: cfg.branch })
    });
  }

  function normalizeApp(item, idx) {
    const url = item.url || item.path || item.link || '#';
    const name = item.name || item.title || `App ${idx + 1}`;
    const id = item.id || item.slug || url.replace(/^(\.\/|\/)?apps\//, '').replace(/(\/index\.html|\.html|\/)$/, '');
    return {
      id,
      name,
      desc: item.desc || item.description || '',
      icon: item.icon || item.emoji || '🧩',
      category: item.category || '一般',
      url
    };
  }

  function showBanner(msg, type = 'info') {
    const el = $('statusBanner');
    el.className = `vault-banner ${type === 'error' ? 'vault-banner--error' : ''}`;
    el.textContent = msg;
    el.classList.remove('is-hidden');
  }

  const FALLBACK_APPS = [
    {
      id: 'colorwardrobe',
      name: 'ColorWardrobe | AI 穿搭配色衣櫃',
      desc: '基於日本「和田三造」348 組經典配色圖鑑，結合 AI 圖片吸管取色與膚色基調分析，自動匹配衣櫃單品並生成晨間穿搭靈感。',
      icon: '👔',
      category: '實用工具',
      url: './apps/colorwardrobe/'
    },
    {
      id: 'reppulse',
      name: 'RepPulse | 七日健身循環追蹤器',
      desc: '一鍵記錄重訓組數、組間倒數與有氧時間，維持每週穩定節奏。',
      icon: '🏋️‍♂️',
      category: '實用工具',
      url: './apps/reppulse/'
    },
    {
      id: 'nutrisnap',
      name: 'NutriSnap | AI 飲食營養追蹤',
      desc: '整合了Gemini視覺和文字分析功能，可以透過照片或文字描述自動估算卡路里、蛋白質、碳水化合物和脂肪，還會自動按日期時間整理每日記錄和每週趨勢圖表。',
      icon: '🍕',
      category: '實用工具',
      url: './apps/nutrisnap/'
    },
    {
      id: 'goalflow',
      name: 'GoalFlow | AI 個人目標管理儀表板',
      desc: '一個結合 Gemini AI 自動拆解目標功能 的「個人目標管理儀表板」。你可以直接輸入任何宏大的目標（例如：「三個月內減脂 5 公斤」或「學會基礎日文對話」），點擊按鈕後，系統便會透過 Gemini API 自動為你生成 3 到 5 個具體、可執行的關鍵小目標（Key Results），並即時更新視覺化圖表與每日習慣進度。',
      icon: '🎯',
      category: '實用工具',
      url: './apps/goalflow/'
    }
  ];

  async function loadApps() {
    try {
      const cfg = getCfg();
      let raw = null;
      if (cfg.token) {
        const file = await ghGetFile('apps.json');
        raw = file ? JSON.parse(fromBase64(file.content)) : [];
      } else {
        try {
          const res = await fetch('./apps.json', { cache: 'no-cache' });
          if (res.ok) raw = await res.json();
        } catch {
          // Offline file:// or strict proxy fallback handled below
        }
        if (!raw) raw = FALLBACK_APPS;
      }
      const list = Array.isArray(raw) ? raw : (raw.apps || []);
      appsData = list.map(normalizeApp);
      $('statusBanner').classList.add('is-hidden');
      $('vaultCountLabel').textContent = `Personal Webapp Toolbox · ${appsData.length} Tools`;
      renderCategories();
      renderApps();
      renderManageList();
    } catch (err) {
      showBanner(`載入 apps.json 失敗：${err.message}`, 'error');
    }
  }

  function renderCategories() {
    const cats = ['All', ...new Set(appsData.map((a) => a.category).filter(Boolean))];
    if (!cats.includes(selectedCategory)) selectedCategory = 'All';

    $('categoryBar').innerHTML = cats.map((cat) => {
      const active = cat === selectedCategory;
      const label = cat === 'All' ? '全部工具' : cat;
      return `<button type="button" data-cat="${cat}" class="vault-cat-btn ${active ? 'is-active' : ''}">${label}</button>`;
    }).join('');

    document.querySelectorAll('[data-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedCategory = btn.dataset.cat;
        renderCategories();
        renderApps();
      });
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderApps() {
    const q = $('searchInput').value.trim().toLowerCase();
    const filtered = appsData.filter((app) => {
      const matchCat = selectedCategory === 'All' || app.category === selectedCategory;
      const matchText =
        !q ||
        app.name.toLowerCase().includes(q) ||
        app.desc.toLowerCase().includes(q) ||
        app.id.toLowerCase().includes(q);
      return matchCat && matchText;
    });

    $('emptyState').classList.toggle('is-hidden', filtered.length > 0);
    $('appsGrid').innerHTML = filtered.map((app) => `
      <a href="${escapeHtml(app.url)}" class="vault-app-card" id="app-card-${escapeHtml(app.id)}">
        <div>
          <div class="vault-app-top">
            <div class="vault-app-icon">${escapeHtml(app.icon)}</div>
            <span class="vault-app-cat">${escapeHtml(app.category)}</span>
          </div>
          <h3 class="vault-app-title">${escapeHtml(app.name)}</h3>
          <p class="vault-app-desc">${escapeHtml(app.desc || '點擊開啟個人網頁工具')}</p>
        </div>
        <div class="vault-app-footer">
          <span class="vault-app-path">${escapeHtml(app.url)}</span>
          <span class="vault-app-open">啟動 →</span>
        </div>
      </a>
    `).join('');
  }

  function renderManageList() {
    if (!appsData.length) {
      $('manageList').innerHTML = '<p class="studio-hint">暫無已發佈工具。</p>';
      return;
    }
    $('manageList').innerHTML = appsData.map((app, i) => `
      <div class="studio-manage-item">
        <div class="studio-manage-info">
          <span style="font-size:1.2rem;">${escapeHtml(app.icon)}</span>
          <div style="min-width:0;">
            <p style="margin:0;font-size:0.85rem;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(app.name)}</p>
            <p style="margin:0.1rem 0 0;font-size:0.72rem;font-family:var(--font-mono);color:var(--vault-text-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(app.url)}</p>
          </div>
        </div>
        <div style="display:flex;gap:0.45rem;flex-shrink:0;">
          <button type="button" data-edit="${i}" class="vault-btn">編輯</button>
          <button type="button" data-del="${i}" class="vault-btn vault-btn--lock">刪除</button>
        </div>
      </div>
    `).join('');

    document.querySelectorAll('[data-edit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const app = appsData[Number(btn.dataset.edit)];
        $('toolName').value = app.name;
        $('toolSlug').value = app.id;
        $('toolIcon').value = app.icon;
        $('toolCategory').value = app.category;
        $('toolDesc').value = app.desc;
        $('useFolderRouting').checked = !app.url.endsWith('.html');
        updatePathPreview();
        switchStudioTab('upload');
        showStudioLog('已載入工具資料：可按「✨ 自動生成」統一風格，或修改後直接按發佈。', 'info');
      });
    });

    document.querySelectorAll('[data-del]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const app = appsData[Number(btn.dataset.del)];
        if (!confirm(`確定要移除「${app.name}」？`)) return;
        const alsoDeleteFile = confirm('順便喺 GitHub 刪除佢嘅 HTML 檔？（按「取消」只從清單隱藏）');
        try {
          showStudioLog('正在同步刪除...', 'info');
          const updated = appsData.filter((a) => a.id !== app.id);
          await ghPutFile('apps.json', JSON.stringify(updated, null, 2), `Remove ${app.name}`);
          if (alsoDeleteFile) {
            let targetPath = app.url.replace(/^(\.\/|\/)/, '');
            if (targetPath.endsWith('/')) targetPath += 'index.html';
            await ghDeleteFile(targetPath, `Delete ${targetPath}`);
          }
          appsData = updated;
          $('vaultCountLabel').textContent = `Personal Webapp Toolbox · ${appsData.length} Tools`;
          renderCategories();
          renderApps();
          renderManageList();
          showStudioLog(`已移除「${app.name}」！`, 'success');
        } catch (e) {
          showStudioLog(`刪除失敗：${e.message}`, 'error');
        }
      });
    });
  }

  function updatePathPreview() {
    const slug = ($('toolSlug').value.trim() || 'slug').toLowerCase().replace(/[^a-z0-9-_]/g, '-');
    $('pathPreview').textContent = $('useFolderRouting').checked ? `apps/${slug}/index.html` : `apps/${slug}.html`;
  }

  function handleFileSelect(file) {
    const reader = new FileReader();
    reader.onload = () => {
      $('htmlCode').value = reader.result;
      $('fileInfo').textContent = `已載入：${file.name} (${(file.size / 1024).toFixed(1)} KB)`;
      if (!$('toolSlug').value) {
        const base = file.name.replace(/\.(html|htm)$/i, '').toLowerCase().replace(/[^a-z0-9-_]/g, '-');
        $('toolSlug').value = base;
        if (!$('toolName').value) $('toolName').value = base;
        updatePathPreview();
      }
    };
    reader.readAsText(file);
  }

  function compactHtmlForAI(html) {
    return html
      .replace(/<style[\s\S]*?<\/style>/gi, '')
      .replace(/<svg[\s\S]*?<\/svg>/gi, '')
      .replace(/data:image\/[^;]+;base64,[a-zA-Z0-9+/=]+/g, '[image]')
      .replace(/\s+/g, ' ')
      .slice(0, 15000);
  }

  function showStudioLog(msg, type = 'info') {
    const el = $('studioLog');
    el.className = `studio-log studio-log--${type}`;
    el.textContent = msg;
    el.classList.remove('is-hidden');
  }

  function switchStudioTab(name) {
    document.querySelectorAll('.studio-tab').forEach((t) => {
      t.classList.toggle('is-active', t.dataset.tab === name);
    });
    document.querySelectorAll('.studio-panel').forEach((p) => {
      p.classList.toggle('is-hidden', p.id !== `tab-${name}`);
    });
  }

  function fillCfgInputs() {
    const cfg = getCfg();
    $('cfgOwner').value = cfg.owner;
    $('cfgRepo').value = cfg.repo;
    $('cfgBranch').value = cfg.branch;
    $('cfgToken').value = cfg.token;
    $('cfgGeminiKey').value = cfg.geminiKey || '';
    $('repoTargetLabel').textContent = `${cfg.owner}/${cfg.repo} (${cfg.branch})`;
  }

  function updateStudioStatusUI() {
    const connected = Boolean(getCfg().token);
    $('studioDot').classList.toggle('is-hidden', !connected);
  }

  function initVaultAndStudio() {
    $('jumpToMujicaBtn').addEventListener('click', () => {
      switchLayer('mujica', {
        theatrical: true,
        epigraph: 'RETURN TO STAGE',
        title: 'Ave Mujica'
      });
    });

    $('lockVaultBtn').addEventListener('click', () => {
      sessionStorage.removeItem('anon_hk_unlocked');
      $('studioModal').classList.add('is-hidden');
      document.body.classList.remove('modal-open');
      switchLayer('storefront');
      showToast('已鎖定私人工具箱並返回 ANON HONG KONG 前台。');
    });

    $('refreshBtn').addEventListener('click', loadApps);
    $('searchInput').addEventListener('input', renderApps);

    $('openStudioBtn').addEventListener('click', () => {
      fillCfgInputs();
      $('studioLog').classList.add('is-hidden');
      $('studioModal').classList.remove('is-hidden');
      document.body.classList.add('modal-open');
      if (!getCfg().token) switchStudioTab('settings');
    });

    $('closeStudioBtn').addEventListener('click', () => {
      $('studioModal').classList.add('is-hidden');
      document.body.classList.remove('modal-open');
    });

    $('studioModal').addEventListener('click', (e) => {
      if (e.target === $('studioModal')) {
        $('studioModal').classList.add('is-hidden');
        document.body.classList.remove('modal-open');
      }
    });

    document.querySelectorAll('.studio-tab').forEach((tab) => {
      tab.addEventListener('click', () => switchStudioTab(tab.dataset.tab));
    });

    $('toolSlug').addEventListener('input', updatePathPreview);
    $('useFolderRouting').addEventListener('change', updatePathPreview);

    const dropzone = $('dropzone');
    dropzone.addEventListener('click', () => $('fileInput').click());
    dropzone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropzone.classList.add('is-dragover');
    });
    dropzone.addEventListener('dragleave', () => dropzone.classList.remove('is-dragover'));
    dropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropzone.classList.remove('is-dragover');
      if (e.dataTransfer.files[0]) handleFileSelect(e.dataTransfer.files[0]);
    });
    $('fileInput').addEventListener('change', (e) => {
      if (e.target.files[0]) handleFileSelect(e.target.files[0]);
    });

    $('aiGenBtn').addEventListener('click', async () => {
      const cfg = getCfg();
      if (!cfg.geminiKey) {
        switchStudioTab('settings');
        return showStudioLog('請先喺「GitHub & 密碼設定」填入 Gemini API Key。', 'error');
      }

      let html = $('htmlCode').value.trim();
      const slug = $('toolSlug').value.trim().toLowerCase();

      if (!html && slug) {
        const existing = appsData.find((a) => a.id === slug);
        if (existing && cfg.token) {
          try {
            showStudioLog('正在從 GitHub 讀取現有程式碼以供 AI 分析...', 'info');
            let targetPath = existing.url.replace(/^(\.\/|\/)/, '');
            if (targetPath.endsWith('/')) targetPath += 'index.html';
            const file = await ghGetFile(targetPath);
            if (file && file.content) html = fromBase64(file.content);
          } catch {
            // Fall back to name/slug inference
          }
        }
      }

      if (!html && !$('toolName').value.trim()) {
        return showStudioLog('請先拖放 / 貼上 HTML 程式碼，或者填寫工具名稱。', 'error');
      }

      $('aiGenBtn').disabled = true;
      showStudioLog('✨ Gemini 正在分析工具內容並對齊網站風格...', 'info');

      try {
        const styleExamples = appsData.slice(0, 8).map((a) => ({
          name: a.name,
          desc: a.desc,
          category: a.category,
          icon: a.icon
        }));

        const prompt = `你係個人工具網站嘅編輯助手。請根據以下網頁工具嘅程式碼，生成符合網站風格嘅「工具名稱」、「簡介」、「分類」同「Emoji 圖示」。

【現有工具風格參考（請嚴格模仿佢哋嘅語言、語氣、字數長度同分類命名方式）】：
${JSON.stringify(styleExamples, null, 2)}

【目標工具資訊】：
- 網址代號 Slug：${slug || '未指定'}
- 現有名稱（如有）：${$('toolName').value.trim() || '無'}
- HTML 程式碼摘要：
${html ? compactHtmlForAI(html) : '（未提供程式碼，請根據名稱與代號推斷）'}

請只輸出 JSON，格式如下：
{
  "name": "簡潔有力嘅工具名稱",
  "desc": "一句話簡介（約 15–35 字，繁體中文/中英夾雜視乎參考風格）",
  "category": "盡量沿用現有參考入面出現過嘅分類",
  "icon": "1 個最貼切嘅 Emoji"
}`;

        const candidateModels = [
          'gemini-2.5-flash',
          'gemini-2.0-flash',
          'gemini-3.8-flash',
          'gemini-3.6-flash'
        ];

        let data = null;
        let lastErr = '';

        for (const model of candidateModels) {
          showStudioLog(`✨ 正在嘗試使用 ${model} 生成...`, 'info');
          const res = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(cfg.geminiKey)}`,
            {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }],
                generationConfig: {
                  responseMimeType: 'application/json',
                  temperature: 0.4
                }
              })
            }
          );

          if (res.ok) {
            data = await res.json();
            break;
          }

          const err = await res.json().catch(() => ({}));
          lastErr = err.error?.message || `HTTP ${res.status}`;
          if (res.status === 401 || res.status === 403) throw new Error(lastErr);
        }

        if (!data) throw new Error(`模型呼叫失敗：${lastErr}`);
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (!text) throw new Error('Gemini 冇回傳有效內容');

        const result = JSON.parse(text);
        if (result.name) $('toolName').value = result.name;
        if (result.desc) $('toolDesc').value = result.desc;
        if (result.category) $('toolCategory').value = result.category;
        if (result.icon) $('toolIcon').value = result.icon;

        showStudioLog('✅ 已自動生成名稱、簡介、分類同圖示！滿意即可按「發佈到網站」。', 'success');
      } catch (e) {
        showStudioLog(`AI 生成失敗：${e.message}`, 'error');
      } finally {
        $('aiGenBtn').disabled = false;
      }
    });

    $('publishBtn').addEventListener('click', async () => {
      const name = $('toolName').value.trim();
      const slug = $('toolSlug').value.trim().toLowerCase().replace(/[^a-z0-9-_]/g, '-');
      const icon = $('toolIcon').value.trim() || '🛠️';
      const category = $('toolCategory').value.trim() || '實用工具';
      const desc = $('toolDesc').value.trim();
      const html = $('htmlCode').value;
      const isFolder = $('useFolderRouting').checked;

      if (!name || !slug) return showStudioLog('請填寫「工具名稱」同「網址代號 Slug」。', 'error');

      const filePath = isFolder ? `apps/${slug}/index.html` : `apps/${slug}.html`;
      const appUrl = isFolder ? `./apps/${slug}/` : `./apps/${slug}.html`;
      const existingIdx = appsData.findIndex((a) => a.id === slug);

      if (!html.trim() && existingIdx === -1) {
        return showStudioLog('新增工具必須上載或貼上 HTML 程式碼。', 'error');
      }

      $('publishBtn').disabled = true;
      try {
        if (html.trim()) {
          showStudioLog(`1/2 正在上載 ${filePath}...`, 'info');
          await ghPutFile(filePath, html, `${existingIdx >= 0 ? 'Update' : 'Add'} tool: ${name}`);
        }
        showStudioLog('2/2 正在更新 apps.json...', 'info');
        const newEntry = { id: slug, name, desc, icon, category, url: appUrl };
        const updated = [...appsData];
        if (existingIdx >= 0) updated[existingIdx] = newEntry;
        else updated.unshift(newEntry);

        await ghPutFile('apps.json', JSON.stringify(updated, null, 2), `Update apps.json for ${name}`);
        appsData = updated;
        $('vaultCountLabel').textContent = `Personal Webapp Toolbox · ${appsData.length} Tools`;
        renderCategories();
        renderApps();
        renderManageList();
        $('htmlCode').value = '';
        $('fileInfo').textContent = '發佈完成！';
        showStudioLog(`✅「${name}」已推送到 GitHub（約 30–60 秒生效）。`, 'success');
      } catch (e) {
        showStudioLog(`發佈失敗：${e.message}`, 'error');
      } finally {
        $('publishBtn').disabled = false;
      }
    });

    $('saveCfgBtn').addEventListener('click', async () => {
      const cfg = {
        owner: $('cfgOwner').value.trim() || DEFAULT_CFG.owner,
        repo: $('cfgRepo').value.trim() || DEFAULT_CFG.repo,
        branch: $('cfgBranch').value.trim() || DEFAULT_CFG.branch,
        token: $('cfgToken').value.trim(),
        geminiKey: $('cfgGeminiKey').value.trim()
      };
      saveCfg(cfg);
      fillCfgInputs();
      if (!cfg.token) {
        return showStudioLog('✅ 已儲存本地設定（尚未填入 GitHub Token）。', 'success');
      }
      try {
        showStudioLog('正在測試 GitHub 連線...', 'info');
        const repoInfo = await ghRequest('');
        showStudioLog(
          `✅ 連線成功：${repoInfo.full_name}（${repoInfo.permissions?.push ? '可寫入' : '唯讀'}）${cfg.geminiKey ? ' · 已儲存 Gemini Key' : ''}`,
          'success'
        );
        loadApps();
      } catch (e) {
        showStudioLog(`連線失敗：${e.message}`, 'error');
      }
    });

    $('clearCfgBtn').addEventListener('click', () => {
      localStorage.removeItem(STORAGE_KEY);
      fillCfgInputs();
      updateStudioStatusUI();
      showStudioLog('已清除本地 GitHub Token 及 Gemini Key。', 'info');
    });

    $('updatePasscodeBtn').addEventListener('click', async () => {
      const newPass = $('newPasscodeInput').value.trim();
      if (newPass.length < 4) return showStudioLog('新密碼最少需要 4 個字元。', 'error');
      try {
        showStudioLog('正在產生 SHA-256 雜湊並更新 index.html...', 'info');
        const hash = await sha256Hex(newPass);
        const file = await ghGetFile('index.html');
        if (!file) throw new Error('搵唔到 index.html');
        const currentHtml = fromBase64(file.content);
        const replacement = `/*__AUTH_START__*/\n    const ACCESS_CONFIG = { sha256: "${hash}", fallback: "" };\n    /*__AUTH_END__*/`;
        const updatedHtml = currentHtml.replace(/\/\*__AUTH_START__\*\/[\s\S]*?\/\*__AUTH_END__\*\//, replacement);
        if (updatedHtml === currentHtml) throw new Error('未能定位 index.html 入面嘅密碼設定區塊');
        await ghPutFile('index.html', updatedHtml, 'Update vault access hash');
        if (typeof ACCESS_CONFIG !== 'undefined') {
          ACCESS_CONFIG.sha256 = hash;
          ACCESS_CONFIG.fallback = '';
        }
        $('newPasscodeInput').value = '';
        showStudioLog('✅ 密碼已加密更新並推送到 GitHub！（約 1 分鐘後全網生效）', 'success');
      } catch (e) {
        showStudioLog(`更新密碼失敗：${e.message}`, 'error');
      }
    });
  }

  // ==================== BOOTSTRAP ====================
  document.addEventListener('DOMContentLoaded', () => {
    initStorefront();
    initMujicaLayer();
    initAuthGate();
    initVaultAndStudio();
  });
})();
