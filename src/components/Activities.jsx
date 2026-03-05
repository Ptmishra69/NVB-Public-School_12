import { useState, useEffect, useRef } from "react";

import afHero from "./images/af_hero.jpg";
import afG1   from "./images/af_g1.jpg";
import afG2   from "./images/af_g2.jpg";
import afG3   from "./images/af_g3.jpg";
import afG4   from "./images/af_g4.jpg";
import afG5   from "./images/af_g5.jpg";
import afG6   from "./images/af_g6.jpg";
import afG7   from "./images/af_g7.jpg";
import afG8   from "./images/af_g8.jpg";
import afG9   from "./images/af_g9.png";
import spHero from "./images/sp_hero.jpg";
import spG1   from "./images/sp_g1.jpg";
import spG2   from "./images/sp_g2.jpg";
import cuHero from "./images/cu_hero.jpg";
import cuG1   from "./images/cu_g1.jpg";
import cuG2   from "./images/cu_g2.jpg";
import cuG3   from "./images/cu_g3.jpg";
import coHero from "./images/co_hero.jpg";
import coG1   from "./images/co_g1.jpg";
import coG2   from "./images/co_g2.jpg";
import coG3   from "./images/co_g3.jpg";
import coG4   from "./images/co_g4.jpg";

const ACTIVITIES = [
  {
    id:"annual", label:"Annual Function", emoji:"🎭", tagline:"A Night to Remember",
    color:"#ff7043", grad:["#ff7043","#e53935"], darkBg:"#2a0d05",
    hero:afHero, heroAlt:"Annual Function dance performance at NVB",
    desc:"Our Grand Annual Function is the most awaited celebration of the year — a spectacular showcase of talent, hard work and creativity where every student takes centre stage.",
    longDesc:"From classical dances and drama to musical recitals and award ceremonies, the Annual Function brings together students, parents, faculty and the entire NVB community for an unforgettable evening. Every class participates, every achievement is recognised, and every child shines.",
    stats:[{v:"500+",l:"Audience"},{v:"200+",l:"Performers"},{v:"All",l:"Classes"},{v:"25+",l:"Years"}],
    highlights:[
      {icon:"🎬",label:"Drama & Theatre",     desc:"Original stage plays and skits performed by students across all classes."},
      {icon:"💃",label:"Dance Performances",  desc:"Classical, folk and fusion dance routines choreographed with dedication."},
      {icon:"🎵",label:"Music & Singing",      desc:"Vocal performances, instrumental recitals and group choir presentations."},
      {icon:"🏅",label:"Award Ceremony",       desc:"Academic toppers, sports champions and special achievers honoured on stage."},
      {icon:"👨‍👩‍👧",label:"Parent Participation",desc:"Parents invited as guests to witness their child's achievements."},
      {icon:"🎤",label:"Chief Guest Address",  desc:"Distinguished guest speakers grace the occasion every year."},
    ],
    gallery:[
      {img:afG1,caption:"Pre-Primary students performing a group dance"},
      {img:afG2,caption:"NCC cadets pyramid display — Silver Jubilee function"},
      {img:afG3,caption:"Haryanvi folk dance performance"},
      {img:afG4,caption:"Senior students group stage performance"},
      {img:afG5,caption:"Colourful folk dance by middle school students"},
      {img:afG6,caption:"Award ceremony — topper felicitated by guests"},
      {img:afG7,caption:"Pink-themed dance performance by junior students"},
      {img:afG8,caption:"Chief guests welcomed at the Annual Function"},
      {img:afG9,caption:"Prize distribution — outstanding achievers honoured"},
    ],
  },
  {
    id:"sports", label:"Sports Day", emoji:"🏅", tagline:"Sweat, Spirit & Victory",
    color:"#1565c0", grad:["#1565c0","#0d47a1"], darkBg:"#040d20",
    hero:spHero, heroAlt:"Sports Day aerial view at NVB ground",
    desc:"Annual Sports Day at NVB is a full day of athletic excellence — celebrating physical fitness, sportsmanship, team spirit and the thrill of healthy competition.",
    longDesc:"From the disciplined march-past to exciting relay races and field events, Sports Day reflects our belief that a healthy body nurtures a healthy mind. Inter-house competition adds excitement while building team identity and school pride.",
    stats:[{v:"4",l:"Houses"},{v:"15+",l:"Events"},{v:"300+",l:"Athletes"},{v:"1 Day",l:"Grand Event"}],
    highlights:[
      {icon:"🏃",label:"Track Events",       desc:"100m, 200m, 400m sprints and relay races for all age groups."},
      {icon:"⚽",label:"Field & Team Sports", desc:"Football, volleyball, kabaddi and cricket matches between houses."},
      {icon:"🎽",label:"March Past",          desc:"A disciplined and spirited march past by all students opens the event."},
      {icon:"🥊",label:"Athletics Events",    desc:"Long jump, high jump, shot put and other field events for seniors."},
      {icon:"🏡",label:"Inter-House Contest", desc:"Four school houses compete for the coveted Sports Day trophy."},
      {icon:"🥇",label:"Medal Ceremony",      desc:"Medals, trophies and certificates awarded to winners and runners-up."},
    ],
    gallery:[
      {img:spHero,caption:"Aerial view of Sports Day parade and march-past"},
      {img:spG1,  caption:"NVB sports ground — pride of the school"},
      {img:spG2,  caption:"Athletes lined up for track events"},
    ],
  },
  {
    id:"cultural", label:"Cultural Events", emoji:"🎨", tagline:"Celebrate Every Culture",
    color:"#7b1fa2", grad:["#7b1fa2","#4a148c"], darkBg:"#120820",
    hero:cuHero, heroAlt:"Cultural dance performance at NVB",
    desc:"Cultural events at NVB are vibrant celebrations of our rich heritage, diverse traditions and shared national identity — fostering pride, unity and artistic expression.",
    longDesc:"From the patriotic grandeur of Republic Day and Independence Day to the colourful joy of Diwali, Holi and Basant Panchami — every festival is an opportunity for students to connect with their roots, express creatively and celebrate together.",
    stats:[{v:"10+",l:"Festivals"},{v:"Year",l:"Round Events"},{v:"All",l:"Classes"},{v:"∞",l:"Creativity"}],
    highlights:[
      {icon:"🇮🇳",label:"National Day Celebrations",desc:"Flag hoisting and patriotic performances on Republic and Independence Day."},
      {icon:"🪔",label:"Diwali Celebrations",        desc:"Rangoli competitions, lamp lighting and cultural performances."},
      {icon:"🎨",label:"Art Exhibitions",             desc:"Student artwork displayed across painting, craft and collage."},
      {icon:"🌺",label:"Seasonal Festivals",          desc:"Basant Panchami, Holi, Rakhi celebrated with colour and music."},
      {icon:"🎤",label:"Inter-Class Competitions",   desc:"Elocution, poetry, fancy dress and debate during cultural week."},
      {icon:"🥁",label:"Folk Music & Dance",          desc:"Traditional Haryanvi and other folk art forms showcased by students."},
    ],
    gallery:[
      {img:cuHero,caption:"Folk dance performance at Annual Function stage"},
      {img:cuG1,  caption:"Haryanvi folk dance by senior girls"},
      {img:cuG2,  caption:"Bhangra performance with vibrant costumes"},
      {img:cuG3,  caption:"Cultural performance — Silver Jubilee celebration"},
    ],
  },
  {
    id:"competitions", label:"Competitions", emoji:"🏆", tagline:"Compete. Excel. Grow.",
    color:"#00695c", grad:["#00695c","#004d40"], darkBg:"#001a15",
    hero:coHero, heroAlt:"Students at awareness programme NVB",
    desc:"Competitions at NVB sharpen students' minds, build confidence and encourage them to push beyond their limits — both within school and on inter-school platforms.",
    longDesc:"We believe competitions are not just about winning — they're about preparation, perseverance and growth. NVB students regularly participate in a wide range of academic, creative and sports competitions, bringing home laurels and invaluable life experiences.",
    stats:[{v:"20+",l:"Competition Types"},{v:"All",l:"Age Groups"},{v:"State",l:"Level"},{v:"Year",l:"Round"}],
    highlights:[
      {icon:"🎙️",label:"Debate & Elocution",  desc:"Intra and inter-school debate competitions developing oratory skills."},
      {icon:"🔬",label:"Science Olympiad",     desc:"Students participate in NTSE, SOF and other national competitions."},
      {icon:"🧮",label:"Quiz Competitions",    desc:"General knowledge, current affairs and subject-specific quiz bowls."},
      {icon:"🖌️",label:"Drawing & Craft",      desc:"Art, painting and handcraft competitions for all age groups."},
      {icon:"✍️",label:"Essay & Poem Writing", desc:"Written expression competitions developing language and creativity."},
      {icon:"💻",label:"Tech & STEM Events",   desc:"Model-making, science fair and coding competitions for upper classes."},
    ],
    gallery:[
      {img:coHero,caption:"Eye health awareness programme — VisionSpring camp"},
      {img:coG1,  caption:"Award ceremony — outstanding student felicitated"},
      {img:coG2,  caption:"Health camp activity with school students"},
      {img:coG3,  caption:"Medical camp and health check-up at NVB"},
      {img:coG4,  caption:"Students in health awareness activities"},
    ],
  },
];

