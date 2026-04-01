"use client";

import type { CSSProperties } from "react";
import { motion } from "framer-motion";
import { contactContent } from "@/lib/content";

const contactTornStyle: CSSProperties = {
  clipPath:
    "polygon(0 8%, 5% 0%, 10% 6%, 15% 1%, 20% 7%, 25% 2%, 30% 8%, 35% 0%, 40% 5%, 45% 1%, 50% 7%, 55% 2%, 60% 8%, 65% 0%, 70% 6%, 75% 2%, 80% 7%, 85% 1%, 90% 5%, 95% 0%, 100% 6%, 100% 100%, 0% 100%)",
  background: "#fbf9f2",
  paddingTop: 120,
  paddingBottom: 30,
};


function IconDiscord(props: React.SVGProps<SVGSVGElement>) { 
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M18.942 5.556a16.299 16.299 0 0 0-4.126-1.297c-.178.321-.385.754-.529 1.097a15.175 15.175 0 0 0-4.573 0 11.583 11.583 0 0 0-.535-1.097 16.274 16.274 0 0 0-4.129 1.3c-2.611 3.946-3.319 7.794-2.965 11.587a16.494 16.494 0 0 0 5.061 2.593 12.65 12.65 0 0 0 1.084-1.785 10.689 10.689 0 0 1-1.707-.831c.143-.106.283-.217.418-.331 3.291 1.539 6.866 1.539 10.118 0 .137.114.277.225.418.331-.541.326-1.114.606-1.71.832a12.52 12.52 0 0 0 1.084 1.785 16.46 16.46 0 0 0 5.064-2.595c.415-4.396-.709-8.209-2.973-11.589zM8.678 14.813c-.988 0-1.798-.922-1.798-2.045s.793-2.047 1.798-2.047 1.815.922 1.798 2.047c.001 1.123-.793 2.045-1.798 2.045zm6.644 0c-.988 0-1.798-.922-1.798-2.045s.793-2.047 1.798-2.047 1.815.922 1.798 2.047c0 1.123-.793 2.045-1.798 2.045z"/>
    </svg>
  );
}

function IconTelegram(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="m20.665 3.717-17.73 6.837c-1.21.486-1.203 1.161-.222 1.462l4.552 1.42 10.532-6.645c.498-.303.953-.14.579.192l-8.533 7.701h-.002l.002.001-.314 4.692c.46 0 .663-.211.921-.46l2.211-2.15 4.599 3.397c.848.467 1.457.227 1.668-.785l3.019-14.228c.309-1.239-.473-1.8-1.282-1.434z"/>
      </svg>
  );
}

function IconGitHub(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path fillRule="evenodd" clipRule="evenodd" 
      d="M12.026 2c-5.509 0-9.974 4.465-9.974 9.974 0 4.406 2.857 8.145 6.821 
      9.465.499.09.679-.217.679-.481 0-.237-.008-.865-.011-1.696-2.775.602-3.361-1.338-3.361-1.338-.452-1.152-1.107-1.459-1.107-1.459-.905-.619.069-.605.069-.605 1.002.07 1.527 1.028 1.527 1.028.89 1.524 2.336 1.084 2.902.829.091-.645.351-1.085.635-1.334-2.214-.251-4.542-1.107-4.542-4.93 0-1.087.389-1.979 
      1.024-2.675-.101-.253-.446-1.268.099-2.64 0 0 .837-.269 2.742 1.021a9.582 
      9.582 0 0 1 2.496-.336 9.554 9.554 0 0 1 2.496.336c1.906-1.291 2.742-1.021 
      2.742-1.021.545 1.372.203 2.387.099 2.64.64.696 1.024 1.587 1.024 2.675 0 3.833-2.33 
      4.675-4.552 4.922.355.308.675.916.675 1.846 0 1.334-.012 2.41-.012 2.737 0 .267.178.577.687.479C19.146 20.115 22 16.379 22 11.974 22 6.465 17.535 2 12.026 2z"/>
      </svg>
  );
}

function IconLinkedIn(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <circle cx="4.983" cy="5.009" r="2.188"/>
      <path d="M9.237 8.855v12.139h3.769v-6.003c0-1.584.298-3.118 2.262-3.118 1.937 0 1.961 1.811 1.961 3.218v5.904H21v-6.657c0-3.27-.704-5.783-4.526-5.783-1.835 0-3.065 1.007-3.568 1.96h-.051v-1.66H9.237zm-6.142 0H6.87v12.139H3.095z"/>
      </svg>
  );
}

