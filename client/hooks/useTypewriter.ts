import { useEffect, useState } from "react";

type Options = {
  typeMs?: number;
  eraseMs?: number;
  holdMs?: number;
  /** When false, the first word is shown statically (e.g. reduced motion). */
  enabled?: boolean;
};

export function useTypewriter(
  words: string[],
  { typeMs = 80, eraseMs = 40, holdMs = 2000, enabled = true }: Options = {},
): string {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!words.length) return;

    if (!enabled) {
      setText(words[0]);
      return;
    }

    const current = words[index % words.length];
    let chars = 0;
    let timeout: ReturnType<typeof setTimeout>;

    const erase = () => {
      if (chars > 0) {
        chars -= 1;
        setText(current.slice(0, chars));
        timeout = setTimeout(erase, eraseMs);
      } else {
        setIndex((i) => (i + 1) % words.length);
      }
    };

    const type = () => {
      if (chars <= current.length) {
        setText(current.slice(0, chars));
        chars += 1;
        timeout = setTimeout(type, typeMs);
      } else {
        chars = current.length;
        timeout = setTimeout(erase, holdMs);
      }
    };

    type();
    return () => clearTimeout(timeout);
  }, [words, index, enabled, typeMs, eraseMs, holdMs]);

  return text;
}
