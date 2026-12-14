import React, { useState } from "react";
import { SCRAPBOOK_DATA } from "./data/scrapbookData";
import SunflowerBloom from "./components/SunflowerBloom";

const assetUrl = (path) => {
  if (!path) return "";
  if (path.startsWith("http") || path.startsWith("data:")) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const stripped =
    base && path.startsWith(`${base}/`) ? path.slice(base.length) : path;
  return `${base}${stripped.startsWith("/") ? stripped : `/${stripped}`}`;
};

const extractYoutubeId = (urlOrId = "") => {
  const clean = urlOrId.trim();
  const match = clean.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/|v\/)|music\.youtube\.com\/watch\?v=)([a-zA-Z0-9_-]{11})/
  );
  return match ? match[1] : clean;
};

function PolaroidCard({ src, caption, rotation = "0deg", onZoom, className = "" }) {
  return (
    <button
      type="button"
      onClick={() => onZoom({ src, caption })}
      style={{ transform: `rotate(${rotation})` }}
      className={`group relative bg-[#f2f1eb] p-2.5 sm:p-3 pb-7 sm:pb-8 shadow-xl border border-stone-300 transition-all duration-300 hover:scale-105 active:scale-[0.98] hover:z-20 cursor-pointer text-left ${className}`}
    >
      <div className="overflow-hidden bg-stone-200 aspect-[4/5]">
        <img
          src={assetUrl(src)}
          alt={caption || "Memory"}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      {caption && (
        <p className="mt-2 text-center text-xs sm:text-sm text-stone-600 font-medium tracking-wide">
          {caption}
        </p>
      )}
    </button>
  );
}

