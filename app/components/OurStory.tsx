"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const intro =
  "Who would have thought that a simple church rehearsal would become the beginning of a beautiful love story? What started as an ordinary meeting between two people, one with a sarcastic sense of humour and the other who wasn't particularly impressed, slowly blossomed into friendship, affection and eventually love.";

// The first paragraph of each card is always shown; the rest appears after "Read our full story".
const chapters = [
  {
    label: "The Groom's Side",
    title: "His Story",
    paragraphs: [
      "I was simply there for a rehearsal. Nothing more, nothing less. I wasn't looking for love, and I certainly wasn't expecting to meet someone who would eventually become such an important part of my life.",
      "At the time, I was quite sarcastic, and I had a funny way of reacting whenever someone made a mistake or sang the wrong note. Apparently, my laughter wasn't winning me any fans, especially hers!",
      "But as time went on, we gradually became good friends. I began to notice something special about her. What started as casual friendship slowly became something deeper. I found myself seeing her differently, appreciating her personality and realising that she was someone I could genuinely imagine building a future with.",
      "Somewhere along the way, friendship turned into affection, and I knew I wanted more than just being friends.",
      "So, I took a chance, asked her out, and that marked the beginning of our beautiful journey together.",
    ],
  },
  {
    label: "The Bride's Side",
    title: "Her Story",
    paragraphs: [
      "Let me be honest… I wasn't exactly a fan of him at first! 😂",
      "There was this guy at church who seemed to find joy in laughing whenever someone made a mistake or sang the wrong note during rehearsals. And yes, he was quite sarcastic too! I honestly wondered what was so funny all the time.",
      "But life has a funny way of rewriting our first impressions.",
      "As time passed, we became good friends, and I started seeing a different side of him. I began to appreciate the little things he noticed about me. He would compliment my hair, notice my nails and pick up on details that I didn't always expect anyone to notice.",
      "Those little gestures meant more than he probably realised. Gradually, I started liking him, initially just as a friend, but somewhere along the way, my feelings began to grow.",
      "Before I knew it, the person I wasn't particularly fond of had become someone I genuinely enjoyed having around.",
      "And then came the moment he asked me out. What had started as friendship was becoming something much more beautiful.",
    ],
  },
  {
    label: "Together",
    title: "And Then, There Was Us ❤️",
    paragraphs: [
      "From church acquaintances to good friends, from good friends to inseparable companions, and from friendship to love, our story unfolded in its own beautiful way.",
      "We didn't know that one rehearsal would lead us here. We didn't plan it, predict it or see it coming. But through friendship, laughter, little gestures and growing affection, God was writing a story far more beautiful than we could have imagined.",
      "Today, we are grateful for every moment that brought us together.",
    ],
  },
];

export default function OurStory() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section
      id="our-story"
      className="relative overflow-hidden bg-[#FFFDF8] px-5 py-24"
    >
      {/* Decorative background, matching the Wedding Colors section */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-16 top-20 h-40 w-40 rounded-full border border-[#C9A227]/20" />
        <div className="absolute -right-16 bottom-20 h-40 w-40 rounded-full border border-[#064E3B]/10" />
        <span className="absolute left-[12%] top-[18%] text-[#C9A227]/40">✦</span>
        <span className="absolute right-[15%] bottom-[25%] text-[#064E3B]/30">✦</span>
      </div>

      <div className="relative mx-auto max-w-3xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-[9px] uppercase tracking-[0.45em] text-[#064E3B]"
        >
          Our Story
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15, duration: 0.6 }}
          className="mx-auto mt-4 max-w-2xl font-serif text-3xl leading-tight text-[#4B2E20] sm:text-5xl"
        >
          It Started With a Rehearsal… And a Little Bit of Sarcasm! ❤️
        </motion.h2>

        <div className="mx-auto my-7 h-px w-16 bg-[#C9A227]" />

        <p className="mx-auto max-w-2xl font-serif text-lg italic leading-8 text-[#4B2E20]/70">
          {intro}
        </p>

        <div
          id="our-story-chapters"
          className="mt-12 grid gap-6 text-left md:grid-cols-2"
        >
          {chapters.map((chapter, index) => {
            const visible = expanded
              ? chapter.paragraphs
              : chapter.paragraphs.slice(0, 1);
            return (
              <motion.article
                key={chapter.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.55 }}
                className={`story-swing story-swing-${index + 1} rounded-sm border border-[#C9A227]/25 bg-white p-6 shadow-[0_10px_30px_rgba(75,46,32,0.08)] sm:p-7 ${
                  index === 2 ? "md:col-span-2" : ""
                }`}
              >
                <p className="text-[9px] uppercase tracking-[0.35em] text-[#B77931]">
                  {chapter.label}
                </p>
                <h3 className="mt-2 font-serif text-2xl text-[#4B2E20]">
                  {chapter.title}
                </h3>
                <div className="mt-2 h-px w-10 bg-[#C9A227]" />

                <div className="mt-4 space-y-4 font-serif text-base leading-7 text-[#4B2E20]/80">
                  {visible.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {!expanded && <p aria-hidden="true" className="text-[#C9A227]">…</p>}
                </div>
              </motion.article>
            );
          })}
        </div>

        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto mt-10 max-w-2xl"
          >
            <p className="font-serif text-xl font-semibold leading-8 text-[#4B2E20]">
              Our story started with a rehearsal, grew through friendship and
              blossomed into a love we are excited to celebrate forever.
            </p>
            <p className="mt-4 font-serif text-lg italic text-[#4B2E20]/70">
              And this is only the beginning… ❤️
            </p>
          </motion.div>
        )}

        <button
          type="button"
          onClick={() => {
            // When collapsing, bring the reader back to the top of the story.
            if (expanded) {
              document
                .getElementById("our-story")
                ?.scrollIntoView({ behavior: "smooth", block: "start" });
            }
            setExpanded((value) => !value);
          }}
          aria-expanded={expanded}
          aria-controls="our-story-chapters"
          className="mt-10 inline-flex items-center justify-center rounded-sm border border-[#C9A227] bg-[#4B2E20] px-7 py-3.5 text-[10px] font-medium uppercase tracking-[0.25em] text-[#FFFDF8] shadow-lg transition-colors hover:bg-[#064E3B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A227]"
        >
          {expanded ? "Show less" : "Read our full story"}
        </button>
      </div>
    </section>
  );
}
