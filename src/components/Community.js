import React from "react";
import { ExternalLinkIcon, UserGroupIcon } from "@heroicons/react/solid";
import { community } from "../data";

export default function Community() {
  return (
    <section id="community" className="border-b border-gray-800">
      <div className="container px-6 py-16 mx-auto">
        <div className="text-center mb-12">
          <UserGroupIcon className="w-10 inline-block mb-4 text-green-400" />
          <h2 className="sm:text-4xl text-3xl font-semibold title-font text-white mb-3">
            Community &amp; Speaking
          </h2>
          <p className="lg:w-2/3 mx-auto leading-relaxed text-base text-gray-400">
            Sharing hands-on insights on AI agents and Jira Service Management with the developer community.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-6">
          {community.map((item) => (
            <a
              key={item.title}
              href={item.link}
              target="_blank"
              rel="noreferrer"
              className="group block bg-gray-800/50 border border-gray-800 hover:border-green-500/50 hover:bg-gray-800 rounded-xl p-6 md:p-8 transition-all"
            >
              <div className="flex items-start justify-between gap-4 mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-green-400">
                  {item.event}
                </span>
                <ExternalLinkIcon className="w-4 h-4 text-gray-500 group-hover:text-green-400 flex-shrink-0 transition-colors" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-green-400 transition-colors">
                {item.title}
              </h3>
              <p className="text-sm md:text-base text-gray-300 leading-relaxed mb-4">
                {item.description}
              </p>
              <span className="text-xs font-medium text-green-400">
                {item.linkLabel} &rarr;
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
