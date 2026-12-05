import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: 32, height: 32, background: "#fff4e0", display: "flex", flexDirection: "column" }}>
        <div style={{ height: 20, width: 32, background: "#fff4e0" }} />
        <div style={{ height: 12, width: 32, background: "#10233f" }} />
      </div>
    ),
    { ...size },
  );
}
