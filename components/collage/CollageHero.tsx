"use client";

export function CollageHero() {
  return (
    <section
      id="home"
      className="relative w-full pb-45 pt-30 pr-4 md:pb-32 md:pr-8"
      style={{ paddingLeft: "2vw" }}
    >
      <div className="relative w-full max-w-none mb-20">
        <h1 className="m-0" aria-label="Designer">
          <div
            className="hero-word flex w-full flex-wrap items-center justify-center gap-x-[0.02em] gap-y-1"
            style={{
              fontSize: "10vw",
              letterSpacing: "1",
              color: "#6B1F3A",
              textTransform: "lowercase",
              fontWeight: "400",
              textShadow: "rgb(196 239 33 / 50%) 0px 0px 10px",
            }}
          >
            <span className="font-display font-normal not-italic lowercase leading-[0.82]">
              DESI
            </span>
            <div
              className="portrait-wrapper display-block shrink-0 items-center justify-center"
              data-cursor="design"
            >
              {/* native img: avoids clipping from next/image wrappers; explicit dimensions for LCP */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/portrait.png"
                alt="Elena Pechurina"
                width={200}
                height={250}
                className="block object-cover"
                style={{
                  width: '100%',
                  height: 250,
                  objectFit: "fill",
                  boxShadow:
                    "0 0 0 2px rgba(139, 92, 246, 0.85), 0 0 24px rgba(99, 102, 241, 0.65), 0 0 52px rgba(56, 189, 248, 0.45)",
                borderRadius: "15%",
                border: "2px solid #7f1d3f"
                  }}
              />
            </div>
            <span className="font-display font-normal not-italic lowercase leading-[0.82]">
              GNER
            </span>
          </div>
        </h1>

        <div
          className="font-hand absolute bottom-[-3.5rem] left-0 z-10 w-max max-w-[90vw] -rotate-[15deg] bg-sticker-green px-4 py-2 text-2xl text-amber-50 shadow-[4px_6px_0_rgba(26,26,26,0.12)] sm:bottom-[6rem] sm:text-3xl md:text-[2rem]"
          style={{ left: "15vw", bottom: "-2.5rem" }}
          data-cursor="code"
        >
          &lt;web designer/&gt;
        </div>
        <div
          className="font-hand absolute bottom-[-3.5rem] left-0 z-10 w-max max-w-[90vw] -rotate-[-15deg] bg-sticker-pink px-4 py-2 text-2xl text-amber-50 shadow-[4px_6px_0_rgba(26,26,26,0.12)] sm:bottom-[-6rem] sm:text-3xl md:text-[2rem]"
          style={{ left: "70vw", bottom: "-2.5rem" }}
          data-cursor="code"
        >
          &lt;vibe coder/&gt;
        </div>
      </div>
    </section>
  );
}
