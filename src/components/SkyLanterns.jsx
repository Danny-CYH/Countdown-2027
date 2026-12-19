const BLESSINGS = [
  "平安喜乐",
  "万事顺意",
  "有人陪伴",
  "好好吃饭",
  "慢慢来",
  "被温柔以待",
  "心想事成",
  "睡个好觉",
  "明年见",
];

const LANTERNS = Array.from({ length: 9 }, (_, i) => ({
  left: 8 + (i * 37) % 84,
  delay: i * 0.7,
  duration: 9 + (i % 4) * 2,
  scale: 0.9 + (i % 3) * 0.15,
  blessing: BLESSINGS[i % BLESSINGS.length],
}));

export default function SkyLanterns() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {LANTERNS.map((l, i) => (
        <div
          key={i}
          className="lantern absolute bottom-0"
          style={{
            left: `${l.left}%`,
            animationDelay: `${l.delay}s`,
            animationDuration: `${l.duration}s`,
            transform: `scale(${l.scale})`,
          }}
        >
          <div className="lantern-body" />
          <div className="lantern-glow" />
          <span className="lantern-badge">{l.blessing}</span>
        </div>
      ))}
    </div>
  );
}