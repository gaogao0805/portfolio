"use client";

import { useEffect, useRef, useState } from "react";
import { CoverPair } from "./CoverPair";
import type { Entry } from "./catalog";

export function Gallery({ items }: { items: Entry[] }) {
  const grid = useRef<HTMLDivElement>(null);
  const groups = [...new Set(items.map(item => item.group))];
  const [active, setActive] = useState(groups[0]);

  useEffect(() => {
    const cards = Array.from(grid.current!.querySelectorAll<HTMLElement>("[data-group]"));
    function update() {
      const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
      const index = atEnd ? cards.length - 1 :
        cards.findIndex(card => card.getBoundingClientRect().bottom > innerHeight * .42);
      if (items[index]) setActive(items[index].group);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items]);

  function jump(group: Entry["group"]) {
    grid.current?.querySelector<HTMLElement>(`[data-group="${group}"]`)?.scrollIntoView({ block: "start" });
  }

  return (
    <main className="work-index">
      <aside>
        {groups.map(group => (
          <button key={group} aria-pressed={active === group} onClick={() => jump(group)}>
            {group}
          </button>
        ))}
      </aside>
      <div className="work-entries" ref={grid}>
        {items.map(item => (
          <a className="work-entry" key={item.slug} href={item.href} data-group={item.group}>
            {item.cover && item.detailCover ? (
              <CoverPair left={item.cover} right={item.detailCover} />
            ) : (
              <div>
                {item.video
                  ? <video src={item.video} poster={item.cover} autoPlay muted loop playsInline />
                  : <img src={item.cover} alt="" />}
              </div>
            )}
            <small>{item.group}</small>
            <span>{item.title}</span>
          </a>
        ))}
      </div>
    </main>
  );
}
