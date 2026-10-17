import { useEffect, useRef, useState } from "react";
import "./Title.css";

export default function Title({ text, className = "" }) {
  const containerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        } else {
          setIsVisible(false);
        }
      },
      {
        threshold: 0.2,
        rootMargin: "0px 0px -50px 0px",
      },
    );

    const currentRef = containerRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, []);

  const words = text.split(" ");
  let globalCharIndex = 0;

  return (
    <span
      ref={containerRef}
      className={`animated-text-container ${isVisible ? "is-visible" : ""} ${className}`}
    >
      {words.map((word, wordIdx) => (
        <span key={wordIdx} className="word">
          {Array.from(word).map((char, charIdx) => {
            const index = globalCharIndex++;
            return (
              <span
                key={charIdx}
                className="char"
                style={{ "--char-index": index }}
              >
                {char}
              </span>
            );
          })}
          &nbsp;
        </span>
      ))}
    </span>
  );
}
