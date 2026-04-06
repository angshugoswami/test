"use client";

import { useEffect, useState } from "react";

/**
 * Client page so we can show a simple “hydrated” check for local testing.
 */
export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1.5rem",
      }}
    >
      <div
        style={{
          maxWidth: "28rem",
          width: "100%",
          padding: "2rem",
          borderRadius: "1rem",
          background: "rgba(15, 23, 42, 0.75)",
          border: "1px solid rgba(148, 163, 184, 0.2)",
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.45)",
        }}
      >
        <span
          style={{
            display: "inline-block",
            padding: "0.25rem 0.6rem",
            borderRadius: "9999px",
            fontSize: "0.75rem",
            fontWeight: 600,
            background: "rgba(34, 197, 94, 0.2)",
            color: "#4ade80",
            marginBottom: "1rem",
          }}
        >
          Next.js in Docker
        </span>
        <h1 style={{ margin: "0 0 0.5rem", fontSize: "1.5rem", fontWeight: 600 }}>
          eg_dep test site
        </h1>
        <p style={{ margin: "0 0 1rem", lineHeight: 1.6, color: "#94a3b8" }}>
          Dummy <strong>Next.js App Router</strong> project for{" "}
          <strong>mini-railway</strong>. If this page loads, clone → build → port map
          worked.
        </p>
        <p style={{ fontSize: "0.9rem", color: "#94a3b8" }}>
          Client hydration:{" "}
          <code
            style={{
              fontFamily: "ui-monospace, monospace",
              fontSize: "0.75rem",
              background: "rgba(0,0,0,0.35)",
              padding: "0.2rem 0.45rem",
              borderRadius: "0.35rem",
            }}
          >
            {mounted ? "yes" : "…"}
          </code>
        </p>
        <footer style={{ marginTop: "1.25rem", fontSize: "0.8rem", color: "#64748b" }}>
          Next.js · port 3000 inside container
        </footer>
      </div>
    </main>
  );
}
