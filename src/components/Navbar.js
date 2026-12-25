import { ArrowRightIcon } from "@heroicons/react/solid";
import React from "react";
import { profile } from "../data";

export default function Navbar() {
  return (
    <header className="bg-gray-900/95 backdrop-blur border-b border-gray-800 md:sticky top-0 z-20">
      <div className="container mx-auto flex flex-wrap px-6 py-4 flex-col md:flex-row items-center">
        <a
          href="#about"
          className="title-font font-semibold text-white mb-3 md:mb-0 text-xl tracking-tight hover:text-green-400 transition-colors"
        >
          {profile.name}
        </a>
        <nav className="md:mr-auto md:ml-6 md:py-1 md:pl-6 md:border-l md:border-gray-700 flex flex-wrap items-center text-sm md:text-base justify-center gap-5">
          <a href="#experience" className="hover:text-white transition-colors">
            Experience
          </a>
          <a href="#projects" className="hover:text-white transition-colors">
            Products &amp; Work
          </a>
          <a href="#apps" className="hover:text-white transition-colors">
            Apps &amp; Games
          </a>
          <a href="#community" className="hover:text-white transition-colors">
            Community
          </a>
          <a href="#skills" className="hover:text-white transition-colors">
            Skills
          </a>
          <a href="#awards" className="hover:text-white transition-colors">
            Awards &amp; Education
          </a>
        </nav>
        <div className="flex items-center gap-3 mt-4 md:mt-0">
          <a
            href={profile.github}
            className="inline-flex items-center bg-gray-800 border border-gray-700 py-1.5 px-3 focus:outline-none hover:bg-gray-700 hover:text-white rounded text-sm transition-colors"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            href={profile.linkedin}
            className="inline-flex items-center bg-green-500 text-white border-0 py-1.5 px-4 focus:outline-none hover:bg-green-600 rounded text-sm font-medium transition-colors"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
            <ArrowRightIcon className="w-4 h-4 ml-1.5" />
          </a>
        </div>
      </div>
    </header>
  );
}
