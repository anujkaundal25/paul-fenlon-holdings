"use client";

import Snowfall from "react-snowfall";

export default function SnowfallOverlay() {
  return (
    <Snowfall
      snowflakeCount={100}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
    />
  );
}
