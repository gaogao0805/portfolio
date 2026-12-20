"use client";

import { useEffect, useRef, useState } from "react";

import type { Entry } from "./projects/catalog";
const marks: Record<string,string> = {
  "shipped-game":"play!", "shipped-app":"AI app", "mood-trace":"mood",
  "cyber-warfare":"cards", "event-visual":"visual"
};

export function Reel({items, intro, zh}:{items:Entry[]; intro:string; zh:boolean}) {
  const stage = useRef<HTMLDivElement>(null);
  const [current,setCurrent] = useState(0);
  const [hover,setHover] = useState<number>();
  const [count,setCount] = useState(0);
  const active = hover ?? current;
  useEffect(()=>{
    const video = stage.current?.querySelector("video");
    if (!video || !items[active]?.video || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const visibility = new IntersectionObserver(([entry])=>{
      if (entry.isIntersecting) void video.play().catch(()=>{});
      else video.pause();
    });
    visibility.observe(video);
    return ()=>{ visibility.disconnect(); video.pause(); };
  },[active,items]);

  useEffect(()=>{
    const el = stage.current!;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const start = performance.now();
    let position = window.scrollY, frame = 0;
    function paint() {
      frame = 0;
      const elapsed = performance.now()-start;
      const distance = window.scrollY-position;
      position += reduced.matches || Math.abs(distance)<.5 ? distance : distance*.16;
      const h = el.clientHeight;
      const progress = position/h;
      const expand = Math.min(1,Math.max(0,progress));
      const index = Math.max(0,Math.min(items.length-1,(progress-1.5)/.55));
      el.style.setProperty("--expand",String(expand));
      el.style.setProperty("--lift",String(index));
      el.style.setProperty("--enter",String(Math.min(1,Math.max(0,(progress-.85)/.65))));
      setCurrent(Math.round(index));
      setCount(reduced.matches ? 100 : Math.min(100,Math.floor(elapsed/9)));
      if (position!==window.scrollY || elapsed<920) schedule();
    }
    function schedule(){ if (!frame) frame=requestAnimationFrame(paint); }

    paint();
    window.addEventListener("scroll",schedule);
    window.addEventListener("resize",schedule);
    return ()=>{

      window.removeEventListener("scroll",schedule);
      window.removeEventListener("resize",schedule);
      cancelAnimationFrame(frame);
    };
  },[items.length]);
  return <>
    <div className={count===100?"counter done":"counter"} aria-hidden>{count}</div>
    <section className="track" style={{height:(3+(items.length-1)*.55)*100+"svh"}}>
      <div id="works"><span id="work" /></div>
      <div className="stage" ref={stage}>
        <h1>Hey<br/>I’m Zoey
          <svg viewBox="0 0 180 140" aria-hidden>
            <path d="M12 106L52 24M59 104L85 10M18 75L91 49M130 19L97 30 75 91 117 74M80 64L115 49M124 24L139 64 177 5M140 61L113 115M25 129L148 93"/>
          </svg>
        </h1>
        <div className="intro">
          <svg viewBox="0 0 100 96" aria-hidden><path d="M21 35Q-1 40 14 59L22 56Q41 109 72 65L80 41Q98 40 80 29L96 9 66 17 72 3 40 18 14 5 22 25 4 16 21 35 45 24 34 36 69 20 55 32 89 15M33 42l3 9m23-11-3 9M35 58Q50 78 61 54Q48 60 35 58M20 32L15 14 31 29 57 8 47 24 83 5 64 31"/></svg>
          {intro}
        </div>
        <a className="hint" href="#works">⇣ {zh?"向下滚动":"scroll"}</a>
        <div className="screen">
          {items.map((item,i)=>item.video
            ? <video key={item.slug} muted loop playsInline preload="none" poster={item.cover} src={item.video} style={{opacity:active===i?1:0}}/>
            : <img key={item.slug} alt="" src={item.cover} style={{opacity:active===i?1:0}}/>
          )}
        </div>
        <div className="titles" onMouseLeave={()=>setHover(undefined)}>
          {items.map((item,i)=><a key={item.slug} href={item.href}
            data-project={item.slug} data-active={active===i} onPointerMove={e=>{if(e.pointerType==="mouse")setHover(i)}}
            onFocus={()=>setHover(i)} onBlur={()=>setHover(undefined)}>
            {item.title}<i aria-hidden>{marks[item.slug]}</i>
          </a>)}
        </div>
      </div>
    </section>
  </>;
}
