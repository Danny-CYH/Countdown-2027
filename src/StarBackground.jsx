import SkyLanterns from "./components/SkyLanterns";

const STARS = Array.from({ length: 160 }, () => ({
  left: Math.random() * 100,
  top: Math.random() * 100,
  size: Math.random() * 2 + 0.6,
  delay: Math.random() * 5,
  duration: 2.5 + Math.random() * 3,
}));

const DUST = Array.from({ length: 180 }, () => {
  const edge = Math.random();
  let left, top;
  if (edge < 0.4) {
    left = Math.random() * 18;
    top = Math.random() * 100;
  } else if (edge < 0.8) {
    left = 82 + Math.random() * 18;
    top = Math.random() * 100;
  } else {
    left = Math.random() * 100;
    top = 80 + Math.random() * 20;
  }
  return {
    left,
    top,
    size: Math.random() * 1.2 + 0.4,
    dur: 8 + Math.random() * 6,
    delay: Math.random() * 5,
  };
});

const METEORS = Array.from({ length: 7 }, (_, i) => ({
  left: 5 + Math.random() * 85,
  top: Math.random() * 35,
  delay: i * 2.5 + Math.random() * 2,
  duration: 2.2 + Math.random() * 1.6,
}));

const NEBULAS = [
  {
    left: "10%",
    top: "15%",
    size: "60vmin",
    color: "rgba(90,120,200,0.16)",
    dur: "18s",
    delay: "0s",
  },
  {
    left: "70%",
    top: "20%",
    size: "50vmin",
    color: "rgba(160,120,220,0.12)",
    dur: "22s",
    delay: "2s",
  },
  {
    left: "25%",
    top: "65%",
    size: "55vmin",
    color: "rgba(80,150,180,0.12)",
    dur: "20s",
    delay: "4s",
  },
  {
    left: "80%",
    top: "70%",
    size: "45vmin",
    color: "rgba(200,140,100,0.1)",
    dur: "24s",
    delay: "1s",
  },
  {
    left: "-10%",
    top: "-10%",
    size: "70vmin",
    color: "rgba(80,110,180,0.14)",
    dur: "22s",
    delay: "1s",
  },
  {
    left: "70%",
    top: "-15%",
    size: "65vmin",
    color: "rgba(150,110,210,0.12)",
    dur: "26s",
    delay: "3s",
  },
  {
    left: "-15%",
    top: "65%",
    size: "70vmin",
    color: "rgba(70,130,170,0.12)",
    dur: "24s",
    delay: "2s",
  },
  {
    left: "75%",
    top: "70%",
    size: "60vmin",
    color: "rgba(200,130,90,0.1)",
    dur: "28s",
    delay: "4s",
  },
];

export default function StarBackground({ ended = false }) {
  return (
    <div
      className={`fixed inset-0 z-0 overflow-hidden transition-colors duration-2500
                  ${
                    ended
                      ? "bg-[radial-gradient(ellipse_at_bottom,#3a2a12_0%,#120c04_100%)]"
                      : "bg-[radial-gradient(ellipse_at_bottom,#141c2e_0%,#080b12_60%,#04050a_100%)]"
                  }`}
    >
      {/* 星云光斑 */}
      <div
        className={`absolute inset-0 transition-opacity duration-2000 ${ended ? "opacity-40" : "opacity-100"}`}
      >
        {NEBULAS.map((n, i) => (
          <div
            key={i}
            className="nebula absolute rounded-full pointer-events-none"
            style={{
              left: n.left,
              top: n.top,
              width: n.size,
              height: n.size,
              background: `radial-gradient(circle, ${n.color} 0%, transparent 70%)`,
              filter: "blur(40px)",
              animationDuration: n.dur,
              animationDelay: n.delay,
            }}
          />
        ))}
      </div>

      {/* 边缘星尘 */}
      <div
        className={`absolute inset-0 transition-opacity duration-1500 ${ended ? "opacity-50" : "opacity-80"}`}
      >
        {DUST.map((d, i) => (
          <span
            key={i}
            className="dust absolute rounded-full bg-white/40"
            style={{
              left: `${d.left}%`,
              top: `${d.top}%`,
              width: d.size,
              height: d.size,
              animationDuration: `${d.dur}s`,
              animationDelay: `${d.delay}s`,
            }}
          />
        ))}
      </div>

      {/* 主星 */}
      <div
        className={`absolute inset-0 transition-opacity duration-1500 ${ended ? "opacity-30" : "opacity-100"}`}
      >
        {STARS.map((s, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white animate-twinkle"
            style={{
              left: `${s.left}%`,
              top: `${s.top}%`,
              width: s.size,
              height: s.size,
              animationDelay: `${s.delay}s`,
              animationDuration: `${s.duration}s`,
            }}
          />
        ))}
      </div>

      {/* 流星 */}
      <div
        className={`absolute inset-0 transition-opacity duration-1200 ${ended ? "opacity-0" : "opacity-100"}`}
      >
        {METEORS.map((m, i) => (
          <span
            key={i}
            className="meteor absolute h-0.5 w-25 rounded-full
                       bg-linear-to-r from-white via-white/60 to-transparent
                       opacity-0 pointer-events-none"
            style={{
              left: `${m.left}%`,
              top: `${m.top}%`,
              animationDelay: `${m.delay}s`,
              animationDuration: `${m.duration}s`,
            }}
          />
        ))}
      </div>

      {/* 左右底部光柱 */}
      <div
        className={`absolute left-0 bottom-0 h-[60vh] w-[18vw]
                       bg-linear-to-t from-amber-200/10 to-transparent
                       blur-3xl pointer-events-none
                       transition-opacity duration-2000
                       ${ended ? "opacity-100" : "opacity-0"}`}
      />
      <div
        className={`absolute right-0 bottom-0 h-[60vh] w-[18vw]
                       bg-linear-to-t from-amber-200/10 to-transparent
                       blur-3xl pointer-events-none
                       transition-opacity duration-2000
                       ${ended ? "opacity-100" : "opacity-0"}`}
      />

      {/* 倒计时结束后的暖光与飘浮光点 */}
      {ended && (
        <>
          <SkyLanterns />
          <div className="sunrise-glow">
            {Array.from({ length: 16 }).map((_, i) => (
              <span
                key={i}
                className="float-dot"
                style={{
                  left: `${8 + ((i * 37) % 84)}%`,
                  animationDelay: `${(i % 5) * 0.7}s`,
                  animationDuration: `${6 + (i % 4)}s`,
                }}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
