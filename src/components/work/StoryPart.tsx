export function StoryPart({ number, children }: { number: string; children: React.ReactNode }) {
  return (
    <header className="story-part">
      <span lang="en" className="font-oooh">
        Part {number}
        <svg aria-hidden="true" viewBox="0 0 124 14" fill="none">
          <path d="M3 11Q53 -1 120 4Q76 5 45 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <h2 data-journey-anchor>{children}</h2>
    </header>
  );
}
