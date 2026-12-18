"use client";

import { Fragment } from "react";
import { motion } from "framer-motion";
import { EASE } from "@/lib/motion";

/**
 * Hero headline: each word rises out of its own mask on first load (no flipping, no bounce).
 * The space between words sits outside the masks: trailing spaces inside an inline-block collapse.
 */
export default function HeroHeadline({ text, className = "" }: { text: string; className?: string }) {
  const words = text.split(" ");
  return (
    <h1 className={className} aria-label={text}>
      <span className="block" aria-hidden>
        {words.map((w, i) => (
          <Fragment key={i}>
            <span className="inline-block overflow-hidden align-bottom pb-[0.14em] -mb-[0.14em]">
              <motion.span
                className="inline-block will-change-transform"
                initial={{ y: "115%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.7, ease: EASE, delay: 0.08 + i * 0.08 }}
              >
                {w}
              </motion.span>
            </span>
            {i < words.length - 1 ? " " : null}
          </Fragment>
        ))}
      </span>
    </h1>
  );
}
