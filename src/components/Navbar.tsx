import { useEffect, useState } from "react";
import PopUp from "./PopUp";
import NavBarLink from "./NavBarLink";
import { NavLink } from "react-router";

export default function Navbar() {
  const [clientWidth, setClientWidth] = useState<number>(window.innerWidth);

  useEffect(() => {
    function handleResize() {
      setClientWidth(window.innerWidth);
    }

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <div className="fixed w-full h-[75px] z-[500] flex items-center justify-between ">
        {/* Logo Section */}
        <NavLink to={"/home"} className="group ml-4">
          <img
            src="/lexingworth-logo.png"
            alt="Lexingworth Capital"
            className="h-[36px] w-auto object-contain brightness-0 invert drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)] transition-transform duration-300 group-hover:scale-105"
          />
        </NavLink>
        {clientWidth < 1100 ? (
          <PopUp />
        ) : (
          <div className="w-[650px] mr-6 flex items-center justify-between">
            <NavBarLink
              page="/home"
              text="Home"
              widthPercent={12}
              fontSize={14}
              alignment="center"
              colour="white"
              subLinks={[
                { text: "Our History", hash: "our-history" },
                { text: "Recruitment Placements", hash: "recruitment-placements" },
                { text: "Join Our Community", hash: "join-community" },
                { text: "Follow Us", hash: "follow-us" },
              ]}
            />
            <NavBarLink
              page="/about"
              text="About"
              widthPercent={12}
              fontSize={14}
              alignment="center"
              colour="white"
              subLinks={[
                { text: "About Us", hash: "about-us" },
                { text: 'The "LEX" Experience', hash: "experience" },
                { text: "Partnerships & Affiliates", hash: "partnerships" },
              ]}
            />
            <NavBarLink
              page="/team"
              text="Team"
              widthPercent={12}
              fontSize={14}
              alignment="center"
              colour="white"
              subLinks={[
                { text: "Executive Team", hash: "executive-team" },
                { text: "Portfolio Managers", hash: "portfolio-managers" },
                { text: "Past Executives", hash: "past-executives" },
              ]}
            />
            <NavBarLink
              page="/fund"
              text="Fund"
              widthPercent={12}
              fontSize={14}
              alignment="center"
              colour="white"
              subLinks={[
                { text: "Fund & Coverage Groups", hash: "coverage-groups" },
                { text: "Past Pitches", hash: "past-pitches" },
              ]}
            />
            <NavBarLink
              page="/placements"
              text="Placements"
              widthPercent={12}
              fontSize={14}
              alignment="center"
              colour="white"
            />
            <NavBarLink
              page="/events"
              text="Events"
              widthPercent={12}
              fontSize={14}
              alignment="center"
              colour="white"
              subLinks={[
                { text: "Club Events", hash: "events" },
                { text: "Educationals", hash: "educationals" },
              ]}
            />
            <NavBarLink
              page="/join"
              text="Join"
              widthPercent={12}
              fontSize={14}
              alignment="center"
              colour="white"
            />
            <NavBarLink
              page="/members"
              text="Members"
              widthPercent={12}
              fontSize={14}
              alignment="center"
              colour="white"
            />
          </div>
        )}
      </div>
    </>
  );
}
