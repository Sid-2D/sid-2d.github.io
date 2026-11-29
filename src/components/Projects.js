import React from "react";
import { CodeIcon, ExternalLinkIcon } from "@heroicons/react/solid";
import { projects } from "../data";

export default function Projects() {
  return (
    <section id="projects" className="border-b border-gray-800">
      <div className="container px-6 py-16 mx-auto">
        <div className="text-center mb-14">
          <CodeIcon className="w-10 inline-block mb-4 text-green-400" />
          <h2 className="sm:text-4xl text-3xl font-semibold title-font text-white mb-3">
            Products &amp; Key Work
          </h2>
          <p className="lg:w-2/3 mx-auto leading-relaxed text-base text-gray-400">
            From AI agents in Jira Service Management and rich-text editing in Confluence to SAP&apos;s enterprise cloud and chatbot platforms.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <a
              key={project.name}
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col justify-between bg-gray-800/50 border border-gray-800 hover:border-green-500/50 hover:bg-gray-800 rounded-xl p-6 transition-all"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-green-400 bg-green-500/10 px-2.5 py-1 rounded-full">
                    {project.tag}
                  </span>
                  <ExternalLinkIcon className="w-4 h-4 text-gray-500 group-hover:text-green-400 transition-colors flex-shrink-0" />
                </div>
                <h3 className="title-font text-xl font-semibold text-white mb-1 group-hover:text-green-400 transition-colors">
                  {project.name}
                </h3>
                <p className="text-xs text-gray-400 mb-4">{project.company}</p>
                <p className="leading-relaxed text-sm text-gray-300">
                  {project.quote}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-gray-700/60 flex items-center justify-between text-xs font-medium text-green-400">
                <span>Reference: {project.linkLabel}</span>
                <span className="group-hover:translate-x-1 transition-transform">
                  &rarr;
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
