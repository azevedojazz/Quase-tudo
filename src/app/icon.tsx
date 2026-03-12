import { ImageResponse } from "next/og";

export const size = {
  width: 512,
  height: 512,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        height: "100%",
        width: "100%",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #ec5e2a, #f4a626)",
        color: "white",
        fontSize: 250,
        fontWeight: 800,
      }}
    >
      Q
    </div>,
    size,
  );
}
