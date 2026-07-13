import { ImageResponse } from "next/og";

// Image metadata
export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

// Image generation
export default function Icon() {
  return new ImageResponse(
    (
      // ImageResponse JSX element
      <div
        style={{
          fontSize: 20,
          background: "black",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#10b981", // Emerald green
          fontWeight: "900",
          fontFamily: "serif",
          borderRadius: "8px",
          border: "2px solid #10b981",
        }}
      >
        W
      </div>
    ),
    // ImageResponse options
    {
      ...size,
    }
  );
}
