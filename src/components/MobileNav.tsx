"use client";

import { IoCloseOutline } from "react-icons/io5";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Socials from "./Socials";

const links = [
  { href: "/", name: "Home" },
  { href: "/about", name: "About" },
  { href: "/treatments", name: "Treatments" },
  { href: "/contact", name: "Contact" },
];

const MobileNav = ({
  setMobileNav,
}: {
  setMobileNav: (open: boolean) => void;
}) => {
  const pathname = usePathname();

  return (
    <nav className="relative flex flex-col justify-between h-full p-8">
      <div
        className="cursor-pointer text-accent"
        onClick={() => setMobileNav(false)}
      >
        <IoCloseOutline className="text-4xl" />
      </div>

      <ul className="flex flex-col gap-10 text-white text-xl">
        {links.map((link) => (
          <li key={link.href} className="flex">
            <Link
              href={link.href}
              className={`${
                pathname === link.href ? "border-b-2 border-accent" : ""
              } uppercase max-w-max mx-auto`}
            >
              {link.name}
            </Link>
          </li>
        ))}
      </ul>

      <Socials containerStyles="text-white text-lg flex gap-6 justify-center" />
    </nav>
  );
};

export default MobileNav;