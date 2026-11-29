import React from "react";
import { profile } from "../data";

export default function About() {
  return (
    <section id="about" className="border-b border-gray-800">
      <div className="container mx-auto flex px-6 py-20 md:flex-row flex-col items-center">
        <div className="lg:flex-grow md:w-1/2 lg:pr-16 md:pr-12 flex flex-col md:items-start md:text-left mb-14 md:mb-0 items-center text-center">
          <span className="inline-block py-1 px-3 rounded-full bg-green-500/10 border border-green-500/30 text-green-400 text-xs font-semibold tracking-wide uppercase mb-4">
            {profile.role} @ {profile.company}
          </span>
          <h1 className="title-font sm:text-5xl text-3xl mb-5 font-bold text-white leading-tight">
            Hi, I&apos;m {profile.shortName}.
            <br />
            <span className="text-green-400">{profile.headline}</span>
          </h1>
          <p className="mb-8 leading-relaxed text-gray-300 text-base md:text-lg max-w-2xl">
            {profile.summary}
          </p>
          <div className="flex flex-wrap justify-center md:justify-start gap-4">
            <a
              href={profile.linkedin}
              className="inline-flex items-center text-white bg-green-500 border-0 py-2.5 px-6 focus:outline-none hover:bg-green-600 rounded-lg text-base font-medium transition-colors"
              target="_blank"
              rel="noreferrer"
            >
              Connect on LinkedIn
            </a>
            <a
              href="#projects"
              className="inline-flex items-center text-gray-200 bg-gray-800 border border-gray-700 py-2.5 px-6 focus:outline-none hover:bg-gray-700 hover:text-white rounded-lg text-base font-medium transition-colors"
            >
              Explore Products &amp; Work
            </a>
          </div>
        </div>
        <div className="lg:max-w-lg lg:w-full md:w-1/2 w-5/6">
          <img
            className="object-cover object-center rounded"
            alt="Developer illustration"
            src="./coding.svg"
          />
        </div>
      </div>
    </section>
  );
}
