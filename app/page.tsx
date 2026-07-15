const programCards = [
  {
    number: "01 / STAGE",
    title: "星火舞台",
    description: "人气嘉宾见面会、宅舞大赛与乐队现场，每一次欢呼都值得被记住。",
  },
  {
    number: "02 / MARKET",
    title: "灵感市集",
    description: "独立画师、手作摊位与限定周边，用一件小物收藏属于你的心动。",
  },
  {
    number: "03 / PLAY",
    title: "次元游园",
    description: "主题打卡、桌游试玩、互动任务，来解锁隐藏在展馆里的惊喜。",
  },
];

const visitorInfo = [
  ["地点", "上海新国际博览中心 · N3 馆"],
  ["票种", "单日票 ¥98 / 双日票 ¥168"],
  ["交通", "地铁 7 号线 花木路站"],
  ["Dress Code", "做你自己，尽情闪耀"],
];

export default function Home() {
  return (
    <main>
      <header className="hero">
        <div className="hero-slides" aria-hidden="true">
          <div className="hero-slide stage" />
          <div className="hero-slide market" />
          <div className="hero-slide play" />
        </div>
        <div className="grid" aria-hidden="true" />
        <nav aria-label="主导航">
          <a className="logo" href="#top" aria-label="COSMOS FEST 首页">
            <i aria-hidden="true">☾</i> COSMOS FEST
          </a>
          <div className="links">
            <a href="#program">活动日程</a>
            <a href="#info">参展指南</a>
            <a href="#tickets">立即购票</a>
          </div>
        </nav>

        <div className="hero-main" id="top">
          <div>
            <p className="eyebrow">2026.08.15 — 08.16 · SHANGHAI</p>
            <h1>星宇<br /><span>漫游节</span></h1>
            <p className="intro">跨越次元的夏日派对。带上你的热爱，在闪耀的舞台、同好与无数故事之间自由漫游。</p>
            <div className="details">
              <div><b>08.15–16</b>周六 · 周日</div>
              <div><b>09:30–18:30</b>上海新国际博览中心</div>
            </div>
            <a className="button" id="tickets" href="#info">获取入场资格 →</a>
          </div>
        </div>
      </header>

      <div className="ticker" aria-label="活动内容">
        <div className="ticker-track">
          <span>✦ COSPLAY · LIVE STAGE · ORIGINAL MARKET · ANIME MUSIC · </span>
          <span>✦ COSPLAY · LIVE STAGE · ORIGINAL MARKET · ANIME MUSIC · </span>
        </div>
      </div>

      <section id="program">
        <div className="section-inner">
          <p className="section-label">EVENT HIGHLIGHTS / 01</p>
          <h2>把热爱，变成<br />眼前的星光。</h2>
          <div className="program">
            {programCards.map((card) => (
              <article className="card" key={card.number}>
                <p className="num">{card.number}</p>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="info" id="info">
        <div className="section-inner info-grid">
          <div>
            <p className="section-label">VISITOR GUIDE / 02</p>
            <h2>见面之前，<br />先把期待装满。</h2>
            <p>首次来到星宇也不用担心。保存好电子票与身份证件，挑一套最喜欢的装扮，我们在现场等你。</p>
            <a className="button" href="mailto:hello@cosmosfest.cn">咨询参展合作 →</a>
          </div>
          <dl className="list">
            {visitorInfo.map(([label, value]) => (
              <div className="row" key={label}>
                <dt>{label}</dt><dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <footer><span>© 2026 COSMOS COMIC FEST</span><span>WE ARE ALL MADE OF STORIES ✦</span></footer>
    </main>
  );
}
