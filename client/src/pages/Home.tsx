import { useMemo, useState } from "react";
import { Activity, ArrowDownRight, ArrowRight, ArrowUpRight, Bell, ChevronDown, CircleHelp, Flame, Heart, MessageCircle, MoreHorizontal, Play, Radio, Send, Share2, Shield, Sparkles, Trophy, Wifi } from "lucide-react";

type Ball = { over: string; result: string; note: string; kind?: "four" | "six" | "wicket" };
const initialBalls: Ball[] = [
  { over: "34.6", result: "1", note: "Hardik works it to deep midwicket" },
  { over: "34.5", result: "4", note: "FOUR! Suryakumar finds the gap", kind: "four" },
  { over: "34.4", result: "1", note: "Quick single, good running" },
  { over: "34.3", result: "•", note: "Beaten outside off" },
  { over: "34.2", result: "6", note: "SIX! Into the stands at long-on", kind: "six" },
  { over: "34.1", result: "1", note: "Pushed into the covers" },
];
const initialMessages = [
  { name: "Arjun S.", initials: "AS", color: "mint", text: "That SKY six was unreal 🤯" },
  { name: "Maya K.", initials: "MK", color: "peach", text: "Need a wicket this over. Come on!" },
  { name: "Rohit P.", initials: "RP", color: "lavender", text: "India have this in the bag 🇮🇳" },
];

