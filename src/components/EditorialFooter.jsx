import React from 'react';
import { editorialData } from '../data/portfolioData';

/**
 * 00:25 - 00:28: Minimalist paper footer with indexed 01-08 links + giant ghost watermark.
 */
export default function EditorialFooter({ onSelectProjectById }) {
  const { brand, footer } = editorialData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="footer" className="relative pt-20 pb-4 px-5 sm:px-10 overflow-hidden">
      <div className="mx-auto w-full max-w-7xl grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
        {/* Left Brand Signature & Social Links */}
        <div className="md:col-span-6 space-y-6">
          <div>
            <p className="font-script text-5xl font-bold text-[#E32619]">
              {brand.scriptName} <span className="text-lg align-top">♥</span>
            </p>
            <p className="mt-2.5 text-sm sm:text-base text-[#141414]/85 leading-relaxed">
              {footer.bio}
              <br />
              {footer.subBio}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-typewriter text-xs sm:text-sm tracking-wider text-[#141414]/85">
            {footer.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#E32619] transition-colors"
              >
                {s.label}
              </a>
            ))}
          </div>

        </div>

        {/* Right Back-To-Top + 2-Column Numbered Index */}
        <div className="md:col-span-6 flex flex-col md:items-end justify-between space-y-8">
          <button
            onClick={scrollToTop}
            className="font-typewriter text-xs sm:text-sm tracking-wider text-[#E32619] hover:text-[#141414] transition-colors w-fit"
          >
            [ BACK TO TOP ]
          </button>

          <div className="w-full max-w-md grid grid-cols-2 gap-8 font-typewriter text-xs sm:text-sm tracking-wider">
            <div className="space-y-2.5">
              {footer.col1.map((item) => (
                <a
                  key={item.num}
                  href={item.href}
                  className="flex items-center justify-between border-b border-transparent hover:border-[#E32619]/40 pb-0.5 text-[#141414]/85 hover:text-[#E32619] transition-colors"
                >
                  <span>{item.label}</span>
                  <span className="text-[#E32619] font-bold">{item.num}</span>
                </a>
              ))}
            </div>

            <div className="space-y-2.5">
              {footer.col2.map((item) => (
                <button
                  key={item.num}
                  onClick={() => onSelectProjectById(item.projectId)}
                  className="w-full flex items-center justify-between border-b border-transparent hover:border-[#E32619]/40 pb-0.5 text-[#141414]/85 hover:text-[#E32619] transition-colors text-left"
                >
                  <span>{item.label}</span>
                  <span className="text-[#E32619] font-bold">{item.num}</span>
                </button>
              ))}
            </div>
          </div>

          <p className="font-typewriter text-[10px] uppercase tracking-wider text-[#141414]/45">
            © {brand.year} {brand.fullName}. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>

      {/* Giant Subtle Tone-on-Tone Bottom Watermark (00:26 - 00:28) */}
      <div className="mt-10 sm:mt-14 w-full flex justify-center select-none pointer-events-none overflow-hidden">
        <p className="font-display-impact text-[#E7E3DB] text-[15.5vw] leading-[0.82] tracking-[-0.02em] whitespace-nowrap">
          {brand.watermarkBottom}
        </p>
      </div>
    </footer>
  );
}
