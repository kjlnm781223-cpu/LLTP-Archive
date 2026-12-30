// 同一本书可以出现在多个主题中。难度与提示只维护一份，书名与直链取自 books.js。
(function () {
  "use strict";
  const themes = {
    stage: ["聚光灯下", "032 034"],
    case: ["推理与悬疑", "002 007 021 014 030 029"],
    world: ["科幻与想象", "009 017 006 037"],
    love: ["爱情与人性", "011 019 012 030 016 032"],
    fantasy: ["奇幻与冒险", "001 031 004 029"],
    memory: ["成长与生命", "004 006 005 033 034 037"]
  };
  const levels = ["容易读进去", "需要一点耐心", "适合慢慢读"];
  // 编号、难度、阅读特点、一句话推荐、按兴趣分支的下一本
  const entries = [
    ["032", 0, "口述史形式 · 多人访谈", "像在看一部乐队解散多年后的纪录片，每个成员都对当年的事情有自己的说法。", { "想听明星亲口讲述成名的代价":"034", "更在意舞台下那段求而不得的感情":"012" }],
    ["034", 0, "回忆录 · 涉及家庭控制与进食障碍", "当一个童星终于有机会决定自己想做什么，她首先要弄清楚哪些愿望其实属于妈妈。", { "想再听听聚光灯下的另一种声音":"032", "想读更多关于身体和记忆的亲身经历":"033" }],
    ["002", 0, "短章 · 群像 · 英式幽默", "四个退休老人凑在一起研究命案，破案之余还得顾着下午茶。", { "舍不得这四位老朋友":"007", "想换一组刚认识的侦探搭档":"021" }],
    ["007", 1, "系列第二部 · 多线并行", "刚熟悉养老社区的日常，伊丽莎白做特工时的往事就找上门来了。", { "想知道四位老友怎么开始破案":"002", "喜欢从一群各怀心事的人里找凶手":"014" }],
    ["021", 1, "古典推理 · 中途切换时空", "在华生眼里，福尔摩斯最初只是个知识面古怪、还会在家做实验的室友。", { "想再看一位名侦探怎么破案":"014", "喜欢破案搭档之间的日常":"002" }],
    ["014", 1, "人物众多 · 不在场证明", "一场本该令人羡慕的蜜月旅行，同船的人却或多或少都有理由恨这位新娘。", { "喜欢从小细节推演案情":"021", "对婚姻里的秘密更感兴趣":"030" }],
    ["030", 1, "慢热 · 心理悬疑", "新婚妻子住进丈夫的庄园，却发现自己处处都在和一个已经死去的女人较量。", { "喜欢阴郁的宅邸与挥之不去的旧爱":"016", "想再读一段被嫉妒笼罩的婚姻":"014" }],
    ["029", 2, "现实与幻想交错 · 含恐怖描写", "两个少年，一个写故事，一个画插图，直到他们创造的怪物真的出现在树林里。", { "好奇创造者要为怪物负多少责任":"037", "想读另一个藏着心事的少年与怪物":"004" }],
    ["009", 1, "日志体 · 技术细节较多", "很难想象，有一天你会这么关心一个人在火星上种的土豆。", { "喜欢绝境中还有心情开玩笑的人":"017", "想从科学能做什么读到科学该做什么":"037" }],
    ["017", 1, "荒诞幽默 · 叙事跳跃", "地球因为妨碍星际公路建设被拆除了，而这还只是故事的开头。", { "想看更讲科学的太空求生":"009", "对荒唐规定背后的社会秩序感兴趣":"006" }],
    ["006", 0, "篇幅较短 · 反乌托邦", "在一个连痛苦都被消除了的社会里，只有极少数人知道人类曾经怎样生活。", { "在意被群体排斥的孤独感":"037", "想知道痛苦的记忆为什么值得留下":"033" }],
    ["037", 2, "书信体 · 多层叙述", "一个刚刚来到世界、还没有做过任何坏事的生命，睁开眼睛就被创造他的人抛弃了。", { "对创造出来的怪物与创造者的关系感兴趣":"029", "在意被排斥之后产生的仇恨与报复":"016", "想继续读个体与社会规则的冲突":"006" }],
    ["011", 1, "对白密集 · 社交礼仪", "如果喜欢看聪明人之间的唇枪舌剑，伊丽莎白和达西的几次交锋就很值得读。", { "喜欢奥斯汀笔下的误会和反讽":"019", "想看财富与出身怎样影响一段爱情":"012" }],
    ["019", 2, "人物关系密集 · 反讽", "一个热衷于替别人撮合姻缘的女孩，对自己的感情却迟钝得很。", { "还想读一段从误解开始的感情":"011", "想换个角度看旁观者眼里的爱情":"012" }],
    ["012", 1, "篇幅较短 · 旁观者视角", "整个纽约都在谈论盖茨比，却很少有人知道他为什么要举办那些盛大的派对。", { "想看放不下的旧爱怎样变成执念":"016", "在意爱情里的阶级差距":"011" }],
    ["016", 2, "跨越两代 · 多人转述", "两个人没能在一起，后来连他们的下一代也没能逃过这段感情的影响。", { "喜欢旧宅里挥之不去的往事":"030", "在意孤独与报复如何互相滋养":"037" }],
    ["001", 0, "校园冒险 · 系列首册", "即使看过电影，跟着哈利逛一趟对角巷，还是能发现许多银幕上没来得及讲的细节。", { "想再跟着少年发现自己的身世":"031", "想把魔法校园换成暗黑校园":"029" }],
    ["031", 0, "希腊神话 · 建议从第一册开始", "如果希腊神话里的众神一直活到了今天，他们的孩子还得照常上学。", { "喜欢藏在日常生活里的魔法世界":"001", "想换个宇宙继续荒唐又好笑的冒险":"017" }],
    ["004", 0, "篇幅较短 · 涉及亲人重病", "有时候，最难承认的是自己对深爱的人也曾产生过不那么美好的念头。", { "想看另一个孩子如何面对失去":"005", "对母子关系里难以启齿的情感有共鸣":"034" }],
    ["005", 2, "长篇 · 非线性叙事 · 战争与失去", "一个在战争中爱上文字的女孩，和一个记住了她的死神。", { "想从死神的讲述换到幸存者的回忆":"033", "喜欢用童话讲述告别的方式":"004" }],
    ["033", 1, "非虚构 · 时间交错 · 可分章读", "玛姬·欧法洛用十七次与死亡擦肩而过的经历，写成了一本关于自己如何活到今天的回忆录。", { "想读另一位女性如何重新讲述自己的人生":"034", "想从虚构故事里读生死与记忆":"005" }]
  ];
  const books = new Map(window.BOOKS.map(b => [b.id.slice(5), b]));
  const catalog = new Map(entries.map(([id, level, pace, line, next]) =>
    [id, { book: books.get(id), level, pace, line, next }]));
  const root = document.getElementById("netRoot");
  const choices = document.getElementById("guideChoices");
  const difficulty = document.getElementById("guideLevels");
  const pick = document.getElementById("guideBook");
  const reset = document.getElementById("guideReset");
  function add(parent, tag, cls, text) {
    const item = document.createElement(tag);
    item.className = cls;
    if (text) item.textContent = text;
    parent.appendChild(item);
    return item;
  }

  const get = id => document.getElementById(id);
  const browse = get("browseMode"), next = get("nextMode");
  const start = get("guideStart"), source = get("guideSource"), query = get("guideQuery");
  const topButton = get("guideTop");
  let mode, level;
  let lastBrowse = "all", lastNext = "next";

  // 筛选状态可以分享，逐次点选不堆积浏览器回退记录。
  function select(key, value = -1) {
    history.replaceState(history.state, "", "#" + key + (value < 0 ? "" : "/" + value));
    render();
  }
  function switchMode(hash) {
    const [key, value] = hash.split("/");
    select(key, value == null ? -1 : Number(value));
  }
  browse.onclick = () => switchMode(lastBrowse);
  next.onclick = () => switchMode(lastNext);
  reset.onclick = () => select(catalog.has(mode) ? mode : "all");
  const idsFor = key => catalog.has(key) ? Object.values(catalog.get(key).next)
    : Object.prototype.hasOwnProperty.call(themes, key) ? themes[key][1].split(" ") : Array.from(catalog.keys());

  Object.entries(themes).forEach(([key, [name]]) => {
    const btn = add(choices, "button", "", name);
    btn.type = "button";
    btn.dataset.key = key;
    btn.onclick = () => select(mode === key ? "all" : key, level);
  });
  ["难度不限", ...levels].forEach((label, index) => {
    const btn = add(difficulty, "button", "", label);
    btn.type = "button";
    btn.onclick = () => select(mode, level === index - 1 ? -1 : index - 1);
  });

  function jumpUp() {
    window.scrollTo({top:0, behavior:"instant"});
    (choices.hidden ? next : browse).focus({preventScroll:true});
  }
  topButton.onclick = jumpUp;
  function updateTop() {
    topButton.hidden = get("guideStatus").getBoundingClientRect().bottom > 50;
  }
  window.addEventListener("scroll", updateTop, {passive:true});
  const normalize = text => text.normalize("NFKC").toLowerCase().replace(/[\s\p{P}]+/gu,"");
  function showPicker() {
    pick.replaceChildren();
    const term = normalize(query.value);
    catalog.forEach(({book}, id) => {
      if (![book.title, book.originalTitle, book.author, ...(book.aliases || [])].some(s => normalize(s || "").includes(term))) return;
      const btn = add(pick, "button", "", book.title);
      btn.type = "button";
      btn.onclick = () => { select(id); jumpUp(); };
    });
    if (!pick.childElementCount) add(pick, "p", "", "没有找到这本书，试试简短的书名。");
  }
  query.oninput = showPicker;

  function render() {
    const hash = location.hash.slice(1);
    const [key, value] = hash.split("/");
    const from = catalog.get(key);
    const theme = Object.prototype.hasOwnProperty.call(themes, key) && themes[key];
    mode = theme || from || key === "next" ? key : "all";
    level = /^[012]$/.test(value) ? Number(value) : -1;
    const choosing = mode === "next";
    const related = choosing || !!from;
    if (related) lastNext = hash;
    else lastBrowse = hash || "all";
    next.setAttribute("aria-pressed", String(related));
    browse.setAttribute("aria-pressed", String(!related));
    start.hidden = !choosing;
    choices.hidden = related;
    source.hidden = !from;
    get("guideFilters").hidden = get("guideStatus").hidden = choosing;
    reset.hidden = level < 0 && !theme;
    root.replaceChildren();
    source.replaceChildren();
    updateTop();
    if (choosing) { showPicker(); return; }
    if (from) {
      add(source, "h2", "", "读完《" + from.book.title + "》");
      const change = add(source, "button", "", "换一本");
      change.onclick = () => { query.value = ""; select("next"); query.focus(); };
    }
    const ids = idsFor(mode);
    const fits = id => level < 0 || catalog.get(id).level === level;
    for (const btn of choices.children) {
      btn.setAttribute("aria-pressed", String(mode === btn.dataset.key));
      btn.disabled = mode !== btn.dataset.key && !idsFor(btn.dataset.key).some(fits);
    }
    Array.from(difficulty.children).forEach((btn, i) => {
      btn.setAttribute("aria-pressed", String(level === i - 1));
      btn.disabled = i > 0 && i - 1 !== level && !ids.some(id => catalog.get(id).level === i - 1);
    });
    const visible = ids.filter(fits);
    if (!from) visible.sort((a,b) => catalog.get(a).level - catalog.get(b).level);
    get("guideCount").textContent = (from ? "接下来可以读" : theme ? theme[0] : "全部主题") + " · " + visible.length + " 本";
    if (!visible.length) {
      const clear = add(root, "button", "guide-more", "这个难度暂无匹配，查看全部难度 →");
      clear.onclick = () => select(mode);
      return;
    }
    const list = add(root, "ul", "guide-list");
    visible.forEach(id => {
      const {book, level, pace, line} = catalog.get(id);
      const item = add(list, "li", "level-" + level);
      if (from) add(item, "div", "guide-reason", Object.keys(from.next).find(k => from.next[k] === id) + " ↓");
      const link = add(item, "a", "guide-detail");
      link.href = "book.html?id=" + book.id;
      const cover = add(link, "span", "guide-cover art-" + (Number(id) % 3));
      cover.setAttribute("aria-hidden", "true");
      add(cover, "span", "", "LLTP");
      const info = add(link, "div", "guide-info");
      add(info, "h3", "guide-title", book.title);
      add(info, "span", "guide-pace", pace);
      add(info, "p", "", line);
      const foot = add(item, "div", "guide-foot");
      add(foot, "span", "guide-level", levels[level]);
      if (book.wereadUrl) {
        const read = add(foot, "a", "wr-mark", "微信读书直达 ↗");
        read.href = book.wereadUrl;
        read.target = "_blank";
        read.rel = "noopener noreferrer";
      }
    });
  }
  window.addEventListener("hashchange", render);
  render();
})();
