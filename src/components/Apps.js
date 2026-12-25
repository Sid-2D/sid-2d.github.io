import React from "react";
import { ExternalLinkIcon, PuzzleIcon } from "@heroicons/react/solid";
import { apps } from "../data";

export default function Apps() {
  return (
    <section id="apps" className="border-b border-gray-800">
      <div className="container px-6 py-16 mx-auto">
        <div className="text-center mb-14">
          <PuzzleIcon className="w-10 inline-block mb-4 text-green-400" />
          <h2 className="sm:text-4xl text-3xl font-semibold title-font text-white mb-3">
            Apps &amp; Games
          </h2>
          <p className="lg:w-2/3 mx-auto leading-relaxed text-base text-gray-400">
            Things I design and build in my own time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {apps.map((app) => (
            <div
              key={app.name}
              className="group relative flex flex-col bg-gray-800/50 border border-gray-800 hover:border-green-500/50 hover:bg-gray-800 rounded-xl overflow-hidden transition-all"
            >
              <img
                src={app.image}
                alt={app.imageAlt}
                width="960"
                height="600"
                loading="lazy"
                className="w-full h-auto border-b border-gray-800"
              />
              <div className="flex flex-col flex-grow p-6">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <h3 className="title-font text-xl font-semibold text-white group-hover:text-green-400 transition-colors">
                    {/* Stretched link: makes the whole card open the app */}
                    <a
                      href={app.link}
                      target="_blank"
                      rel="noreferrer"
                      className="after:absolute after:inset-0"
                    >
                      {app.name}
                    </a>
                  </h3>
                  <ExternalLinkIcon className="w-4 h-4 text-gray-500 group-hover:text-green-400 transition-colors flex-shrink-0" />
                </div>
                <p className="text-xs text-gray-400 mb-4">
                  {app.kind} · {app.tech.join(" · ")}
                </p>
                <p className="leading-relaxed text-sm text-gray-300">
                  {app.description}
                </p>
                <div className="mt-auto pt-6">
                  <div className="pt-4 border-t border-gray-700/60 flex items-center justify-between text-xs font-medium text-green-400">
                    <span>
                      {app.linkLabel}{" "}
                      <span className="inline-block group-hover:translate-x-1 transition-transform">
                        &rarr;
                      </span>
                    </span>
                    {app.github && (
                      <a
                        href={app.github}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${app.name} on GitHub`}
                        className="relative z-10 -my-2 py-2 pl-3 text-gray-400 hover:text-white transition-colors"
                      >
                        GitHub
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
