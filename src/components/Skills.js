import { BadgeCheckIcon, ChipIcon } from "@heroicons/react/solid";
import React from "react";
import { skills } from "../data";

export default function Skills() {
  return (
    <section id="skills" className="border-b border-gray-800">
      <div className="container px-6 py-16 mx-auto">
        <div className="text-center mb-14">
          <ChipIcon className="w-10 inline-block mb-4 text-green-400" />
          <h2 className="sm:text-4xl text-3xl font-semibold title-font text-white mb-3">
            Skills &amp; Technologies
          </h2>
          <p className="text-base leading-relaxed xl:w-2/4 lg:w-3/4 mx-auto text-gray-400">
            Full-stack engineering across AI/LLM systems, event-driven backends, rich-text frontends, databases, and cloud infrastructure.
          </p>
        </div>
        <div className="flex flex-wrap lg:w-4/5 sm:mx-auto -mx-2">
          {skills.map((skill) => (
            <div key={skill} className="p-2 sm:w-1/2 w-full">
              <div className="bg-gray-800/70 border border-gray-800 rounded-lg flex p-4 h-full items-center">
                <BadgeCheckIcon className="text-green-400 w-6 h-6 flex-shrink-0 mr-4" />
                <span className="title-font font-medium text-white">
                  {skill}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
