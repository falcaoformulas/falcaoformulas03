import React, { useRef, useEffect } from "react";

const celebs = [
  {
    type: "video",
    src: "/videos/prova-10.mp4",
  },
  {
    type: "image",
    src: "/images/foto1celebridades.png",
  },
  {
    type: "video",
    src: "/videos/prova-11.mp4",
  },
  {
    type: "image",
    src: "/images/foto2celebridades.png",
  },
];

const items = [...celebs, ...celebs, ...celebs];

const CelebrityProofSection = () => {
  const trackRef = useRef(null);
  const animRef = useRef(null);
  const posRef = useRef(0);
  const pausedRef = useRef(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const CARD_WIDTH = 248;
    const TOTAL_ITEMS = celebs.length;
    const LOOP_WIDTH = CARD_WIDTH * TOTAL_ITEMS;
    const SPEED = 0.5;

    const animate = () => {
      if (!pausedRef.current) {
        posRef.current += SPEED;
        if (posRef.current >= LOOP_WIDTH) {
          posRef.current = 0;
        }
        track.style.transform = `translateX(-${posRef.current}px)`;
      }
      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animRef.current);
  }, []);

  return (
    <section
      style={{
        padding: "80px 0",
        position: "relative",
        overflow: "hidden",
        background:
          "radial-gradient(circle at top, rgba(34,211,238,0.12), transparent 35%), linear-gradient(180deg, #08111d 0%, #05070d 100%)",
      }}
    >
      <div style={{ textAlign: "center", marginBottom: 48, padding: "0 16px" }}>
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "8px 16px",
            borderRadius: 9999,
            background: "rgba(255,255,255,0.1)",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "#a5f3fc",
            fontWeight: 900,
            fontSize: 13,
          }}
        >
          ⭐ CELEBRIDADES USAM E APROVAM
        </span>

        <h2
          style={{
            marginTop: 20,
            fontSize: "clamp(1.8rem, 4vw, 2.5rem)",
            fontWeight: 900,
            color: "#fff",
            lineHeight: 1.15,
            maxWidth: 900,
            marginLeft: "auto",
            marginRight: "auto",
          }}
        >
          Se até celebridades{" "}
          <span
            style={{
              background: "linear-gradient(90deg, #67e8f9, #e879f9)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            usam e aprovam
          </span>
          , por que você ainda não experimentou?
        </h2>
      </div>

      <div
        style={{ position: "relative", overflow: "hidden" }}
        onMouseEnter={() => (pausedRef.current = true)}
        onMouseLeave={() => (pausedRef.current = false)}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            bottom: 0,
            width: 80,
            background: "linear-gradient(to right, #08111d, transparent)",
            zIndex: 10,
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            bottom: 0,
            width: 80,
            background: "linear-gradient(to left, #08111d, transparent)",
            zIndex: 10,
            pointerEvents: "none",
          }}
        />

        <div
          ref={trackRef}
          style={{
            display: "flex",
            gap: 8,
            paddingLeft: 16,
            paddingRight: 16,
            willChange: "transform",
          }}
        >
          {items.map((item, index) => (
            <div
              key={`${item.src}-${index}`}
              style={{
                width: 240,
                flexShrink: 0,
                borderRadius: 22,
                overflow: "hidden",
                border: "1px solid rgba(255,255,255,0.1)",
                background: "#0b1422",
                boxShadow: "0 20px 60px rgba(0,0,0,0.4)",
                position: "relative",
              }}
            >
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  paddingBottom: "177.78%",
                  background: "#000",
                  overflow: "hidden",
                }}
              >
                {item.type === "video" ? (
                  <video
                    src={`${item.src}#t=0.1`}
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                    autoPlay
                    loop
                    playsInline
                    preload="auto"
                    muted
                  />
                ) : (
                  <img
                    src={item.src}
                    alt="Prova social"
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: "top",
                      display: "block",
                    }}
                  />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CelebrityProofSection;