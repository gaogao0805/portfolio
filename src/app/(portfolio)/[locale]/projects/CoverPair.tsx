export function CoverPair({ left, right, title = "" }: { left: string; right: string; title?: string }) {
  return (
    <div className="cover-pair">
      <img src={left} alt={title} />
      <img src={right} alt="" />
    </div>
  );
}
