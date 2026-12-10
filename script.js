// ---------- Reveal sections on scroll ----------
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

// ---------- 中英文切换 / EN–ZH toggle ----------
const ZH = {
  nav_about: '关于',
  nav_research: '研究方向',
  nav_pubs: '发表论文',
  nav_projects: '开源项目',
  nav_outputs: '专利与软件',
  nav_contact: '联系',
  hero_eyebrow: '中国科学院地理科学与资源研究所',
  hero_tagline: '什么时候该相信物理，什么时候该相信 AI？',
  hero_sub: '我构建的水文模型让过程机理方程与神经网络分工协作——各做其最擅长的事——并在成百上千个流域上检验，而不是只挑几个。我的目标是：模型不仅要准，还要物理上可解释，并诚实地标明它在哪里失效。',
  hero_btn_pubs: '精选出版物',
  hero_btn_email: '邮件 ↗',
  stat1: 'HydroMoE 基准流域数（CAMELS-US）',
  stat2: '第一作者期刊论文（CEE · JH · Geospatial）',
  stat3: '发明专利 · 软件著作权',
  stat4: 'GitHub 开源仓库',
  sec_about: '关于我',
  about_p1: '我是<strong>中国科学院地理科学与资源研究所</strong>2024 级硕士研究生（研三），在胡实老师课题组开展工作。我的研究位于水文学与机器学习的交叉点：大样本水文学、物理–AI 融合建模、生态水文学与干旱传播，并以遥感与地理空间分析为支撑。',
  about_p2: '我独立完成从科学问题凝练、研究方案设计、模型开发、数据处理到论文撰写的全流程。我最在意的是机制与证据：性能提升只有在能说清<em>为什么</em>发生、对哪些流域成立、在哪里失效时，才真正有意思。',
  sec_research: '研究方向',
  r1_t: '大样本水文学',
  r1_p: '同时从成千上万个流域中学习水文行为——并刻画模型在哪里能泛化、在哪里失效，以及环境覆盖度为什么决定这两者。',
  r2_t: '物理–AI 融合建模',
  r2_p: '按水文过程逐一为过程方程与神经网络专家配对：物理对的地方靠物理，物理不对的地方靠数据——而两者之间的权重分配本身，就成为可解释的证据。',
  r3_t: '生态水文学与干旱传播',
  r3_p: '气象干旱如何变成土壤与生态干旱，初始土壤湿度与土地利用如何影响这一传播过程，以及它对供水优先级意味着什么。',
  r4_t: '遥感与地理空间分析',
  r4_p: '把卫星与网格化产品转化为水文证据——地表水、土壤盐碱、冻融状态——覆盖区域到全球尺度。',
  sec_pubs: '精选出版物',
  pub1_badge: '重点 · Communications Earth & Environment',
  pub1_abs: 'HydroMoE 为每个水文子过程配对一个过程专家与一个神经专家，由气象响应门控在两者间分配权重。在 550 个 CAMELS-US 流域的独立测试期上，中位 NSE 达 0.663、KGE 达 0.638——且学到的门控权重具有物理可解释性：暴雨时径流专家被激活，季节节律与融雪和蒸散发同步，空间格局与 Köppen–Geiger 气候带对应。',
  link_code: '代码 ↗',
  link_behind: '论文背后 ↗',
  pub2_abs: '面向时空土壤水分动态的物理–AI 通用微分方程（UDE）混合框架：让宏观水力行为从数据中涌现，同时保持控制方程的物理结构——即开源项目 HPA-UDE 背后的框架。',
  link_code2: '代码 ↗',
  pub_note: '另有第一作者论文发表于地理空间类期刊。完整列表可来信索取，并将在记录更新后链接至此。',
  sec_projects: '开源项目',
  p1_p: '基于混合专家（MoE）的流域径流预报深度学习模型：过程专家与神经专家配对，动态门控。',
  p2_p: '独立的六储库过程水文模型，固定预算率定——与神经专家并行使用的物理骨架。',
  p3_p: '静态条件（FiLM）深度学习径流预测框架——研究训练信息供给与时间结构如何影响泛化。',
  p4_p: '基于通用微分方程的物理感知深度学习框架，面向水文过程模拟。',
  p5_p: '先验引导的动态生态水文建模：因果门控 Mamba、人类取用水输入与可微 ODE，用于靶向水调控诊断。',
  p6_p: '过程模型逐站 CMA-ES 率定的文档与说明。',
  sec_outputs: '专利与软件',
  out_p1: '<strong>2 项发明专利</strong>与<strong>6 项软件著作权</strong>，集中于水文混合建模及相关工具，包括 HydroMoE 系列与生态水文建模软件。详情可来信索取。',
  out_p2: '我的工作原则：先用预实验验证科学现象，再决定规模；优先复用已有结果与缓存，不默认重训；保持数据版本、代码与图件可复现——条件允许时，代码与数据在 GitHub 与 Zenodo 上开放管理。',
  sec_contact: '联系方式',
  c_affil_label: '单位',
  c_affil: '中国科学院地理科学与资源研究所<br>北京市朝阳区大屯路甲 11 号，100101',
  c_email_label: '邮箱',
  c_collab: '欢迎交流混合水文建模、大样本基准，以及物理–AI 模型在哪里失效。联系我最快的方式是邮件。',
  footer: '© 2026 袁文锐 · 原生 HTML/CSS 构建 · 托管于 GitHub Pages'
};

const i18nEls = document.querySelectorAll('[data-i18n]');
const EN = {};
i18nEls.forEach((el) => { EN[el.dataset.i18n] = el.innerHTML; });

const toggleBtn = document.getElementById('lang-toggle');

function setLang(lang) {
  i18nEls.forEach((el) => {
    const key = el.dataset.i18n;
    el.innerHTML = lang === 'zh' ? (ZH[key] ?? EN[key]) : EN[key];
  });
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  toggleBtn.textContent = lang === 'zh' ? 'EN' : '中文';
  try { localStorage.setItem('site-lang', lang); } catch (e) { /* private mode */ }
}

let saved = 'en';
try { saved = localStorage.getItem('site-lang') || 'en'; } catch (e) { /* ignore */ }
if (saved === 'zh') setLang('zh');

toggleBtn.addEventListener('click', () => {
  setLang(document.documentElement.lang === 'zh-CN' ? 'en' : 'zh');
});
