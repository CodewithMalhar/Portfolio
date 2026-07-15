import Image from "next/image";
import Link from "next/link";
import { FaLocationArrow } from "react-icons/fa6";

import { Spotlight } from "@/components/ui/spotlight";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { MagicButton } from "@/components/ui/magic-button";
import { links } from "@/config";

export const Hero = () => {
  return (
    <div className="pb-20 pt-36">
      <div>
        <Spotlight
          className="-left-10 -top-40 h-screen md:-left-32 md:-top-20"
          fill="white"
        />
        <Spotlight
          className="left-full top-10 h-[80vh] w-[50vw]"
          fill="purple"
        />
        <Spotlight className="left-80 top-28 h-[80vh] w-[50vw]" fill="blue" />
      </div>

      <div className="absolute left-0 top-0 flex h-screen w-full items-center justify-center bg-white bg-grid-black/[0.2] dark:bg-black-100 dark:bg-grid-white/[0.03]">
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] dark:bg-black-100" />
      </div>

      <div className="relative z-10 my-20 flex justify-center">
        <div className="flex max-w-[89vw] flex-col items-center justify-center md:max-w-2xl lg:max-w-[60vw]">
          <h2 className="max-w-80 text-center text-xs uppercase tracking-widest text-blue-100">
            {links.ownerRole} | Spring Boot | SQL | REST APIs
          </h2>

          <TextGenerateEffect
            className="text-center text-[40px] md:text-5xl lg:text-6xl"
            words="Building Scalable Java Applications with Clean Architecture & Modern Technologies"
          />

          <p className="mb-4 text-center text-sm md:text-lg md:tracking-wider lg:text-2xl">
            Konnichiwa <span className="inline-block animate-wave origin-bottom-right">👋</span>, I&apos;m {links.ownerName} — a 22 y/o Java Developer turning ideas into products, one commit at a time.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row md:mt-10">
            <Link href="#about">
              <MagicButton
                title="Show my work"
                icon={<FaLocationArrow />}
                position="right"
                asChild
              />
            </Link>

            <a
              href="/Malhar_Kulkarni_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download="Malhar_Kulkarni_Resume.pdf"
            >
              <MagicButton
                title="Resume"
                icon={
                  <Image
                    src="/resume-icon.png"
                    alt="Resume Icon"
                    width={20}
                    height={20}
                    className="invert"
                  />
                }
                position="left"
                asChild
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