function IconBehance(props: React.SVGProps<SVGSVGElement>) {  
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M7.803 5.731c.589 0 1.119.051 1.605.155.483.103.895.273 1.243.508.343.235.611.547.804.939.187.387.28.871.28 1.443 0 .62-.14 1.138-.421 1.551-.283.414-.7.753-1.256 1.015.757.219 1.318.602 1.69 1.146.374.549.557 1.206.557 1.976 0 .625-.119 1.162-.358 1.613a3.11 3.11 0 0 1-.974 1.114 4.315 4.315 0 0 1-1.399.64 6.287 6.287 0 0 1-1.609.206H2V5.731h5.803zm-.351 4.972c.48 0 .878-.114 1.192-.345.312-.228.463-.604.463-1.119 0-.286-.051-.522-.151-.707a1.114 1.114 0 0 0-.417-.428 1.683 1.683 0 0 0-.597-.215 3.609 3.609 0 0 0-.697-.061H4.71v2.875h2.742zm.151 5.239c.267 0 .521-.023.76-.077.241-.052.455-.136.637-.261.182-.12.332-.283.44-.491.109-.206.162-.475.162-.798 0-.634-.179-1.085-.533-1.358-.355-.27-.831-.404-1.414-.404H4.71v3.39h2.893zm8.565-.041c.367.358.896.538 1.584.538.493 0 .919-.125 1.278-.373.354-.249.57-.515.653-.79h2.155c-.346 1.072-.871 1.838-1.589 2.299-.709.463-1.572.693-2.58.693-.702 0-1.334-.113-1.9-.337a4.033 4.033 0 0 1-1.439-.958 4.37 4.37 0 0 1-.905-1.485 5.433 5.433 0 0 1-.32-1.899c0-.666.111-1.289.329-1.864a4.376 4.376 0 0 1 .934-1.493c.405-.42.885-.751 1.444-.994a4.634 4.634 0 0 1 1.858-.362c.754 0 1.413.146 1.979.44a3.967 3.967 0 0 1 1.39 1.182c.363.493.622 1.058.783 1.691.161.632.217 1.292.171 1.983h-6.431c.001.704.238 1.371.606 1.729zm2.812-4.681c-.291-.322-.783-.496-1.385-.496-.391 0-.714.065-.974.199a1.97 1.97 0 0 0-.62.491 1.772 1.772 0 0 0-.328.628 2.82 2.82 0 0 0-.111.587h3.982c-.058-.624-.272-1.085-.564-1.409zm-3.918-4.663h4.989v1.215h-4.989z"/>
    </svg>
  );
}

const springIcon = { type: "spring" as const, stiffness: 400 };

export function CollageContact() {
  return (
    <section
      id="contact"
      className="scroll-mt-14 bg-paper pt-20"
    >
      <div className="w-full text-center" style={contactTornStyle}>
        <div className="mx-auto max-w-3xl px-4 sm:px-6 md:px-10 lg:px-16">
        <div className="relative px-2">
          <motion.span
            className="pointer-events-none absolute -right-1 top-3 text-lg text-accent-red sm:right-4 sm:top-2 md:right-8 md:text-xl"
            aria-hidden
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            ●
          </motion.span>
          <h2
            className="font-hand font-normal leading-tight text-[#6B1F3A]"
            style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}
          >
            {contactContent.heading}
          </h2>
        </div>
        <p className="mt-4 font-body text-lg text-ink/80">
          {contactContent.subtext}
        </p>

        <div className="relative mx-auto mt-10 inline-block">
          <motion.a
            href={contactContent.telegramHref}
            className="font-mono-ui inline-flex items-center gap-3 rounded-full bg-dark-purple px-10 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-paper shadow-[4px_6px_0_rgba(26,26,26,0.18)]"
            data-cursor="code"
            whileHover={{ scale: 1.05, rotate: -1, backgroundColor: "var(--color-ink)" }}
            whileTap={{ scale: 0.98 }}
          >
            <IconTelegram className="h-5 w-5" />
            {contactContent.ctaLabel}
          </motion.a>
        </div>

        <ul className="mt-10 flex items-center justify-center gap-5 text-ink">
          <li>
            <motion.a
              href={contactContent.discordHref}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-ink/15 bg-accent-red/50 text-ink hover:border-burgundy/40"
              aria-label="Telegram"
              data-cursor="code"
              whileHover={{ y: -4, scale: 1.1, backgroundColor: "#e33273" }}
              transition={springIcon}
            >
              <IconDiscord className="h-6 w-6" style={{ color: "#fbf9f2" }} />
            </motion.a>
          </li>
          <li>
            <motion.a
              href={contactContent.githubHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-ink/15 bg-accent-red/50 text-ink hover:border-burgundy/40"
              aria-label="GitHub"
              data-cursor="code"
              whileHover={{ y: -4, scale: 1.1, backgroundColor: "#e33273" }}
              transition={springIcon}
            >
              <IconGitHub className="h-6 w-6" style={{ color: "#fbf9f2" }} />
            </motion.a>
          </li>
          <li>
            <motion.a
              href={contactContent.linkedinHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-ink/15 bg-accent-red/50 text-ink hover:border-burgundy/40"
              aria-label="LinkedIn"
              data-cursor="code"
              whileHover={{ y: -4, scale: 1.1, backgroundColor: "#e33273" }}
              transition={springIcon}
            >
              <IconLinkedIn className="h-6 w-6" style={{ color: "#fbf9f2" }} />
            </motion.a>
          </li>
          <li>
            <motion.a
              href={contactContent.behanceHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-ink/15 bg-accent-red/50 text-ink hover:border-burgundy/40"
              aria-label="Behance"
              data-cursor="code"
              whileHover={{ y: -4, scale: 1.1, backgroundColor: "#e33273" }}
              transition={springIcon}
            >
              <IconBehance className="h-6 w-6" style={{ color: "#fbf9f2" }} />
            </motion.a>
          </li>
        </ul>

        <p className="mx-auto mt-16 max-w-lg px-2 pb-10 text-center font-hand text-[1.2rem] italic leading-relaxed text-[#9B7E6E]">
          &ldquo;{contactContent.quote}&rdquo; — {contactContent.quoteAuthor}
        </p>
        </div>
      </div>
    </section>
  );
}
