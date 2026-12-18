import Image from "next/image";
import { CAT } from "@/lib/catalog";
import { galleryCards, hdPhoto } from "@/lib/photos";
import { CatIcon } from "./Icons";
import { KitchenScene } from "./KitchenScene";
import { SCENES } from "./scenes";

/**
 * Apple-style scroll sequences, driven by native CSS scroll-driven animations
 * (see .zoom / .hgal / .words in globals.css). Without support, or with reduced
 * motion, everything renders as a normal static layout.
 */

const CAPTIONS = [
  { t: "12:40 PM.", s: "Lunch rush." },
  { t: "Two cooks", s: "called in sick." },
  { t: "Shift posted", s: "on Dash." },
  { t: "Filled in", s: "18 minutes.", hot: true },
];

export function ZoomStory() {
  // Full-screen needs a sharp image: use a dropped-in HD photo, else the vector scene.
  const p = hdPhoto("zoom");
  return (
    <section className="zoom" aria-label="A lunch rush, solved">
      <div className="zoom-sticky">
        <h2 className="display zoom-bg">
          Real work.
          <br />
          <span>Real people.</span>
        </h2>
        <div className="zoom-img">
          {p ? <Image src={p.src} alt={p.alt} fill sizes="100vw" /> : <KitchenScene />}
          <div className="zoom-shade" />
        </div>
        <ol className="zoom-caps">
          {CAPTIONS.map((c) => (
            <li key={c.t} className={`display ${c.hot ? "hot" : ""}`}>
              {c.t} <span>{c.s}</span>
            </li>
          ))}
        </ol>
        {p?.credit && <span className="credit pixel">Photo: {p.credit}</span>}
      </div>
    </section>
  );
}

export function SideGallery() {
  return (
    <section className="hgal" aria-label="Kinds of work on Dash">
      <div className="hgal-sticky">
        <div className="hgal-head">
          <div className="pixel kicker">Who&apos;s hiring</div>
          <h2 className="display">
            Shops. Salons. Homes. <em>Everywhere.</em>
          </h2>
        </div>
        <div className="hgal-track">
          {galleryCards().map((g, i) => {
            const photo = g.photo;
            return (
              <figure key={i} className="hcard" style={{ "--c": CAT[g.cat].color } as React.CSSProperties}>
                <div className="hcard-media">
                  {photo ? (
                    <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 700px) 80vw, 460px" />
                  ) : (
                    (() => {
                      const Scene = SCENES[g.scene];
                      return <Scene />;
                    })()
                  )}
                </div>
                <figcaption>
                  <span className="orb" style={{ background: CAT[g.cat].color, width: 44, height: 44 }}>
                    <CatIcon cat={g.cat} size={28} />
                  </span>
                  <div>
                    <b className="display">{g.title}</b>
                    <span>{g.line}</span>
                  </div>
                </figcaption>
                {photo?.credit &&
                  (photo.href ? (
                    <a className="credit pixel" href={photo.href} target="_blank" rel="noreferrer">{photo.credit}</a>
                  ) : (
                    <span className="credit pixel">{photo.credit}</span>
                  ))}
              </figure>
            );
          })}
        </div>
        <div className="hgal-bar" aria-hidden="true"><i /></div>
      </div>
    </section>
  );
}

const MANIFESTO =
  "Every shift here is a kitchen that needs a cook tonight, a salon short one stylist, a supermart that opens at nine, a home that needs help by Monday. Dash puts it on your phone the minute it's posted.";
const HOT = new Set(["cook", "stylist,", "nine,", "Monday.", "phone"]);

export function WordReveal() {
  return (
    <section className="words-wrap">
      <p className="words display">
        {MANIFESTO.split(" ").map((w, i) => (
          <span key={i} className={HOT.has(w) ? "hot" : undefined}>
            {w}{" "}
          </span>
        ))}
      </p>
    </section>
  );
}
