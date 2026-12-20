"use client";

import { useEffect, useState } from "react";
import { groups, type Entry } from "./catalog";

export function Gallery({items}: {items:Entry[]}) {
  const [group,setGroup] = useState<Entry["group"]>("all");
  const [view,setView] = useState("grid");
  const [year,setYear] = useState("");
  const filtered = items.filter(item => group==="all" || item.group===group);
  const years = [...new Set(filtered.map(item=>item.year))];

  useEffect(()=>{
    function restore() {
      const query = new URLSearchParams(location.search);
      setView(query.get("view")==="list" ? "list" : "grid");
      setGroup(groups.find(g=>g===query.get("type")) ?? "all");
    }
    restore();
    window.addEventListener("popstate",restore);
    return ()=>window.removeEventListener("popstate",restore);
  },[]);

  useEffect(()=>{
    const cards = document.querySelectorAll<HTMLElement>(".work-entry");
    function update() {
      const card = Array.from(cards).find(c=>c.getBoundingClientRect().bottom>innerHeight*.45);
      setYear(card?.dataset.year ?? cards[cards.length-1]?.dataset.year ?? "");
    }
    update();
    window.addEventListener("scroll",update);
    return ()=>window.removeEventListener("scroll",update);
  },[group,view]);

  function change(type:Entry["group"], mode:string) {
    if(group===type && view===mode) return;
    history.pushState(null,"","?"+new URLSearchParams({type,view:mode}));
    setGroup(type);
    setView(mode);
    scrollTo({top:0,behavior:"instant"});
  }

  return <main className="work-index">
    <header>
      <div>{groups.map(g=><button key={g} aria-pressed={group===g} onClick={()=>change(g,view)}>{g}</button>)}</div>
      <div>{["grid","list"].map(v=><button key={v} aria-pressed={view===v} onClick={()=>change(group,v)}>{v}</button>)}</div>
    </header>
    <aside>{years.map(y=><button key={y} aria-pressed={year===y}
      onClick={()=>document.querySelector(`[data-year="${y}"]`)?.scrollIntoView({block:"center"})}>{y}</button>)}</aside>
    <div className={"work-entries mode-"+view} key={group+view}>
      {filtered.map(item=><a className="work-entry" key={item.slug} href={item.href} data-year={item.year}>
        <div>
          {item.video ? <video src={item.video} poster={item.cover} autoPlay muted loop playsInline/> : <img src={item.cover} alt=""/>}
          <i className="ink" data-group={item.group} aria-hidden>{item.group}</i>
        </div>
        <span>{item.title}</span>
      </a>)}
    </div>
  </main>;
}