function useInView(threshold=0.08){
  const ref=useRef(null);
  const [inView,setInView]=useState(false);
  useEffect(()=>{
    const el=ref.current; if(!el) return;
    const obs=new IntersectionObserver(([e])=>{if(e.isIntersecting){setInView(true);obs.disconnect();}},{threshold});
    obs.observe(el); return ()=>obs.disconnect();
  },[]);
  return [ref,inView];
}

function Lightbox({images,startIdx,onClose}){
  const [idx,setIdx]=useState(startIdx);
  useEffect(()=>{
    const h=e=>{
      if(e.key==="Escape") onClose();
      if(e.key==="ArrowRight") setIdx(i=>(i+1)%images.length);
      if(e.key==="ArrowLeft")  setIdx(i=>(i-1+images.length)%images.length);
    };
    window.addEventListener("keydown",h);
    document.body.style.overflow="hidden";
    return()=>{window.removeEventListener("keydown",h);document.body.style.overflow="";};
  },[images,onClose]);
  const img=images[idx];
  return(
    <div className="lb-overlay" onClick={onClose}>
      <div className="lb-box" onClick={e=>e.stopPropagation()}>
        <button className="lb-close" onClick={onClose}>✕</button>
        <button className="lb-prev" onClick={()=>setIdx(i=>(i-1+images.length)%images.length)}>‹</button>
        <img src={img.img} alt={img.caption} className="lb-img"/>
        <button className="lb-next" onClick={()=>setIdx(i=>(i+1)%images.length)}>›</button>
        <div className="lb-caption">{img.caption}</div>
        <div className="lb-counter">{idx+1} / {images.length}</div>
      </div>
    </div>
  );
}