export default function Home() {
  const [tab, setTab] = useState("Live");
  const [balls, setBalls] = useState(initialBalls);
  const [extraRuns, setExtraRuns] = useState(0);
  const [ballsBowled, setBallsBowled] = useState(0);
  const [selectedVote, setSelectedVote] = useState<string | null>(null);
  const [messages, setMessages] = useState(initialMessages);
  const [message, setMessage] = useState("");
  const [liked, setLiked] = useState(false);
  const runs = 187 + extraRuns;
  const currentOver = useMemo(() => `${35 + Math.floor(ballsBowled / 6)}.${ballsBowled % 6}`, [ballsBowled]);

  const nextBall = () => {
    const outcomes: Ball[] = [
      { over: "15.1", result: "1", note: "Smartly tucked away for one" },
      { over: "15.1", result: "4", note: "FOUR! Crunched through extra cover", kind: "four" },
      { over: "15.1", result: "•", note: "Dot ball. Excellent length" },
      { over: "15.1", result: "2", note: "Two runs, brilliant hustle" },
      { over: "15.1", result: "6", note: "SIX! That's gone all the way", kind: "six" },
    ];
    const ball = outcomes[Math.floor(Math.random() * outcomes.length)];
    const ballNumber = ballsBowled + 1;
    setExtraRuns((n) => n + (Number(ball.result) || (ball.result === "4" ? 4 : ball.result === "6" ? 6 : 0)));
    setBallsBowled(ballNumber);
    setBalls((old) => [{ ...ball, over: `${35 + Math.floor((ballNumber - 1) / 6)}.${((ballNumber - 1) % 6) + 1}` }, ...old].slice(0, 7));
  };
  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    setMessages((old) => [...old, { name: "You", initials: "YO", color: "mint", text: message.trim() }]);
    setMessage("");
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Krikbuzz home"><span className="brand-mark"><span /></span><span>krik<span className="brand-accent">buzz</span></span></a>
        <nav className="topnav" aria-label="Main navigation"><a className="active" href="#match">Matches</a><a href="#feed">Discover</a><a href="#leaderboard">Leaderboard</a></nav>
        <div className="top-actions"><button className="icon-button notification" aria-label="Notifications"><Bell size={19}/><i/></button><button className="profile-button"><span className="profile-avatar">B</span><span className="profile-name">Brindha</span><ChevronDown size={15}/></button></div>
      </header>
      <main id="top" className="page-wrap">
        <div className="breadcrumb"><span>Home</span><span className="crumb-slash">/</span><span>Matches</span><span className="crumb-slash">/</span><strong>India vs Australia</strong></div>
        <div className="page-heading"><div><div className="eyebrow"><span className="live-dot"/> INTERNATIONAL · 2ND ODI</div><h1>Match centre</h1><p>Every ball. Every feeling.</p></div><button className="outline-button share-button" onClick={() => navigator.clipboard?.writeText(window.location.href)}><Share2 size={16}/> Share match</button></div>

        <section id="match" className="score-card">
          <div className="score-topline"><div className="match-state"><span className="live-pill"><span className="live-dot"/> LIVE</span><span>2nd ODI · Ahmedabad</span></div><button className="score-more" aria-label="More match options"><MoreHorizontal size={21}/></button></div>
          <div className="score-main">
            <div className="team-score"><div className="team-identity"><div className="flag india-flag"><span/></div><div><div className="team-name">India <span className="batting-tag">BATTING</span></div><div className="team-sub">IND</div></div></div><div className="big-score">{runs}<span>/4</span></div><div className="score-detail">{currentOver}<span> overs</span><span className="score-divider">·</span> CRR 6.48</div></div>
            <div className="versus"><div className="versus-line"/><span>VS</span><div className="versus-line"/></div>
            <div className="team-score opponent"><div className="team-identity"><div className="flag australia-flag"><span>✦</span></div><div><div className="team-name">Australia</div><div className="team-sub">AUS</div></div></div><div className="big-score small-score">284<span>/8</span></div><div className="score-detail">50.0 <span>overs</span></div></div>
          </div>
          <div className="match-bottom"><div className="target-copy"><span className="target-icon"><Activity size={15}/></span><span><strong>India need 98 runs</strong> from 90 balls</span></div><div className="win-prob"><span>WIN PROBABILITY</span><div className="prob-bar"><i/></div><strong>IND <b>68%</b></strong><em>AUS 32%</em></div></div>
          <div className="score-glow" aria-hidden="true"/>
        </section>

        <div className="match-nav" role="tablist" aria-label="Match sections">{["Live", "Scorecard", "Commentary", "Squads"].map((item) => <button key={item} role="tab" aria-selected={tab === item} className={tab === item ? "selected" : ""} onClick={() => setTab(item)}>{item}{item === "Live" && <span className="tab-live"/>}</button>)}<span className="demo-label"><Wifi size={13}/> DEMO MATCH</span></div>

        <div className="content-grid">
          <div className="primary-column">
            <section className="panel batting-panel"><div className="panel-heading"><div><span className="section-kicker">AT THE CREASE</span><h2>Batting now</h2></div><button className="text-link" onClick={() => setTab("Scorecard")}>Full scorecard <ArrowRight size={14}/></button></div>
              <div className="batter-row header-row"><span>BATTER</span><span>R</span><span>B</span><span>4s</span><span>6s</span><span>SR</span></div>
              <div className="batter-row"><div className="batter-name"><span className="bat-indicator"/>Suryakumar Yadav <span className="on-strike">✦</span></div><strong>72</strong><span>58</span><span>6</span><span>2</span><span>124.1</span></div>
              <div className="batter-row"><div className="batter-name">Hardik Pandya</div><strong>34</strong><span>28</span><span>3</span><span>1</span><span>121.4</span></div>
              <div className="partnership"><div className="partnership-icon"><Share2 size={16}/></div><div><span>PARTNERSHIP</span><strong>61 <small>(48 balls)</small></strong></div><div className="stand-meter"><i/></div><div className="stand-rate">7.62 <span>RR</span></div></div>
              <div className="bowler-row"><span className="bowler-icon">◎</span><span>Pat Cummins</span><strong>2/41</strong><span>8.0 ov</span><span>·</span><span>ER 5.12</span></div>
            </section>

            <section id="feed" className="panel feed-panel"><div className="panel-heading"><div><span className="section-kicker">THE ACTION</span><h2>Ball-by-ball</h2></div><button className="live-stream"><Radio size={14}/> Live feed</button></div><div className="over-strip"><span>OVER 35</span><div className="ball-list">{["1", "6", "•", "1", "4", "1"].map((ball, i) => <span key={i} className={`ball-chip ${ball === "4" || ball === "6" ? "boundary" : ""} ${ball === "•" ? "dot-ball" : ""}`}>{ball}</span>)}</div><span className="over-total">14 RUNS</span></div>
              <div className="feed-list">{balls.slice(0, 5).map((ball, index) => <div className="feed-item" key={`${ball.over}-${index}`}><span className="feed-over">{ball.over}</span><span className={`feed-result ${ball.kind ?? ""}`}>{ball.result}</span><span className="feed-note">{ball.note}</span>{index === 0 && <span className="new-tag">LATEST</span>}</div>)}</div><button className="simulate-button" onClick={nextBall}><Play size={13} fill="currentColor"/> Simulate next ball <span>demo</span></button>
            </section>

            <section id="leaderboard" className="panel leaderboard-panel"><div className="panel-heading"><div><span className="section-kicker">FAN POWER</span><h2>Top predictors</h2></div><button className="text-link" onClick={() => setTab("Leaderboard")}>View all <ArrowRight size={14}/></button></div><div className="leader-row"><span className="rank rank-gold">01</span><span className="leader-avatar mint">AK</span><span className="leader-name">Aarav K.</span><span className="leader-points">2,840 <small>pts</small></span><span className="trend up"><ArrowUpRight size={14}/></span></div><div className="leader-row"><span className="rank">02</span><span className="leader-avatar peach">NS</span><span className="leader-name">Nisha S.</span><span className="leader-points">2,610 <small>pts</small></span><span className="trend up"><ArrowUpRight size={14}/></span></div><div className="leader-row"><span className="rank">03</span><span className="leader-avatar lavender">RV</span><span className="leader-name">Rohan V.</span><span className="leader-points">2,480 <small>pts</small></span><span className="trend down"><ArrowDownRight size={14}/></span></div><div className="your-rank"><Trophy size={15}/><span>Your rank</span><strong>#24</strong><span className="rank-points">1,240 pts</span><span className="rank-up">↑ 3 places</span></div></section>
          </div>

          <aside className="side-column">
            <section className="prediction-card"><div className="prediction-head"><div className="spark-icon"><Sparkles size={17}/></div><div><span>KRIBUZZ INSIGHTS</span><h2>Make your call</h2></div><button className="help-button" aria-label="About predictions"><CircleHelp size={16}/></button></div><p className="prediction-question">What happens in the <strong>next over?</strong></p><div className="vote-options">{[{ name: "Big over", icon: "🚀", percent: selectedVote ? (selectedVote === "Big over" ? 61 : 54) : 54 }, { name: "Steady singles", icon: "🏃", percent: selectedVote ? (selectedVote === "Steady singles" ? 29 : 31) : 31 }, { name: "Wicket falls", icon: "🎯", percent: selectedVote ? (selectedVote === "Wicket falls" ? 10 : 15) : 15 }].map((option) => <button key={option.name} onClick={() => setSelectedVote(option.name)} className={`vote-option ${selectedVote === option.name ? "voted" : ""}`}><span className="vote-emoji">{option.icon}</span><span className="vote-name">{option.name}</span><span className="vote-percent">{option.percent}%</span><span className="vote-track"><i style={{ width: `${option.percent}%` }}/></span></button>)}</div><div className="prediction-foot"><span><span className="online-dot"/> 1,284 fans voted</span><span>{selectedVote ? "Your vote is in ✓" : "Vote to see results"}</span></div></section>

            <section className="moment-card"><div className="moment-kicker"><Flame size={14}/> MOMENT OF THE MATCH</div><div className="moment-title">SKY lights up<br/>the night.</div><p>That six travelled a massive <strong>96 metres.</strong></p><div className="moment-bottom"><span className="moment-avatar">SY</span><span>Suryakumar Yadav <small>· 14.2 ov</small></span><button aria-label="Like highlight" onClick={() => setLiked(!liked)} className={liked ? "liked" : ""}><Heart size={16} fill={liked ? "currentColor" : "none"}/>{liked ? 129 : 128}</button></div><div className="moment-ball" aria-hidden="true">6</div></section>

            <section className="panel chat-panel"><div className="panel-heading chat-heading"><div><span className="section-kicker">IN THE STANDS</span><h2>Fan chat <span className="chat-count">34</span></h2></div><button className="online-count"><i/> 128 live</button></div><div className="chat-messages">{messages.slice(-4).map((item, i) => <div className="chat-message" key={`${item.name}-${i}`}><span className={`chat-avatar ${item.color}`}>{item.initials}</span><div><div className="chat-name">{item.name}<span> now</span></div><p>{item.text}</p></div></div>)}</div><form className="chat-form" onSubmit={sendMessage}><input value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Say something about the match..." aria-label="Write a chat message" maxLength={160}/><button aria-label="Send message" type="submit"><Send size={15}/></button></form><div className="chat-note"><Shield size={12}/> Keep it kind. This is a demo chat.</div></section>

            <div className="live-status"><span className="status-icon"><Activity size={16}/></span><span><strong>You're all caught up</strong><small>Score updates every few seconds</small></span><span className="status-pulse"/></div>
          </aside>
        </div>
        <footer className="site-footer"><a className="brand footer-brand" href="#top"><span className="brand-mark"><span/></span><span>krik<span className="brand-accent">buzz</span></span></a><span>Built for the love of the game.</span><a href="#top" className="footer-top">Back to top ↑</a></footer>
      </main>
    </div>
  );
}
