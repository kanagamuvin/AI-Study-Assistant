@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@500;600;700;800&display=swap');
:root{--bg:#080d1b;--panel:#10182b;--panel2:#141f36;--line:rgba(177,194,230,.12);--text:#f4f7ff;--muted:#929db7;--purple:#9278ff;--cyan:#62d9e8}
*{box-sizing:border-box}
html,body{margin:0;min-height:100%;font-family:'DM Sans',sans-serif;color:var(--text);background:var(--bg)}
body{min-height:100vh;overflow-x:hidden;background:radial-gradient(ellipse at 70% 0%,#18234a 0%,#0b1225 42%,#080d1b 78%)}
button,textarea{font:inherit}
button{cursor:pointer}
.ambient{position:fixed;z-index:0;pointer-events:none;border-radius:50%;filter:blur(75px);opacity:.18;animation:float 12s ease-in-out infinite alternate}
.ambient-one{width:320px;height:320px;background:#795bff;top:-130px;right:12%}
.ambient-two{width:260px;height:260px;background:#19baca;bottom:5%;left:20%;animation-delay:-5s}
@keyframes float{to{transform:translate(55px,45px) scale(1.15)}}
.app-shell{position:relative;z-index:1;display:flex;min-height:100vh;max-width:1700px;margin:auto}
.sidebar{width:286px;flex-shrink:0;padding:27px 19px 20px;background:rgba(9,15,30,.78);border-right:1px solid var(--line);backdrop-filter:blur(22px);display:flex;flex-direction:column}
.brand{display:flex;align-items:center;gap:12px;padding:4px 8px 34px;color:inherit;text-decoration:none}
.brand-mark{width:43px;height:43px;display:grid;place-items:center;border-radius:14px;background:linear-gradient(140deg,#a18aff,#6254e8);font-size:25px;box-shadow:0 8px 28px #8068ff55;animation:glow 3s ease-in-out infinite}
@keyframes glow{50%{box-shadow:0 8px 35px #8068ff99;transform:translateY(-2px)}}
.brand-copy strong{display:block;font:800 19px Manrope;letter-spacing:-.6px}.brand-copy em{font-style:normal;color:#a998ff}.brand-copy small{display:block;margin-top:3px;font-size:9px;letter-spacing:1.6px;color:#77839f}
.new-chat{height:47px;border:1px solid #9d8bff66;border-radius:13px;background:linear-gradient(110deg,#8069f4,#6254df);color:#fff;font-weight:700;box-shadow:0 8px 24px #6655db35;transition:.2s}
.new-chat span{font-size:19px;vertical-align:-1px;margin-right:7px}.new-chat:hover{transform:translateY(-2px);filter:brightness(1.12)}
.side-label{font-size:10px;font-weight:700;letter-spacing:1.7px;color:#71809e;margin:32px 8px 12px}
.prompt{display:flex;align-items:center;gap:11px;width:100%;padding:11px 9px;margin:2px 0;border:1px solid transparent;border-radius:12px;background:transparent;text-align:left;color:#dce4f7;transition:.2s}
.prompt:hover{background:#ffffff0b;border-color:var(--line);transform:translateX(3px)}
.prompt-icon{width:34px;height:34px;display:grid;place-items:center;border-radius:10px;font-size:12px;font-weight:800}
.purple{background:#8c72ff22;color:#b3a2ff}.blue{background:#44bde522;color:#75d9f0}.orange{background:#f3a65b22;color:#ffc17e}.green{background:#48d5a222;color:#79e5bd}
.prompt b,.prompt small{display:block}.prompt b{font-size:12px;font-weight:600}.prompt small{font-size:10px;color:#7e8aa6;margin-top:3px}
.sidebar-card{margin-top:auto;padding:17px;border:1px solid #8d7aff30;border-radius:16px;background:linear-gradient(135deg,#7662df20,#27b9c012)}
.sparkle{color:#b7a8ff;font-size:22px;margin-bottom:8px}.sidebar-card b{font-size:12px}.sidebar-card p{font-size:11px;line-height:1.6;color:#99a6c0;margin:6px 0 0}
.sidebar-bottom{display:flex;align-items:center;gap:8px;padding:18px 5px 0;margin-top:17px;border-top:1px solid var(--line);font-size:10px;color:#8c99b4}
.status-dot{width:7px;height:7px;display:inline-block;border-radius:50%;background:#4ee0a2;box-shadow:0 0 10px #4ee0a2}
.version{margin-left:auto;font-size:8px;letter-spacing:1px;color:#596783}
.main{display:flex;flex-direction:column;flex:1;min-width:0;min-height:100vh}
.topbar{height:76px;display:flex;align-items:center;justify-content:space-between;padding:0 5.5%;border-bottom:1px solid var(--line);background:#0b12241c;backdrop-filter:blur(14px)}
.topbar-note{font-size:12px;color:#9ca9c5}.topbar-note span{color:#a995ff;margin-left:5px}.mode-pill{display:flex;align-items:center;gap:8px;padding:9px 13px;border:1px solid var(--line);border-radius:30px;background:#ffffff08;color:#b7c2d9;font-size:10px}.mobile-brand{display:none}
.chat-area{width:min(900px,88%);margin:0 auto;flex:1;display:flex;flex-direction:column;padding:32px 0 18px}
.welcome{text-align:center;margin:auto 0;padding:15px 0 26px;animation:rise .8s ease both}
@keyframes rise{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}
.welcome-orbit{position:relative;width:82px;height:82px;margin:0 auto 22px;display:grid;place-items:center}
.welcome-icon{width:60px;height:60px;display:grid;place-items:center;border-radius:21px;background:linear-gradient(145deg,#a18aff,#6254e8);font-size:32px;box-shadow:0 0 45px #8d76ff55;animation:iconFloat 4s ease-in-out infinite}
@keyframes iconFloat{50%{transform:translateY(-6px) rotate(5deg)}}
.orbit-dot{position:absolute;width:7px;height:7px;border-radius:50%;background:#69ddec;box-shadow:0 0 12px #69ddec}.dot-a{top:2px;right:9px}.dot-b{bottom:4px;left:3px;background:#b09aff}.dot-c{right:0;bottom:20px;width:4px;height:4px}
.eyebrow{font-size:9px;letter-spacing:2.8px;font-weight:700;color:#a797ff;margin:0 0 13px}
.welcome h1{font:800 clamp(30px,4.3vw,48px)/1.15 Manrope;letter-spacing:-1.8px;margin:0}.welcome h1 span{background:linear-gradient(90deg,#b5a5ff,#75dce9);background-clip:text;-webkit-background-clip:text;color:transparent}
.welcome-copy{max-width:490px;margin:16px auto 30px;color:#9aa7c1;font-size:13px;line-height:1.8}
.suggestions{display:grid;grid-template-columns:1fr 1fr;gap:11px;max-width:650px;margin:auto}
.suggestion{display:flex;align-items:center;gap:12px;padding:15px;text-align:left;border:1px solid var(--line);border-radius:15px;background:linear-gradient(135deg,#ffffff0b,#ffffff04);color:var(--text);transition:.25s}
.suggestion:hover{transform:translateY(-4px);border-color:#9d8bff77;background:#8d78ff12;box-shadow:0 12px 28px #0003}
.suggestion-icon{width:39px;height:39px;display:grid;place-items:center;border-radius:12px;font-size:17px}
.suggestion b,.suggestion small{display:block}.suggestion b{font-size:12px}.suggestion small{font-size:10px;color:#8492af;margin-top:4px}.suggestion i{margin-left:auto;font-style:normal;color:#7e8da9;font-size:17px}
.messages{display:flex;flex-direction:column;gap:18px;padding:8px 0 20px}
.message{display:flex;gap:10px;max-width:88%;align-items:flex-start;animation:messageIn .35s ease both}
@keyframes messageIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
.message.user{align-self:flex-end;flex-direction:row-reverse}
.avatar{width:33px;height:33px;flex-shrink:0;border-radius:11px;display:grid;place-items:center;background:linear-gradient(145deg,#8f79ff,#6254df);color:white;font-size:14px;box-shadow:0 4px 14px #7562ef33}
.user .avatar{background:linear-gradient(145deg,#1d9c8a,#197e9b)}
.bubble{padding:13px 16px;border:1px solid var(--line);border-radius:5px 16px 16px 16px;background:#151f35;color:#e4eafa;font-size:13px;line-height:1.75;white-space:pre-wrap;overflow-wrap:anywhere;box-shadow:0 8px 25px #0002}
.user .bubble{border:1px solid #9b89ff44;background:linear-gradient(120deg,#6656d8,#7765e8);color:white;border-radius:16px 5px 16px 16px}
.typing{color:#a99aff!important}
.typing::after{content:' ';display:inline-block;width:22px;height:5px;margin-left:8px;border-radius:5px;background:radial-gradient(circle,#b6a5ff 2px,transparent 3px) 0 0/8px 5px;animation:dots .8s steps(3) infinite}
@keyframes dots{to{background-position:8px 0}}
.composer-wrap{width:min(900px,88%);margin:0 auto;padding:10px 0 22px}
.composer{display:flex;align-items:flex-end;gap:11px;padding:10px 12px 10px 17px;border:1px solid #8f82d94a;border-radius:18px;background:#121c31dd;box-shadow:0 12px 35px #0004;backdrop-filter:blur(15px);transition:.2s}
.composer:focus-within{border-color:#a696ff;box-shadow:0 0 0 3px #8c76ff20,0 12px 35px #0004}
.composer-spark{color:#a997ff;font-size:18px;padding-bottom:10px}
.composer textarea{flex:1;resize:none;min-height:38px;max-height:130px;border:0;outline:0;background:transparent;color:#f3f5ff;font:13px 'DM Sans';padding:10px 0}
.composer textarea::placeholder{color:#7886a3}
.composer button{width:40px;height:40px;flex-shrink:0;border:0;border-radius:13px;background:linear-gradient(145deg,#a18aff,#6756e6);color:white;font-size:22px;box-shadow:0 5px 16px #7561e955;transition:.2s}
.composer button:hover{transform:translateY(-2px);filter:brightness(1.12)}.composer button:disabled{opacity:.5;cursor:wait}
.disclaimer{text-align:center;font-size:9px;color:#64728f;margin:12px 0 0}.disclaimer span{color:#9d8bff;margin-right:4px}
@media(max-width:760px){.sidebar{display:none}.topbar{height:65px;padding:0 5%}.mobile-brand{display:flex;align-items:center;gap:9px;font:800 15px Manrope}.brand-mark.small{width:30px;height:30px;border-radius:10px;font-size:18px}.topbar-note{display:none}.chat-area,.composer-wrap{width:91%}.chat-area{padding:25px 0 12px}.welcome{margin:auto 0}.welcome h1{font-size:34px}.welcome-copy{font-size:12px;margin-bottom:23px}.suggestions{grid-template-columns:1fr;gap:8px}.suggestion{padding:12px}.message{max-width:96%}.sidebar-card{display:none}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important;transition-duration:.01ms!important}}
