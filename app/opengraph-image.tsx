import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";
import { crabSvg } from "@/lib/crabSvg";

export const alt = "Anurag Singh: apps for every screen, teams that ship them";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const fontDir = join(process.cwd(), "node_modules/@fontsource");
const outfit = await readFile(join(fontDir, "outfit/files/outfit-latin-600-normal.woff"));
const figtree = await readFile(join(fontDir, "figtree/files/figtree-latin-600-normal.woff"));
const crab = `data:image/svg+xml;base64,${Buffer.from(crabSvg({ phone: true, dash: true })).toString("base64")}`;

/** The link preview card, generated at build time from the same content as the page. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "70px 72px",
          background: "radial-gradient(circle at 80% 55%, rgba(255,106,77,0.38), rgba(15,16,20,1) 55%)",
          color: "#F4EFE6",
          fontFamily: "Outfit",
        }}
      >
        <div style={{ display: "flex", fontSize: 40, letterSpacing: -1 }}>
          {profile.name}
          <span style={{ color: "#FF6A4D" }}>.</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 74, lineHeight: 1.02, letterSpacing: -3 }}>
            <span>Apps for</span>
            <span>every screen.</span>
            <span style={{ color: "#FF6A4D" }}>Teams that ship them.</span>
          </div>
          <img src={crab} width={340} height={244} alt="" />
        </div>
        <div style={{ display: "flex", fontFamily: "Figtree", fontSize: 24, color: "#A9A59D" }}>{profile.role}, Mumbai</div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Outfit", data: outfit, style: "normal", weight: 600 },
        { name: "Figtree", data: figtree, style: "normal", weight: 600 },
      ],
    },
  );
}
