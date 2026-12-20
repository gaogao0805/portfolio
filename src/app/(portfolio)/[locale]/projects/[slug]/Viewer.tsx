"use client";

import { useRef } from "react";
import type { Entry } from "../catalog";

export function Viewer({item}:{item:Entry}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const preview = useRef<HTMLVideoElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  function open(){
    preview.current?.pause();
    dialog.current?.showModal();
    if(player.current) {
      player.current.currentTime = 0;
      void player.current.play().catch(()=>{});
    }
  }
  return <>
    <button className="case-media" onClick={open} aria-label={"View "+item.title}
      onPointerMove={e=>{
        const rect=e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--x",e.clientX-rect.left+"px");
        e.currentTarget.style.setProperty("--y",e.clientY-rect.top+"px");
      }}>
      {item.video ? <video ref={preview} autoPlay loop playsInline muted poster={item.cover} src={item.video}/> : <img src={item.cover} alt={item.title}/>}
      <span>view</span>
    </button>
    <dialog className="case-viewer" ref={dialog} aria-label={item.title}
      onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}
      onClose={()=>{player.current?.pause();void preview.current?.play().catch(()=>{})}}>
      <button onClick={()=>dialog.current?.close()}>close ×</button>
      {item.video ? <video ref={player} src={item.video} controls playsInline preload="none"/> : <img src={item.cover} alt={item.title}/>}
    </dialog>
  </>;
}
