"use client";
import React from "react";

if (process.env.NODE_ENV === "development") {
  const warn = console.warn;
  console.warn = (...args) => {
    if (
      args[0]?.includes("validateDOMNesting") ||
      args[0]?.includes("stroke-width")
    ) {
      return;
    }
    warn(...args);
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
