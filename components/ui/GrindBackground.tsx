"use client";

export default function GridBackground() {
  return (
    <div className="absolute inset-0 -z-20 overflow-hidden">

      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
          linear-gradient(rgba(255,255,255,.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,.04) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent,rgba(3,7,18,.95))]" />

    </div>
  );
}