function Gallery({images,color,inView}){
  const [lb,setLb]=useState(null);
  return(
    <>
      {lb!==null&&<Lightbox images={images} startIdx={lb} onClose={()=>setLb(null)}/>}
      <div className="gal-grid">
        {images.map((img,i)=>(
          <div key={i} className={`gal-item fade-up ${inView?"vis":""}`} style={{"--d":`${0.05*i}s`}} onClick={()=>setLb(i)}>
            <img src={img.img} alt={img.caption} className="gal-img"/>
            <div className="gal-overlay" style={{background:`linear-gradient(to top,${color}dd 0%,transparent 55%)`}}>
              <span className="gal-caption">{img.caption}</span>
              <span className="gal-zoom">🔍</span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function ActivityBlock({activity:a,inView}){
  return(
    <div className="act-block" id={`act-${a.id}`}>
      <div className={`act-hero fade-up ${inView?"vis":""}`} style={{"--d":"0s"}}>
        <img src={a.hero} alt={a.heroAlt} className="act-hero-img"/>
        <div className="act-hero-overlay" style={{background:`linear-gradient(120deg,${a.darkBg}ee 0%,${a.darkBg}99 50%,${a.darkBg}44 100%)`}}/>
        <div className="act-hero-content">
          <div className="act-hero-badge" style={{background:`${a.color}30`,borderColor:`${a.color}60`,color:a.color}}>{a.emoji} {a.label}</div>
          <h2 className="act-hero-title">{a.tagline}</h2>
          <p className="act-hero-desc">{a.desc}</p>
          <div className="act-hero-stats">
            {a.stats.map(s=>(
              <div key={s.l} className="act-stat">
                <div className="act-stat-val" style={{color:a.color}}>{s.v}</div>
                <div className="act-stat-lbl">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className={`act-about fade-up ${inView?"vis":""}`} style={{"--d":"0.1s"}}>
        <div className="act-about-bar" style={{background:`linear-gradient(135deg,${a.grad[0]},${a.grad[1]})`}}/>
        <p className="act-about-text">{a.longDesc}</p>
      </div>

      <div className={`act-section-label fade-up ${inView?"vis":""}`} style={{"--d":"0.14s"}}>
        <span className="act-hl-dot" style={{background:a.color}}/> Key Highlights
      </div>
      <div className="act-highlights-grid">
        {a.highlights.map((h,i)=>(
          <div key={h.label} className={`act-hl-card fade-up ${inView?"vis":""}`} style={{"--d":`${0.18+i*0.06}s`,"--hc":a.color}}>
            <div className="act-hl-icon">{h.icon}</div>
            <div className="act-hl-title">{h.label}</div>
            <div className="act-hl-desc">{h.desc}</div>
          </div>
        ))}
      </div>

      <div className={`act-section-label fade-up ${inView?"vis":""}`} style={{"--d":"0.35s"}}>
        <span className="act-hl-dot" style={{background:a.color}}/> Photo Gallery
        <span className="act-gal-hint">Click any photo to preview in full</span>
      </div>
      <Gallery images={a.gallery} color={a.color} inView={inView}/>
    </div>
  );
}

export default function Activities(){
  const [activeNav,setActiveNav]=useState("annual");
  const [navStuck,setNavStuck]=useState(false);
  const [headerRef,headerInView]=useInView(0.1);
  const [bodyRef,bodyInView]=useInView(0.03);
  const sectionRef=useRef(null);

  useEffect(()=>{
    const h=()=>{
      const sec=sectionRef.current; if(!sec) return;
      const {top,bottom}=sec.getBoundingClientRect();
      setNavStuck(top<=104&&bottom>164);
    };
    window.addEventListener("scroll",h,{passive:true});
    return()=>window.removeEventListener("scroll",h);
  },[]);

  useEffect(()=>{
    const obs=new IntersectionObserver(
      entries=>entries.forEach(e=>{if(e.isIntersecting) setActiveNav(e.target.dataset.actId);}),
      {rootMargin:"-30% 0px -60% 0px"}
    );
    ACTIVITIES.forEach(a=>{
      const el=document.getElementById(`act-${a.id}`);
      if(el){el.dataset.actId=a.id; obs.observe(el);}
    });
    return()=>obs.disconnect();
  },[]);

  const scrollTo=id=>{
    const el=document.getElementById(`act-${id}`); if(!el) return;
    const offset=navStuck?166:112;
    window.scrollTo({top:el.getBoundingClientRect().top+window.scrollY-offset,behavior:"smooth"});
    setActiveNav(id);
  };

  return(
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@700;800;900&family=Nunito:wght@400;500;600;700;800&display=swap');
        :root{--main-nav:104px;}

        .act-section{background:#f7f9ff;font-family:'Nunito',sans-serif;}

        /* HEADER */
        .act-header{background:linear-gradient(135deg,#0b163a 0%,#1a2e6e 100%);padding:72px 0 0;text-align:center;position:relative;overflow:hidden;}
        .act-header::before{content:'';position:absolute;inset:0;background-image:radial-gradient(rgba(56,182,255,0.07) 1.5px,transparent 1.5px);background-size:28px 28px;}
        .act-hdr-inner{position:relative;z-index:1;max-width:700px;margin:0 auto;padding:0 32px;}
        .act-eyebrow{display:inline-flex;align-items:center;gap:8px;background:rgba(56,182,255,0.12);border:1px solid rgba(56,182,255,0.25);color:#38b6ff;font-size:0.72rem;font-weight:800;letter-spacing:0.1em;text-transform:uppercase;padding:6px 18px;border-radius:100px;margin-bottom:16px;}
        .act-eyebrow-dot{width:6px;height:6px;border-radius:50%;background:#38b6ff;}
        .act-main-title{font-family:'Baloo 2',cursive;font-weight:900;font-size:clamp(2rem,4vw,3rem);color:#fff;line-height:1.12;margin-bottom:14px;}
        .act-main-title span{color:#ff7043;}
        .act-main-sub{color:rgba(255,255,255,0.6);font-size:0.97rem;line-height:1.7;margin-bottom:44px;}

        /* Overview cards — centred, original square shape preserved */
        .act-overview-cards{display:flex;justify-content:center;gap:14px;flex-wrap:wrap;padding:0 32px 52px;position:relative;z-index:1;}
        .act-ov-card{width:210px;background:rgba(255,255,255,0.07);border:2px solid rgba(255,255,255,0.1);border-radius:18px;padding:22px 16px 18px;cursor:pointer;text-align:center;transition:all 0.25s;backdrop-filter:blur(4px);}
        .act-ov-card:hover{transform:translateY(-4px);background:rgba(255,255,255,0.12);border-color:rgba(255,255,255,0.2);}
        .act-ov-card.active{background:var(--cc);border-color:transparent;transform:translateY(-6px);box-shadow:0 12px 36px var(--cs);}
        .act-ov-emoji{font-size:2.2rem;margin-bottom:8px;}
        .act-ov-label{font-family:'Baloo 2',cursive;font-weight:800;font-size:0.88rem;color:#fff;line-height:1.2;margin-bottom:4px;}
        .act-ov-tagline{font-size:0.7rem;font-weight:600;color:rgba(255,255,255,0.6);font-style:italic;}

        /* STICKY SUBNAV — transparent placeholder when not stuck */
        .act-subnav{background:transparent;z-index:90;transition:background 0.3s,box-shadow 0.3s;}
        .act-subnav.stuck{position:fixed;top:var(--main-nav);left:0;right:0;background:#fff;box-shadow:0 4px 20px rgba(35,71,197,0.12);border-bottom:2px solid rgba(35,71,197,0.1);}
        .act-subnav-inner{max-width:1180px;margin:0 auto;padding:0 32px;display:flex;align-items:center;justify-content:center;gap:0;overflow-x:auto;scrollbar-width:none;}
        .act-subnav-inner::-webkit-scrollbar{display:none;}

        /* Buttons: invisible when not stuck, become full tab when stuck */
        .act-nav-btn{display:flex;align-items:center;gap:7px;padding:0;height:0;overflow:hidden;opacity:0;font-size:0;border:none;background:none;cursor:pointer;transition:all 0.28s;white-space:nowrap;color:#6272a4;font-family:'Nunito',sans-serif;font-weight:700;border-bottom:3px solid transparent;margin-bottom:-2px;}
        .act-subnav.stuck .act-nav-btn{padding:15px 22px;height:auto;opacity:1;font-size:0.84rem;overflow:visible;}
        .act-subnav.stuck .act-nav-btn:hover{color:#1a2e6e;}
        .act-subnav.stuck .act-nav-btn.active{color:var(--nb-color,#ff7043);border-bottom-color:var(--nb-color,#ff7043);}
        .act-subnav-spacer{height:52px;display:none;}
        .act-subnav-spacer.visible{display:block;}

        /* CONTENT */
        .act-content{max-width:1180px;margin:0 auto;padding:0 32px 80px;}
        .fade-up{opacity:0;transform:translateY(22px);transition:opacity 0.6s ease var(--d,0s),transform 0.6s ease var(--d,0s);}
        .fade-up.vis{opacity:1;transform:translateY(0);}

        /* BLOCK */
        .act-block{padding-top:56px;}
        .act-block:first-child{padding-top:44px;}

        /* Hero */
        .act-hero{position:relative;border-radius:22px;overflow:hidden;height:440px;box-shadow:0 16px 48px rgba(0,0,0,0.18);}
        .act-hero-img{width:100%;height:100%;object-fit:cover;object-position:center 35%;transition:transform 7s ease;display:block;}
        .act-hero:hover .act-hero-img{transform:scale(1.04);}
        .act-hero-overlay{position:absolute;inset:0;}
        .act-hero-content{position:absolute;left:44px;top:50%;transform:translateY(-50%);max-width:500px;z-index:2;}
        .act-hero-badge{display:inline-flex;align-items:center;gap:6px;border:1.5px solid;border-radius:100px;font-size:0.72rem;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;padding:5px 14px;margin-bottom:14px;}
        .act-hero-title{font-family:'Baloo 2',cursive;font-weight:900;font-size:clamp(1.8rem,3vw,2.8rem);color:#fff;line-height:1.1;margin-bottom:12px;}
        .act-hero-desc{color:rgba(255,255,255,0.72);font-size:0.9rem;line-height:1.65;margin-bottom:24px;}
        .act-hero-stats{display:flex;gap:24px;}
        .act-stat{text-align:center;}
        .act-stat-val{font-family:'Baloo 2',cursive;font-weight:900;font-size:1.4rem;line-height:1;}
        .act-stat-lbl{font-size:0.7rem;font-weight:700;color:rgba(255,255,255,0.55);text-transform:uppercase;letter-spacing:0.06em;margin-top:3px;}

        /* About */
        .act-about{display:flex;background:#fff;border-radius:14px;overflow:hidden;border:1px solid rgba(35,71,197,0.08);box-shadow:0 3px 12px rgba(35,71,197,0.05);}
        .act-about-bar{width:5px;flex-shrink:0;}
        .act-about-text{padding:20px 24px;font-size:0.91rem;color:#3a4665;line-height:1.72;}

        /* Labels */
        .act-section-label{display:flex;align-items:center;gap:8px;font-size:0.75rem;font-weight:800;color:#8892b0;letter-spacing:0.1em;text-transform:uppercase;margin-top:4px;}
        .act-hl-dot{width:8px;height:8px;border-radius:50%;flex-shrink:0;}
        .act-gal-hint{margin-left:auto;font-size:0.72rem;color:#a0aec0;font-weight:600;letter-spacing:0;text-transform:none;font-style:italic;}

        /* Highlights */
        .act-highlights-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;}
        .act-hl-card{background:#fff;border-radius:14px;padding:20px 18px;border:1px solid rgba(35,71,197,0.08);box-shadow:0 2px 10px rgba(35,71,197,0.04);border-top:3px solid var(--hc);transition:transform 0.2s,box-shadow 0.2s;}
        .act-hl-card:hover{transform:translateY(-3px);box-shadow:0 6px 20px rgba(35,71,197,0.1);}
        .act-hl-icon{font-size:1.7rem;margin-bottom:10px;}
        .act-hl-title{font-weight:800;font-size:0.88rem;color:#1a2e6e;margin-bottom:5px;}
        .act-hl-desc{font-size:0.78rem;color:#6272a4;line-height:1.55;}

        /* Gallery */
        .gal-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:12px;}
        .gal-item{position:relative;border-radius:14px;overflow:hidden;cursor:pointer;aspect-ratio:4/3;box-shadow:0 3px 12px rgba(0,0,0,0.1);transition:transform 0.22s,box-shadow 0.22s;}
        .gal-item:hover{transform:translateY(-4px) scale(1.01);box-shadow:0 10px 28px rgba(0,0,0,0.18);}
        .gal-img{width:100%;height:100%;object-fit:cover;display:block;transition:transform 0.4s;}
        .gal-item:hover .gal-img{transform:scale(1.06);}
        .gal-overlay{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:flex-end;padding:14px 16px;opacity:0;transition:opacity 0.25s;}
        .gal-item:hover .gal-overlay{opacity:1;}
        .gal-caption{color:#fff;font-size:0.78rem;font-weight:700;line-height:1.4;}
        .gal-zoom{position:absolute;top:12px;right:12px;background:rgba(255,255,255,0.15);backdrop-filter:blur(4px);border-radius:50%;width:32px;height:32px;display:flex;align-items:center;justify-content:center;font-size:0.9rem;border:1px solid rgba(255,255,255,0.2);}

        .act-divider{height:1px;background:rgba(35,71,197,0.08);margin:12px 0 0;}

        /* LIGHTBOX */
        .lb-overlay{position:fixed;inset:0;background:rgba(0,0,0,0.92);z-index:1000;display:flex;align-items:center;justify-content:center;animation:lbIn 0.2s ease;}
        @keyframes lbIn{from{opacity:0}to{opacity:1}}
        .lb-box{position:relative;max-width:90vw;max-height:90vh;display:flex;flex-direction:column;align-items:center;}
        .lb-img{max-width:90vw;max-height:80vh;object-fit:contain;border-radius:8px;box-shadow:0 20px 60px rgba(0,0,0,0.5);}
        .lb-close{position:absolute;top:-44px;right:0;background:rgba(255,255,255,0.1);border:1.5px solid rgba(255,255,255,0.2);color:#fff;border-radius:50%;width:36px;height:36px;font-size:1rem;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:background 0.2s;}
        .lb-close:hover{background:rgba(255,255,255,0.22);}
        .lb-prev,.lb-next{position:fixed;top:50%;transform:translateY(-50%);background:rgba(255,255,255,0.1);border:1.5px solid rgba(255,255,255,0.2);color:#fff;border-radius:50%;width:48px;height:48px;font-size:1.8rem;cursor:pointer;display:flex;align-items:center;justify-content:center;line-height:1;transition:background 0.2s;}
        .lb-prev{left:20px;}.lb-next{right:20px;}
        .lb-prev:hover,.lb-next:hover{background:rgba(255,255,255,0.22);}
        .lb-caption{color:rgba(255,255,255,0.75);font-size:0.85rem;margin-top:12px;text-align:center;max-width:600px;font-weight:600;}
        .lb-counter{color:rgba(255,255,255,0.4);font-size:0.75rem;margin-top:6px;font-weight:700;}

        /* RESPONSIVE */
        @media(max-width:960px){
          .act-highlights-grid{grid-template-columns:repeat(2,1fr);}
          .act-hero{height:340px;}
          .act-hero-content{left:24px;max-width:85%;}
        }
        @media(max-width:640px){
          .act-content{padding:0 16px 60px;}
          .act-hdr-inner{padding:0 16px;}
          .act-overview-cards{gap:8px;padding:0 16px 44px;}
          .act-ov-card{width:155px;padding:16px 10px 14px;}
          .act-hero{height:260px;}
          .act-hero-stats{gap:14px;}
          .act-highlights-grid{grid-template-columns:1fr;}
          .gal-grid{grid-template-columns:repeat(2,1fr);}
          .act-subnav-inner{justify-content:flex-start;}
          .act-subnav.stuck .act-nav-btn{padding:13px 14px;font-size:0.76rem;}
          .lb-prev{left:8px;}.lb-next{right:8px;}
        }
      `}</style>

      <section className="act-section" id="activities" ref={sectionRef}>

        {/* Header */}
        <div className="act-header" ref={headerRef}>
          <div className="act-hdr-inner">
            <div className={`act-eyebrow fade-up ${headerInView?"vis":""}`} style={{"--d":"0s"}}>
              <span className="act-eyebrow-dot"/> School Life at NVB
            </div>
            <h2 className={`act-main-title fade-up ${headerInView?"vis":""}`} style={{"--d":"0.1s"}}>
              Beyond the Classroom —<br/><span>Life at NVB is Vibrant</span>
            </h2>
            <p className={`act-main-sub fade-up ${headerInView?"vis":""}`} style={{"--d":"0.2s"}}>
              From grand annual celebrations to inter-school competitions, cultural
              festivals and sports championships — NVB students live, learn and grow through every experience.
            </p>
          </div>

          {/* Centered overview cards — original square shape */}
          <div className={`act-overview-cards fade-up ${headerInView?"vis":""}`} style={{"--d":"0.3s"}}>
            {ACTIVITIES.map(a=>(
              <button
                key={a.id}
                className={`act-ov-card ${activeNav===a.id?"active":""}`}
                style={{"--cc":`linear-gradient(135deg,${a.grad[0]},${a.grad[1]})`,"--cs":`${a.color}55`}}
                onClick={()=>scrollTo(a.id)}
              >
                <div className="act-ov-emoji">{a.emoji}</div>
                <div className="act-ov-label">{a.label}</div>
                <div className="act-ov-tagline">{a.tagline}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Sticky subnav: invisible until scroll, morphs into thin bar */}
        <div className={`act-subnav ${navStuck?"stuck":""}`}>
          <div className="act-subnav-inner">
            {ACTIVITIES.map(a=>(
              <button
                key={a.id}
                className={`act-nav-btn ${activeNav===a.id?"active":""}`}
                style={{"--nb-color":a.color}}
                onClick={()=>scrollTo(a.id)}
              >
                <span>{a.emoji}</span> {a.label}
              </button>
            ))}
          </div>
        </div>
        <div className={`act-subnav-spacer ${navStuck?"visible":""}`}/>

        {/* Content */}
        <div className="act-content" ref={bodyRef}>
          {ACTIVITIES.map((a,i)=>(
            <div key={a.id}>
              <ActivityBlock activity={a} inView={bodyInView}/>
              {i<ACTIVITIES.length-1&&<div className="act-divider"/>}
            </div>
          ))}
        </div>

      </section>
    </>
  );
}