export default function App() {
  // Stages: "intro" -> "closed" -> "opening" -> "sunflowers" -> "scrapbook"
  const [stage, setStage] = useState("intro");
  const [saidNo, setSaidNo] = useState(false);
  const [showSongPlayer, setShowSongPlayer] = useState(false);
  const [lightboxItem, setLightboxItem] = useState(null);
  const [openExtraIndex, setOpenExtraIndex] = useState(null);
  const gateColor = "#2b4c7e";
  // const gateDisplayFont = "'Moo Lah Lah', 'Henny Penny', cursive";
  const gateDisplayFont = "'Henny Penny', cursive";
  const gateUiFont = "'Fira Sans', 'Inter', sans-serif";

  const spread2NoteSize = "text-[24px] sm:text-[30px] leading-relaxed";
  const titleFont = SCRAPBOOK_DATA.defaultTitleFont;
  const bodyFont = SCRAPBOOK_DATA.defaultBodyFont;
  const inkColor = "#2d3a4b";

  const cameraImg =
    SCRAPBOOK_DATA.cover.cameraSticker || SCRAPBOOK_DATA.cover.envelopeFlap;
  const bouquetImg =
    SCRAPBOOK_DATA.cover.bouquetSticker || SCRAPBOOK_DATA.cover.cornerDecor;
  const line3 = SCRAPBOOK_DATA.cover.line3 || "Baby";

  const handleOpenEnvelope = () => {
    if (stage !== "closed") return;
    setStage("opening");
    setTimeout(() => {
      setStage("sunflowers");
    }, 850);
  };

  const ytVideoId = extractYoutubeId(
    SCRAPBOOK_DATA.spread3.songCard.youtubeUrl ||
      SCRAPBOOK_DATA.spread3.songCard.youtubeId
  );

  return (
    <div
      className="min-h-[100dvh] bg-cover bg-center bg-fixed relative overflow-x-hidden selection:bg-pink-200"
      style={{ backgroundImage: `url(${assetUrl(SCRAPBOOK_DATA.assets.pageBg)})` }}
    >
      {/* Light tint only on open scrapbook spreads */}
      <div
        className={`min-h-[100dvh] transition-colors duration-700 ${
          stage === "scrapbook" ? "bg-[#dcecfc]/70 backdrop-blur-[1px]" : ""
        }`}
      >
      {/* STAGE 0: INTRO "DO YOU WANT TO SEE?" GATE */}
        {stage === "intro" && (
          <main className="min-h-[100dvh] w-full flex flex-col items-center justify-center px-5 py-10 text-center select-none">
            {!saidNo ? (
              <div
                key="ask"
                className="relative max-w-3xl w-full flex flex-col items-center"
              >
                <div className="relative flex items-center justify-center animate-[fadeInUp_0.45s_ease-out_both]">
                  <h1
                    style={{
                      fontFamily: bodyFont,
                      color: gateColor,
                    }}
                    className="text-[76px] sm:text-[120px] leading-none font-normal tracking-wide drop-shadow-[0_4px_0_rgba(255,255,255,0.95)]"
                  >
                    Hey!!
                  </h1>
                  <img
                    src={assetUrl("/_assets/media/cat-ask.png")}
                    alt="Cute kitten"
                    // className="w-32 sm:w-45 -ml-2 -mt-6 sm:-mt-10 rotate-3 object-contain drop-shadow-md pointer-events-none"
                    className="w-28 sm:w-40 ml-2 sm:ml-4 -mt-5 sm:-mt-9  object-contain drop-shadow-md pointer-events-none"
                  />
                </div>

                <p
                  style={{
                    fontFamily: gateUiFont,
                    animationDelay: "80ms",
                  }}
                  className="mt-8 sm:mt-12 text-4xl sm:text-6xl leading-tight font-bold text-[#1e3557] tracking-normal drop-shadow-[0_1px_0_rgba(255,255,255,0.85)] animate-[fadeInUp_0.45s_ease-out_both]"
                >
                  I made something for you
                </p>

                <p
                  style={{
                    fontFamily: bodyFont,
                    animationDelay: "160ms",
                  }}
                  className="mt-2 sm:mt-3 text-4xl sm:text-6xl text-[#2b4c7e] leading-tight drop-shadow-[0_1px_0_rgba(255,255,255,0.85)] animate-[fadeInUp_0.45s_ease-out_both]"
                >
                  Do you want to see?
                </p>

                <div
                  style={{ animationDelay: "240ms" }}
                  className="mt-9 sm:mt-11 flex items-center justify-center gap-6 sm:gap-9 animate-[fadeInUp_0.45s_ease-out_both]"
                >
                  <button
                    type="button"
                    onClick={() => setStage("closed")}
                    style={{ fontFamily: gateUiFont }}
                    className="px-12 sm:px-16 py-4 sm:py-5 rounded-full bg-gradient-to-b from-[#3b67a6] to-[#234270] border-2 border-white/90 text-white text-2xl sm:text-4xl font-bold tracking-wide shadow-[0_8px_20px_rgba(35,66,112,0.28)] hover:-translate-y-0.5 hover:scale-105 hover:shadow-[0_12px_24px_rgba(35,66,112,0.36)] active:scale-95 transition-all duration-200 cursor-pointer"
                  >
                    Yes
                  </button>

                  <button
                    type="button"
                    onClick={() => setSaidNo(true)}
                    style={{ fontFamily: gateUiFont }}
                    className="px-12 sm:px-16 py-4 sm:py-5 rounded-full bg-gradient-to-b from-[#6987b3] to-[#4a6794] border-2 border-white/90 text-white text-2xl sm:text-4xl font-bold tracking-wide shadow-[0_8px_20px_rgba(74,103,148,0.25)] hover:-translate-y-0.5 hover:scale-105 hover:shadow-[0_12px_24px_rgba(74,103,148,0.34)] active:scale-95 transition-all duration-200 cursor-pointer"
                  >
                    No
                  </button>
                </div>
              </div>
            ) : (
              <div
                key="angry"
                className="max-w-2xl w-full flex flex-col items-center"
              >
                <img
                  src={assetUrl("/_assets/media/cat-angry.png")}
                  alt="Angry cat with flower"
                  className="w-40 sm:w-56 mb-4 object-contain drop-shadow-md pointer-events-none animate-[fadeInUp_0.4s_ease-out_both]"
                />

                <h1
                  style={{
                    fontFamily: gateDisplayFont,
                    color: gateColor,
                    animationDelay: "80ms",
                  }}
                  className="text-5xl sm:text-8xl leading-tight font-normal tracking-wide uppercase drop-shadow-[0_4px_0_rgba(255,255,255,0.95)] animate-[fadeInUp_0.4s_ease-out_both]"
                >
                  HOW DARE YOU?
                </h1>

                <button
                  type="button"
                  onClick={() => setSaidNo(false)}
                  style={{
                    fontFamily: gateUiFont,
                    animationDelay: "160ms",
                  }}
                  className="mt-8 sm:mt-10 px-12 sm:px-16 py-4 sm:py-5 rounded-full bg-gradient-to-b from-[#3b67a6] to-[#234270] border-2 border-white/90 text-white text-2xl sm:text-3xl font-bold tracking-wide shadow-[0_8px_20px_rgba(35,66,112,0.28)] hover:-translate-y-0.5 hover:scale-105 hover:shadow-[0_12px_24px_rgba(35,66,112,0.36)] active:scale-95 transition-all duration-200 cursor-pointer animate-[fadeInUp_0.4s_ease-out_both]"
                >
                  Go back!
                </button>
              </div>
            )}
          </main>
        )}
        {/* STAGE 1: ENVELOPE COVER SCENE */}
        {(stage === "closed" || stage === "opening") && (
          <main
            className={`min-h-[100dvh] flex flex-col items-center justify-center px-3 py-6 transition-opacity duration-500 ${
              stage === "opening" ? "opacity-95" : "opacity-100"
            }`}
          >
            <div
              onClick={handleOpenEnvelope}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && handleOpenEnvelope()}
              className="relative w-full max-w-[660px] aspect-[5/4] sm:aspect-[16/11] cursor-pointer group select-none"
            >
              {/* ENVELOPE ASSEMBLY (Increases in size when clicked) */}
              <div
                className={`absolute left-[47%] sm:left-[45%] -translate-x-1/2 top-[4%] sm:top-[6%] w-[64%] sm:w-[56%] h-[78%] -rotate-6 transition-all duration-700 ease-out ${
                  stage === "opening"
                    ? "scale-[1.22] sm:scale-[1.35] z-30"
                    : "scale-100"
                }`}
              >
                {/* 1. Open Cream Envelope Back + Top Flap */}
                <img
                  src={assetUrl(SCRAPBOOK_DATA.cover.envelopeBack)}
                  alt=""
                  className="absolute inset-0 w-full h-full object-contain pointer-events-none drop-shadow-md"
                />

                {/* 2. Clipped Inner Pocket */}
                <div className="absolute inset-x-[9%] -top-[10%] bottom-[10%] overflow-hidden rounded-b-xl pointer-events-none">
                  <div
                    className={`absolute inset-x-0 mx-auto w-full h-[92%] transition-all duration-700 ease-out ${
                      stage === "opening"
                        ? "-top-[6%] scale-105"
                        : "top-[6%] group-hover:top-[1%]"
                    }`}
                  >
                    <div className="relative w-full h-full shadow-md rounded-sm overflow-hidden bg-[#f8f6f0]">
                      <img
                        src={assetUrl(SCRAPBOOK_DATA.cover.cardInsert)}
                        alt="Birthday Card"
                        className="w-full h-full object-cover object-top"
                      />
                      {/* Cursive "Happy Birthday Baby" */}
                      <div
                        style={{ fontFamily: titleFont }}
                        className="absolute inset-x-0 top-[9%] sm:top-[12%] flex flex-col items-center justify-center gap-2 sm:gap-5 text-center text-[#1a202c] px-2"
                      >
                        <span className="text-[19px] sm:text-3xl md:text-[36px] leading-[1.15]">
                          {SCRAPBOOK_DATA.cover.line1}
                        </span>
                        <span className="text-[19px] sm:text-3xl md:text-[36px] leading-[1.15]">
                          {SCRAPBOOK_DATA.cover.line2}
                        </span>
                        <span className="text-[17px] sm:text-2xl md:text-[30px] leading-[1.15]">
                          {line3}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 3. Front Envelope Pocket with Hearts */}
                <img
                  src={assetUrl(SCRAPBOOK_DATA.cover.envelopeFront)}
                  alt=""
                  className="absolute bottom-[5%] inset-x-0 w-full object-contain pointer-events-none drop-shadow-sm"
                />
              </div>

              {/* 4. Canon G7X Digital Camera (Bottom-Left) */}
              <img
                src={assetUrl(cameraImg)}
                alt="Canon G7X"
                className={`absolute bottom-[13%] left-[1%] sm:left-[3%] w-[31%] sm:w-[32%] object-contain z-20 pointer-events-none drop-shadow-lg transition-all duration-500 ${
                  stage === "opening"
                    ? "opacity-0 scale-90"
                    : "group-hover:scale-105"
                }`}
              />

              {/* 5. Sunflower & Blue Hydrangea Bouquet (Right) */}
              <img
                src={assetUrl(bouquetImg)}
                alt="Bouquet"
                className={`absolute bottom-[11%] right-[1%] sm:right-[2%] w-[35%] sm:w-[37%] object-contain z-20 pointer-events-none drop-shadow-xl transition-all duration-500 ${
                  stage === "opening"
                    ? "opacity-0 scale-90"
                    : "group-hover:scale-105"
                }`}
              />

              {/* 6. Clean "click me!" prompt centered under the envelope */}
              <p
                style={{ fontFamily: bodyFont }}
                className={`absolute bottom-[1%] sm:bottom-[2%] left-[47%] sm:left-[45%] -translate-x-1/2 text-xl sm:text-2xl md:text-[28px] text-slate-900 tracking-wide whitespace-nowrap transition-all duration-300 ${
                  stage === "opening" ? "opacity-0" : "group-hover:scale-110"
                }`}
              >
                {SCRAPBOOK_DATA.cover.ctaText}
              </p>
            </div>
          </main>
        )}

        {/* STAGE 2: SUNFLOWER BLOOM ANIMATION OVER GINGHAM BACKGROUND */}
        {stage === "sunflowers" && (
          <SunflowerBloom
            titleFont={titleFont}
            bodyFont={bodyFont}
            caption="Sunflowers for you, Happy Birthday Baby ♡"
            onComplete={() => setStage("scrapbook")}
          />
        )}

        {/* STAGE 3: OPEN SCRAPBOOK SPREADS */}
        {stage === "scrapbook" && (
          <main className="max-w-5xl mx-auto px-3 sm:px-4 py-6 sm:py-10 space-y-8 sm:space-y-16 animate-[fadeIn_0.7s_ease-out]">
            {/* Top Navigation Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setStage("closed")}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-medium text-sky-900 shadow hover:bg-white active:scale-95 transition cursor-pointer"
                >
                  ← Envelope
                </button>
                <button
                  type="button"
                  onClick={() => setStage("sunflowers")}
                  className="inline-flex items-center gap-1.5 rounded-full bg-amber-50/95 px-3.5 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-medium text-amber-900 shadow border border-amber-200/80 hover:bg-white active:scale-95 transition cursor-pointer"
                >
                  🌻 Replay Bloom
                </button>
              </div>
              <span
                style={{ fontFamily: titleFont }}
                className="text-base sm:text-xl text-sky-900"
              >
                {SCRAPBOOK_DATA.cover.line1} {SCRAPBOOK_DATA.cover.line2} {line3}
              </span>
            </div>

            {/* SPREAD 1A: MOBILE DIARY VIEW (< 768px — Stacked Cream Pages for Easy Phone Reading) */}
            <section className="md:hidden space-y-5">
              {/* Mobile Page 1: "23" + Tilted Cupcake + Note */}
              <div className="relative rounded-2xl bg-[#f7f4ec] px-6 py-8 shadow-xl border border-stone-200/90 text-center">
                {/* Decorative Top Binder Rings */}
                <div
                  aria-hidden="true"
                  className="flex justify-center gap-12 -mt-10 mb-5"
                >
                  {[0, 1, 2].map((ring) => (
                    <span
                      key={ring}
                      className="w-3.5 h-6 rounded-full bg-gradient-to-b from-stone-400 via-stone-200 to-stone-500 shadow border border-stone-500/60"
                    />
                  ))}
                </div>

                <div className="relative inline-flex items-center justify-center mt-1">
                  <span
                    style={{ fontFamily: "'Para', sans-serif" }}
                    className="text-7xl font-bold leading-none text-[#f697cc] drop-shadow-xs"
                  >
                    {SCRAPBOOK_DATA.spread1.ageNumber}
                  </span>
                  {SCRAPBOOK_DATA.spread1.stickers[0] && (
                    <img
                      src={assetUrl(SCRAPBOOK_DATA.spread1.stickers[0])}
                      alt="Birthday cupcake"
                      className="absolute -bottom-2 -right-8 w-16 rotate-12 object-contain drop-shadow-sm pointer-events-none"
                    />
                  )}
                </div>

                <p
                  style={{ fontFamily: bodyFont, color: "#4594c2" }}
                  className="mt-5 text-[23px] leading-relaxed whitespace-pre-line"
                >
                  {SCRAPBOOK_DATA.spread1.headingAndNote}
                </p>
              </div>

              {/* Mobile Page 2: Striped Scrap + Polaroid + Stickers + "I love you!" */}
              <div className="relative rounded-2xl bg-[#f7f4ec] px-6 py-9 shadow-xl border border-stone-200/90 flex flex-col items-center">
                <div className="relative w-[74%] max-w-[260px]">
                  {/* Yellow & White Vertical Striped Scrap */}
                  <div
                    aria-hidden="true"
                    style={{
                      backgroundImage:
                        "repeating-linear-gradient(90deg, #fae06b 0px, #fae06b 9px, #fffdf7 9px, #fffdf7 18px)",
                    }}
                    className="absolute -left-[11%] -top-[5%] bottom-[4%] w-[46%] shadow-xs opacity-95 pointer-events-none"
                  />

                  {/* Top-Left Yellow Flower */}
                  {SCRAPBOOK_DATA.spread1.stickers[1] && (
                    <img
                      src={assetUrl(SCRAPBOOK_DATA.spread1.stickers[1])}
                      alt=""
                      className="absolute -top-[7%] -left-[10%] w-[24%] z-20 object-contain drop-shadow-sm pointer-events-none"
                    />
                  )}

                  {/* Top-Right "Favorite person" */}
                  {SCRAPBOOK_DATA.spread1.stickers[2] && (
                    <img
                      src={assetUrl(SCRAPBOOK_DATA.spread1.stickers[2])}
                      alt=""
                      className="absolute -top-[10%] -right-[14%] w-[46%] rotate-3 z-20 object-contain drop-shadow-sm pointer-events-none"
                    />
                  )}

                  {/* Polaroid Photo */}
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxItem(SCRAPBOOK_DATA.spread1.featuredPolaroid)
                    }
                    style={{
                      transform: `rotate(${
                        SCRAPBOOK_DATA.spread1.featuredPolaroid.rotation || "-3deg"
                      })`,
                    }}
                    className="relative z-10 w-full bg-[#f5f4ef] p-3 pb-11 shadow-lg border border-stone-300/90 active:scale-[0.98] transition-transform cursor-pointer block"
                  >
                    <div className="overflow-hidden bg-stone-200 aspect-[4/4.3]">
                      <img
                        src={assetUrl(SCRAPBOOK_DATA.spread1.featuredPolaroid.src)}
                        alt={
                          SCRAPBOOK_DATA.spread1.featuredPolaroid.caption ||
                          "Featured Memory"
                        }
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </button>

                  {/* Bottom-Right Twin Stars */}
                  {SCRAPBOOK_DATA.spread1.stickers[3] && (
                    <img
                      src={assetUrl(SCRAPBOOK_DATA.spread1.stickers[3])}
                      alt=""
                      className="absolute -bottom-[6%] -right-[10%] w-[26%] z-20 object-contain drop-shadow-sm pointer-events-none"
                    />
                  )}
                </div>

                <p
                  style={{ fontFamily: bodyFont, color: "#4594c2" }}
                  className="mt-6 text-3xl text-center"
                >
                  {SCRAPBOOK_DATA.spread1.signOff}
                </p>
              </div>
            </section>

            {/* SPREAD 1B: TABLET & DESKTOP TWO-PAGE OPEN DIARY (>= 768px) */}
            <section className="hidden md:block relative max-w-4xl mx-auto">
              <div className="relative w-full aspect-[1.45/1] select-none">
                <img
                  src={assetUrl(SCRAPBOOK_DATA.assets.diaryBg)}
                  alt="Open Birthday Diary"
                  className="w-full h-full object-contain drop-shadow-[0_18px_32px_rgba(30,41,59,0.22)] pointer-events-none"
                />

                <div className="absolute inset-y-[5%] inset-x-[4.5%] grid grid-cols-2">
                  {/* Left Page */}
                  <div className="flex flex-col items-center justify-center px-[7%] text-center">
                    <div className="relative inline-flex items-center justify-center">
                      <span
                        style={{ fontFamily: "'Para', sans-serif" }}
                        className="text-[clamp(3.2rem,9.5vw,7.4rem)] font-bold leading-none text-[#f697cc] drop-shadow-xs"
                      >
                        {SCRAPBOOK_DATA.spread1.ageNumber}
                      </span>

                      {SCRAPBOOK_DATA.spread1.stickers[0] && (
                        <img
                          src={assetUrl(SCRAPBOOK_DATA.spread1.stickers[0])}
                          alt="Birthday cupcake"
                          className="absolute -bottom-[6%] -right-[26%] w-[60%] rotate-12 object-contain drop-shadow-sm pointer-events-none"
                        />
                      )}
                    </div>

                    <p
                      style={{ fontFamily: bodyFont, color: "#4594c2" }}
                      className="mt-[4%] text-[clamp(0.85rem,1.9vw,1.42rem)] leading-[1.35] whitespace-pre-line"
                    >
                      {SCRAPBOOK_DATA.spread1.headingAndNote}
                    </p>
                  </div>

                  {/* Right Page */}
                  <div className="flex flex-col items-center justify-center px-[7%]">
                    <div className="relative w-[62%] max-w-[265px]">
                      <div
                        aria-hidden="true"
                        style={{
                          backgroundImage:
                            "repeating-linear-gradient(90deg, #fae06b 0px, #fae06b 10px, #fffdf7 10px, #fffdf7 20px)",
                        }}
                        className="absolute -left-[12%] -top-[6%] bottom-[5%] w-[46%] shadow-xs opacity-95 pointer-events-none"
                      />

                      {SCRAPBOOK_DATA.spread1.stickers[1] && (
                        <img
                          src={assetUrl(SCRAPBOOK_DATA.spread1.stickers[1])}
                          alt=""
                          className="absolute -top-[7%] -left-[10%] w-[23%] z-20 object-contain drop-shadow-sm pointer-events-none"
                        />
                      )}

                      {SCRAPBOOK_DATA.spread1.stickers[2] && (
                        <img
                          src={assetUrl(SCRAPBOOK_DATA.spread1.stickers[2])}
                          alt=""
                          className="absolute -top-[11%] -right-[15%] w-[45%] rotate-3 z-20 object-contain drop-shadow-sm pointer-events-none"
                        />
                      )}

                      <button
                        type="button"
                        onClick={() =>
                          setLightboxItem(SCRAPBOOK_DATA.spread1.featuredPolaroid)
                        }
                        style={{
                          transform: `rotate(${
                            SCRAPBOOK_DATA.spread1.featuredPolaroid.rotation || "-3deg"
                          })`,
                        }}
                        className="relative z-10 w-full bg-[#f5f4ef] p-[5.5%] pb-[17%] shadow-lg border border-stone-300/90 transition-transform duration-300 hover:scale-105 cursor-pointer block"
                      >
                        <div className="overflow-hidden bg-stone-200 aspect-[4/4.3]">
                          <img
                            src={assetUrl(SCRAPBOOK_DATA.spread1.featuredPolaroid.src)}
                            alt={
                              SCRAPBOOK_DATA.spread1.featuredPolaroid.caption ||
                              "Featured Memory"
                            }
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </button>

                      {SCRAPBOOK_DATA.spread1.stickers[3] && (
                        <img
                          src={assetUrl(SCRAPBOOK_DATA.spread1.stickers[3])}
                          alt=""
                          className="absolute -bottom-[6%] -right-[10%] w-[25%] z-20 object-contain drop-shadow-sm pointer-events-none"
                        />
                      )}
                    </div>

                    <p
                      style={{ fontFamily: bodyFont, color: "#4594c2" }}
                      className="mt-[5%] text-[clamp(1.1rem,2.8vw,2.1rem)] text-center"
                    >
                      {SCRAPBOOK_DATA.spread1.signOff}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* SPREAD 2: MEMORIES, MOCKUPS & PHOTO FILMSTRIP */}
            <section className="relative rounded-2xl sm:rounded-3xl bg-white/85 backdrop-blur-sm p-4 sm:p-10 shadow-xl border border-white space-y-6 sm:space-y-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
                <div className="lg:col-span-8 space-y-6 sm:space-y-8">
                  <div className="rounded-2xl bg-[#fffdf9] p-5 sm:p-8 shadow-sm border border-stone-200/80">
                    <p
                      style={{ fontFamily: bodyFont, color: inkColor }}
                      className={`whitespace-pre-line ${spread2NoteSize}`}
                    >
                      {SCRAPBOOK_DATA.spread2.topNote}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 px-2 sm:px-0">
                    {SCRAPBOOK_DATA.spread2.framedMockups.map((item, idx) => (
                      <PolaroidCard
                        key={idx}
                        src={item.src}
                        caption={item.caption}
                        rotation={item.rotation}
                        onZoom={setLightboxItem}
                      />
                    ))}
                  </div>

                  <div className="rounded-2xl bg-[#fffdf9] p-5 sm:p-8 shadow-sm border border-stone-200/80">
                    <p
                      style={{ fontFamily: bodyFont, color: inkColor }}
                      className={`whitespace-pre-line ${spread2NoteSize}`}
                    >
                      {SCRAPBOOK_DATA.spread2.bottomNote}
                    </p>
                  </div>
                </div>

                {/* Right Filmstrip */}
                <div className="lg:col-span-4 bg-stone-900 rounded-2xl p-3.5 sm:p-4 shadow-2xl border-4 border-stone-800">
                  <div className="flex items-center justify-between text-[10px] font-mono tracking-widest text-amber-400/80 uppercase px-1 pb-2.5 sm:pb-3">
                    <span>KODAK PORTRA 400</span>
                    <span>5 EXP • TAP TO ZOOM</span>
                  </div>
                  <div className="space-y-3">
                    {SCRAPBOOK_DATA.spread2.filmstripPhotos.map((frame, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setLightboxItem(frame)}
                        className="block w-full overflow-hidden rounded-md border-2 border-stone-700 hover:border-pink-400 active:scale-[0.99] transition group cursor-pointer"
                      >
                        <img
                          src={assetUrl(frame.src)}
                          alt={frame.caption}
                          className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* SPREAD 3: CHAPTER CLOSING LETTER & INTERACTIVE SONG CARD */}
            <section className="relative rounded-2xl sm:rounded-3xl bg-white/85 backdrop-blur-sm p-5 sm:p-10 shadow-xl border border-white">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
                <div className="md:col-span-5 flex flex-col items-center space-y-2 sm:space-y-3">
                  <PolaroidCard
                    src={SCRAPBOOK_DATA.spread3.polaroid.src}
                    caption={SCRAPBOOK_DATA.spread3.polaroid.caption}
                    rotation={SCRAPBOOK_DATA.spread3.polaroid.rotation}
                    onZoom={setLightboxItem}
                    className="w-56 sm:w-64"
                  />

                  <div className="relative w-full max-w-xs flex flex-col items-center">
                    <button
                      type="button"
                      onClick={() => setShowSongPlayer((prev) => !prev)}
                      className="relative w-full group cursor-pointer transition-transform hover:scale-105 active:scale-95"
                    >
                      <img
                        src={assetUrl(SCRAPBOOK_DATA.spread3.songCard.stickerSrc)}
                        alt={SCRAPBOOK_DATA.spread3.songCard.songLabel || "Radio"}
                        className={`w-full rounded-xl shadow-md transition-transform duration-500 ${
                          showSongPlayer ? "scale-[1.03]" : ""
                        }`}
                      />

                      {/* Floating musical notes beside the cassette while playing */}
                      {showSongPlayer && (
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute -right-2 -top-3 flex gap-1.5 text-xl font-bold text-rose-500 animate-bounce"
                        >
                          <span>♪</span>
                          <span className="mt-2 text-amber-500">♫</span>
                        </div>
                      )}

                      {/* Positioned on the bottom black section of the cassette */}
                      <span
                        style={{ fontFamily: bodyFont }}
                        className="absolute inset-x-0 bottom-[14.5%] flex items-center justify-center text-lg sm:text-2xl leading-none text-[#faf4e9] tracking-wide drop-shadow-[0_1px_3px_rgba(0,0,0,0.95)]"
                      >
                        {showSongPlayer
                          ? "❚❚ Playing... (Tap to stop)"
                          : `▶ ${SCRAPBOOK_DATA.spread3.songCard.ctaText}`}
                      </span>
                    </button>

                    {/* Hidden 1x1 YouTube Audio Player beside the cassette */}
                    {showSongPlayer && ytVideoId && (
                      <iframe
                        className="w-px h-px opacity-0 pointer-events-none absolute bottom-0 right-0"
                        src={`https://www.youtube-nocookie.com/embed/${ytVideoId}?autoplay=1&playsinline=1&loop=1&playlist=${ytVideoId}`}
                        title={SCRAPBOOK_DATA.spread3.songCard.songLabel}
                        allow="autoplay; encrypted-media"
                      />
                    )}
                  </div>
                </div>

                <div className="md:col-span-7">
                  <div className="rounded-2xl bg-[#fff8f6] p-5 sm:p-10 shadow-inner border border-rose-200/70 relative">
                    <img
                      src={assetUrl(SCRAPBOOK_DATA.assets.heartBadgeIcon)}
                      alt=""
                      className="w-9 h-9 sm:w-10 sm:h-10 mx-auto mb-3 sm:mb-4"
                    />
                    <p
                      style={{ fontFamily: bodyFont, color: "#7e2929" }}
                      className="text-[22px] sm:text-3xl leading-relaxed text-center whitespace-pre-line"
                    >
                      {SCRAPBOOK_DATA.spread3.closingLetter}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* EXTENSIBLE SECTION: ADD-ON "OPEN WHEN..." / EXTRA MEMORIES */}
            {SCRAPBOOK_DATA.extraMemories.length > 0 && (
              <section className="rounded-2xl sm:rounded-3xl bg-white/85 backdrop-blur-sm p-5 sm:p-10 shadow-xl border border-white space-y-5 sm:space-y-6">
                <h2
                  style={{ fontFamily: titleFont }}
                  className="text-2xl sm:text-3xl text-center text-sky-900"
                >
                  Little Notes For You
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                  {SCRAPBOOK_DATA.extraMemories.map((note, idx) => {
                    const isOpen = openExtraIndex === idx;
                    return (
                      <div
                        key={idx}
                        onClick={() => setOpenExtraIndex(isOpen ? null : idx)}
                        className="cursor-pointer rounded-2xl bg-[#faf7f2] p-5 sm:p-6 shadow-md border border-amber-200/80 hover:shadow-lg active:scale-[0.99] transition"
                      >
                        <p
                          style={{ fontFamily: bodyFont }}
                          className="text-2xl font-semibold text-sky-900"
                        >
                          {note.title}
                        </p>
                        {isOpen ? (
                          <div className="mt-4 space-y-3">
                            {note.photo && (
                              <img
                                src={assetUrl(note.photo)}
                                alt=""
                                className="w-full h-40 object-cover rounded-lg"
                              />
                            )}
                            <p
                              style={{ fontFamily: bodyFont, color: inkColor }}
                              className="text-xl leading-relaxed"
                            >
                              {note.message}
                            </p>
                          </div>
                        ) : (
                          <p className="mt-2 text-xs uppercase tracking-wider text-stone-400">
                            Tap to open envelope
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            )}
          </main>
        )}
      </div>

      {/* PHOTO LIGHTBOX MODAL */}
      {lightboxItem && (
        <div
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-xl w-full max-h-[90dvh] flex flex-col bg-[#f2f1eb] p-3.5 sm:p-4 pb-4 sm:pb-5 rounded-2xl shadow-2xl"
          >
            <img
              src={assetUrl(lightboxItem.src)}
              alt={lightboxItem.caption || "Zoomed memory"}
              className="w-full max-h-[68dvh] object-contain rounded-lg bg-stone-900"
            />
            <div className="mt-3 sm:mt-4 flex items-center justify-between gap-3 px-1 sm:px-2 shrink-0">
              <p
                style={{ fontFamily: bodyFont }}
                className="text-xl sm:text-2xl text-stone-800 leading-tight"
              >
                {lightboxItem.caption}
              </p>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                className="rounded-full bg-stone-800 text-white px-4 py-1.5 text-sm hover:bg-stone-700 active:scale-95 cursor-pointer shrink-0"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}