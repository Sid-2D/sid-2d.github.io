import React from "react";
import { BriefcaseIcon } from "@heroicons/react/solid";
import { experiences } from "../data";

export default function Experience() {
  return (
    <section id="experience" className="border-b border-gray-800">
      <div className="container px-6 py-16 mx-auto">
        <div className="text-center mb-14">
          <BriefcaseIcon className="w-10 inline-block mb-4 text-green-400" />
          <h2 className="sm:text-4xl text-3xl font-semibold title-font text-white mb-3">
            Experience
          </h2>
          <p className="lg:w-2/3 mx-auto leading-relaxed text-base text-gray-400">
            7+ years building high-scale enterprise cloud platforms, conversational AI, and event-driven agent systems.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {experiences.map((exp) => (
            <div
              key={exp.company}
              className="bg-gray-800/50 border border-gray-800 rounded-xl p-6 md:p-8"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 mb-6 border-b border-gray-700/70">
                <h3 className="text-2xl font-semibold text-white">
                  {exp.company}
                </h3>
                <span className="text-sm text-green-400 font-medium">
                  {exp.totalDuration}
                </span>
              </div>

              <div className="space-y-6">
                {exp.roles.map((role) => (
                  <div
                    key={`${exp.company}-${role.title}-${role.period}`}
                    className="relative pl-5 border-l-2 border-gray-700"
                  >
                    <span className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-green-400" />
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                      <h4 className="text-lg font-medium text-white">
                        {role.title}
                      </h4>
                      <span className="text-xs sm:text-sm text-gray-400">
                        {role.period} · {role.location}
                      </span>
                    </div>
                    <ul className="space-y-1.5 text-sm md:text-base text-gray-300 list-disc list-inside">
                      {role.highlights.map((item, idx) => (
                        <li key={idx} className="leading-relaxed">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
