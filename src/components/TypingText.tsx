"use client";

import { useEffect, useState } from "react";

type TypingTextProps = {
  text: string;
  speed?: number;
  pause?: number;
  className?: string;
};

export default function TypingText({
  text,
  speed = 120,
  pause = 3000,
  className = "",
}: TypingTextProps) {
  const [display, setDisplay] = useState("");
  const [index, setIndex] = useState(0);
  const [cursor, setCursor] = useState(true);

  useEffect(() => {
    let timer: NodeJS.Timeout;

    if (index < text.length) {
      timer = setTimeout(() => {
        setDisplay((prev) => prev + text[index]);
        setIndex((i) => i + 1);
      }, speed);
    } else {
      timer = setTimeout(() => {
        setDisplay("");
        setIndex(0);
      }, pause);
    }

    return () => clearTimeout(timer);
  }, [index, text, speed, pause]);

  useEffect(() => {
    const blink = setInterval(() => {
      setCursor((c) => !c);
    }, 500);

    return () => clearInterval(blink);
  }, []);

  return (
    <span
      className={`inline-flex items-center ${className}`}
      style={{
        fontFamily: "VT323, monospace",
        letterSpacing: "1px",
      }}
    >
      {display}
      <span
        className="ml-1"
        style={{
          width: "10px",
          height: "18px",
          backgroundColor: cursor ? "#000" : "transparent",
          display: "inline-block",
        }}
      />
    </span>
  );
}