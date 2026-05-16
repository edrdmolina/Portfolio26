import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default async function Icon() {
  const playfair = await readFile(
    join(process.cwd(), "assets/PlayfairDisplay.ttf")
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#0d0d0d",
          color: "#FFF0EB",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "Playfair",
          fontSize: 38,
          letterSpacing: -1,
          fontWeight: 600,
          borderRadius: 40,
        }}
      >
        CE
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Playfair",
          data: playfair,
          style: "normal",
          weight: 600,
        },
      ],
    }
  );
}
