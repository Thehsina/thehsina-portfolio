import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const size = {
  width: 64,
  height: 64,
};

export const contentType = "image/png";

export default async function Icon() {
  let photoSrc: string | null = null;

  try {
    const buffer = await readFile(
      path.join(process.cwd(), "public", "thehsina-portrait.jpg"),
    );
    photoSrc = `data:image/jpeg;base64,${buffer.toString("base64")}`;
  } catch {
    photoSrc = null;
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 9999,
          overflow: "hidden",
          background: "#18181b",
          border: "2px solid #ea580c",
        }}
      >
        {photoSrc ? (
          <img
            src={photoSrc}
            alt="Thehsina Ibrahim"
            width={64}
            height={64}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "top center",
            }}
          />
        ) : (
          <span
            style={{
              color: "#ffffff",
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: "-0.04em",
            }}
          >
            TI
          </span>
        )}
      </div>
    ),
    {
      ...size,
    },
  );
}
