import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        height: "100%",
        width: "100%",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 48,
        background: "linear-gradient(135deg, #ec5e2a, #f4a626)",
        color: "white",
        fontSize: 90,
        fontWeight: 800,
      }}
    >
      Q
    </div>,
    size,
  );
}
