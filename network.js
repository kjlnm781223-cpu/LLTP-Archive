// 每条路线的 steps 为 [书籍 ID 尾号、阅读特点、选读理由]。最后一本接到另一条路线。
(function () {
  "use strict";
  const routes = [
    { key: "stage", name: "舞台背后", title: "谁在讲述明星的故事？", steps: [
      ["032", "访谈体", "先听一支乐队的成员各说各话。像翻花絮采访一样读，碰到说法对不上的地方，先别急着站队。"],
      ["012", "篇幅短，留意视角", "把一群人的采访换成一个旁观者的回忆。尼克眼里那个夜夜开派对的人，和盖茨比想成为的人，差了多远？"],
      ["034", "回忆录 · 涉及家庭控制与进食障碍", "最后把话筒交还给童星本人。镜头前那些讨人喜欢的瞬间，回到她自己的生活里，可能完全是另一回事。"]
    ], bridge: ["033", "同样写亲身经历，欧法洛用十七次险遇串起一生，试着换一种方式读回忆录。"] },
    { key: "case", name: "一起破案", title: "先认识侦探，再试着抢先破案", steps: [
      ["002", "短章 · 多视角", "从养老社区四位老友的闲聊读起。先认清各自擅长什么，线索会从聊天里慢慢浮出来。"],
      ["007", "系列第二部", "趁还记得四位老友，接着读伊丽莎白的旧事。想换一组侦探，也可以直接跳到下一本。"],
      ["021", "中途切换时空", "跟着华生第一次见福尔摩斯。故事突然换了地点和人物时，记住前半段没解开的疑问。"],
      ["014", "人物多 · 适合做笔记", "这次换你和波洛比赛。把船上每个人与新娘的关系记下来，再看谁的时间线对不上。"]
    ], bridge: ["030", "从查案转向心理悬疑。庄园里人人都知道前任女主人的故事，唯独新来的妻子蒙在鼓里。"] },
    { key: "world", name: "换个世界", title: "如果熟悉的规则突然失效", steps: [
      ["009", "日志体 · 有技术细节", "在火星上怎么吃饱？不想细算的时候，跟住马克每次遇到的麻烦和解决办法就好。"],
      ["017", "英式幽默 · 跳跃叙事", "上一本靠计算求生，这次连地球都没了。把它当喜剧读，沿途那些离谱的规定可能比目的地更有意思。"],
      ["006", "短篇幅 · 设定逐步揭开", "从荒诞的宇宙回到井井有条的社区。留心那些看似普通的词，想想这里的人为安稳放弃了什么。"],
      ["037", "书信与多层讲述", "从谁来制定规则，读到谁该为创造的生命负责。每次叙述者换人，看看你对“怪物”的判断有没有变。"]
    ], bridge: ["029", "再看一次创造物脱离掌控，这次走进现实的是两个少年写下、画出的怪物。"] },
    { key: "love", name: "关系与误解", title: "爱上一个人，还是自己的想象？", steps: [
      ["011", "对白多 · 人物关系密", "从伊丽莎白和达西的交锋开始。记下你对达西的第一印象，读到那封信时再翻回去。"],
      ["019", "反讽 · 需要读弦外之音", "这回跟着爱玛给别人配对。每逢她自信满满地下结论，就回头看看对方究竟说过什么。"],
      ["030", "慢热 · 心理悬疑", "从替别人猜心思，到处处拿自己和一个从未见过的人比较。留意庄园里谁在塑造丽贝卡的形象。"],
      ["016", "两代人 · 多层转述", "同样是一座困住人的宅子，这次纠葛延续到下一代。先分清两个家庭，再听管家讲往事。"]
    ], bridge: ["012", "如果还想读执念，换到长岛，看一个人怎样试图把过去原样买回来。"] },
    { key: "fantasy", name: "奇幻冒险", title: "从发现魔法，到害怕自己的想象", steps: [
      ["001", "校园冒险 · 系列首册", "跟着哈利第一次进魔法学校。和他一起熟悉新规则，读完第一学年就能收获一个完整的谜底。"],
      ["031", "系列 · 从第一册开始", "把校园里的身世之谜带上公路。跟着波西一路闯关，碰到哪位希腊神再去认哪位。"],
      ["029", "偏恐怖 · 现实与幻想交错", "同样有校园和怪物，气氛却暗了下来。想读两个少年之间的秘密、能接受惊悚描写时再翻开。"]
    ], bridge: ["004", "如果你更在意怪物为什么来，试试这个要男孩说出真话的故事。"] },
    { key: "memory", name: "记忆与告别", title: "有些事，要怎么说出口？", steps: [
      ["004", "篇幅短 · 涉及亲人重病", "从怪物讲的三个故事读起。每次觉得自己认出了坏人，先等等，听听怪物怎么说。"],
      ["005", "长篇 · 战争与失去", "从一个孩子难以说出口的事，走到另一个孩子靠文字度过的战争。死神常提前透露结局，不妨慢慢读相处的日常。"],
      ["033", "非虚构 · 可分章读", "听完死神讲别人的故事，换成当事人回忆与死亡擦肩的瞬间。每次读一章，也能看见她在不同年纪怕失去什么。"]
    ], bridge: ["006", "如果可以把痛苦的记忆交出去，你愿意吗？换一本短小说，看看整个社区的选择。"] }
  ];
  const books = new Map(window.BOOKS.map(b => [b.id, b]));
  const book = id => books.get("book-" + id);
  const root = document.getElementById("netRoot");
  const choices = document.getElementById("guideChoices");
  const pick = document.getElementById("guideBook");
  function add(parent, tag, cls, text) {
    const item = document.createElement(tag);
    item.className = cls;
    if (text) item.textContent = text;
    parent.appendChild(item);
    return item;
  }
  function show(route, from) {
    pick.value = from || "";
    Array.from(choices.children).forEach(btn => btn.setAttribute("aria-pressed", String(btn.dataset.key === route.key)));
    root.replaceChildren();
    const index = route.steps.findIndex(step => step[0] === from);
    const next = route.steps[index + 1] || route.bridge;
    const header = add(root, "div", "guide-banner");
    add(header, "small", "", index < 0 ? route.name + "  /  " + route.steps.length + " 本" : "读完《" + book(from).title + "》之后");
    if (index < 0) add(header, "h2", "", route.title);
    else {
      add(header, "a", "guide-next", "接着读《" + book(next[0]).title + "》 →").href = "book.html?id=" + book(next[0]).id;
      add(header, "p", "", next[2] || next[1]);
    }
    const list = add(root, "ol", "guide-list");
    route.steps.forEach(([id, pace, why], i) => {
      const b = book(id);
      const item = add(list, "li", i === index ? "guide-from" : "");
      add(item, "span", "guide-no", String(i + 1).padStart(2, "0"));
      const info = add(item, "div", "guide-info");
      add(info, "a", "guide-title", b.title + " →").href = "book.html?id=" + b.id;
      add(info, "div", "guide-pace", pace);
      if (index < 0 || i !== index + 1) add(info, "p", "", why);
      if (b.wereadUrl) {
        const link = add(info, "a", "wr-mark", "微信读书直达 ↗");
        link.href = b.wereadUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
    });
    const target = routes.find(r => r.steps.some(s => s[0] === route.bridge[0]));
    add(root, "a", "guide-more", "换条路线 · " + target.name + " →").href = "#" + target.key;
  }
  function sync() {
    const key = location.hash.slice(1);
    const chosen = routes.find(r => r.steps.some(s => s[0] === key));
    show(chosen || routes.find(r => r.key === key) || routes[0], chosen && key);
  }
  routes.forEach((route, i) => {
    const btn = add(choices, "button", "", "");
    btn.type = "button";
    btn.dataset.key = route.key;
    add(btn, "small", "", "0" + (i + 1));
    btn.append(route.name);
    btn.onclick = () => { location.hash = route.key; };
    const group = add(pick, "optgroup", "");
    group.label = route.name;
    route.steps.forEach(([id]) => group.append(new Option(book(id).title, id)));
  });
  pick.onchange = () => { location.hash = pick.value || choices.querySelector('[aria-pressed="true"]').dataset.key; };
  window.addEventListener("hashchange", sync);
  root.addEventListener("click", e => {
    if (e.target.matches(".guide-more")) choices.scrollIntoView({block:"center"});
  });
  sync();
})();
