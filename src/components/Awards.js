import React from "react";
import { AcademicCapIcon, TerminalIcon } from "@heroicons/react/solid";
import { awards, education } from "../data";

export default function Awards() {
  return (
    <section id="awards" className="border-b border-gray-800">
      <div className="container px-6 py-16 mx-auto">
        <div className="text-center mb-14">
          <AcademicCapIcon className="w-10 inline-block mb-4 text-green-400" />
          <h2 className="sm:text-4xl text-3xl font-semibold title-font text-white mb-3">
            Awards &amp; Education
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {awards.map((award) => (
            <div
              key={award.name}
              className="bg-gray-800/50 border border-gray-800 rounded-xl p-6 flex flex-col items-center text-center"
            >
              <TerminalIcon className="w-7 text-green-400 mb-3" />
              <p className="leading-relaxed text-sm text-gray-300 mb-5">
                {award.quote}
              </p>
              <div className="h-16 flex items-center justify-center mb-4">
                <img
                  alt={award.name}
                  src={award.image}
                  className="max-h-14 w-auto object-contain rounded"
                />
              </div>
              <h3 className="title-font font-semibold text-white text-lg">
                {award.name}
              </h3>
              <p className="text-gray-400 text-sm mt-1">{award.description}</p>
            </div>
          ))}
        </div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {education.map((edu) => (
            <div
              key={edu.institution}
              className="bg-gray-800/40 border border-gray-800 rounded-xl p-6"
            >
              <span className="text-xs font-semibold uppercase tracking-wider text-green-400">
                {edu.period}
              </span>
              <h3 className="text-lg font-semibold text-white mt-1">
                {edu.institution}
              </h3>
              <p className="text-sm text-gray-300 mt-1">{edu.degree}</p>
              {edu.note && (
                <p className="text-xs text-gray-400 mt-2">{edu.note}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
