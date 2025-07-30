import React from "react";
import { ArrowRight } from "./ArrowRight";
import { Facebook } from "./Facebook";
import { Instagram } from "./Instagram";
import iconFrame from "../public/icon-frame.svg";
import vector from "../public/vector.svg";

export const Desktop = (): JSX.Element => {
  const socialMediaLinks = [
    {
      id: 1,
      icon: <Facebook className="!absolute !w-6 !h-6 !top-[9px] !left-[9px]" />,
      bgColor: "bg-white",
      href: "#facebook",
    },
    {
      id: 2,
      icon: (
        <Instagram className="!absolute !w-6 !h-6 !top-[9px] !left-[9px]" />
      ),
      bgColor: "bg-white",
      href: "#instagram",
    },
    {
      id: 3,
      icon: (
        <img
          className="absolute w-[21px] h-[19px] top-3 left-[11px]"
          alt="Vector"
          src={vector}
        />
      ),
      bgColor: "bg-white",
      href: "#twitter",
    },
  ];

  const paginationDots = [
    { id: 1, active: false },
    { id: 2, active: false },
    { id: 3, active: false },
    { id: 4, active: true },
    { id: 5, active: false },
    { id: 6, active: false },
    { id: 7, active: false },
  ];

  return (
    <main className="w-[1469px] h-[816px] bg-[linear-gradient(0deg,rgba(0,0,0,0.2)_0%,rgba(0,0,0,0.2)_100%),linear-gradient(105deg,rgba(0,0,0,0.5)_0%,rgba(0,0,0,0.35)_100%),linear-gradient(0deg,rgba(255,255,255,1)_0%,rgba(255,255,255,1)_100%)]">
      <div className="relative w-[1436px] h-[816px] left-[25px] bg-[url(/screenshot-2022-08-10-at-3-15.png)] bg-cover bg-[50%_50%]">
        <section className="absolute w-[554px] h-[274px] top-[124px] left-[130px]">
          <h1 className="absolute h-[274px] top-0 left-0 [font-family:'Poppins-Bold',Helvetica] font-bold text-transparent text-[61.2px] tracking-[0] leading-[91.8px]">
            <span className="text-white">Welcome</span>
            <span className="text-[#f16214]">&nbsp;</span>
            <span className="text-white">
              &nbsp;&nbsp;To The <br />
              Super Energy ltd.
              <br />
            </span>
          </h1>

          <p className="absolute w-[541px] top-[191px] left-0 [font-family:'Poppins-Medium',Helvetica] font-medium text-white text-[20.4px] tracking-[0] leading-[28.6px]">
            The official plug for all your renewable resourses, made with love
            with people who knows how - The natives!!!
          </p>
        </section>

        <button
          className="flex w-[214px] h-14 items-center justify-center gap-[5.1px] p-[10.2px] absolute top-[416px] left-[130px] bg-[#fdc62f] rounded-[8.16px] shadow-[0px_4.08px_4.08px_#00000040] hover:bg-[#e6b329] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#fdc62f] focus:ring-offset-2"
          aria-label="Contact us"
        >
          <span className="relative w-fit [font-family:'Inter-SemiBold',Helvetica] font-semibold text-black text-[25.5px] tracking-[0] leading-[30.6px] whitespace-nowrap">
            Contact us
          </span>
          <ArrowRight className="!relative !w-[24.48px] !h-[24.48px]" />
        </button>

        <nav
          className="inline-flex items-start gap-[28.56px] absolute top-[512px] left-[130px]"
          aria-label="Social media links"
        >
          {socialMediaLinks.map((social) => (
            <a
              key={social.id}
              href={social.href}
              className={`relative w-[42.84px] h-[42.84px] ${social.bgColor} rounded-[42.84px] overflow-hidden hover:scale-110 transition-transform duration-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2`}
              aria-label={`Visit our ${social.href.replace("#", "")} page`}
            >
              {social.icon}
            </a>
          ))}

          <a
            href="#linkedin"
            className="relative w-[42.84px] h-[42.84px] hover:scale-110 transition-transform duration-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2"
            aria-label="Visit our LinkedIn page"
          >
            <img
              className="relative w-[42.84px] h-[42.84px]"
              alt="LinkedIn"
              src={iconFrame}
            />
          </a>
        </nav>

        <div
          className="absolute w-36 h-[26px] top-[600px] left-[658px]"
          role="tablist"
          aria-label="Slide navigation"
        >
          {paginationDots.map((dot) => (
            <button
              key={dot.id}
              className={`${
                dot.active
                  ? "w-[26px] h-[26px] top-0 bg-[#fdc62f] rounded-[12.75px] border-[1.02px]"
                  : "w-3.5 h-3.5 top-1.5 rounded-[7.14px] border-[2.04px]"
              } border-solid absolute border-neutral-6 hover:bg-[#fdc62f] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#fdc62f]`}
              style={{
                left:
                  dot.id === 1
                    ? "0px"
                    : dot.id === 2
                      ? "19px"
                      : dot.id === 3
                        ? "39px"
                        : dot.id === 4
                          ? "60px"
                          : dot.id === 5
                            ? "91px"
                            : dot.id === 6
                              ? "110px"
                              : "130px",
              }}
              role="tab"
              aria-selected={dot.active}
              aria-label={`Go to slide ${dot.id}`}
            />
          ))}
        </div>
      </div>
    </main>
  );
};
