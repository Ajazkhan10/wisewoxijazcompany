import classNames from "classnames";
import Link from "next/link";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import Button from "../Button";
import { CrossIcon, MenuIcon, X } from "lucide-react";

const NavManual = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
];

const Navbar = () => {
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50); // trigger after 50px scroll
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

    useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [isOpen]);

  // Auto-close menu on large screens
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <nav
      id="navbar"
      className={classNames(
        "w-full fixed top-0 z-50 transition-colors duration-500 ease-in-out backdrop-blur-2xl",
        scrolled ? "bg-[#001E2B] shadow-lg" : "bg-transparent"
      )}
    >
      <div className="container max-w-[1346px] mx-auto flex items-center justify-between py-3 px-4">
        <Link
          href="/"
          className="text-primary tracking-widest flex flex-col font-Nunito uppercase items-start text-2xl font-black"
        >
          <span className="text-white -mb-3">Wise</span>
          <span>Wox.</span>
        </Link>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="block lg:hidden transition-all ease-in-out duration-300"
        >
          {isOpen ? (
            <X size={40} className="text-primary" />
          ) : (
            <MenuIcon size={40} className="text-primary" />
          )}
        </button>

        <div
          className={classNames(
            "w-full lg:w-fit flex flex-col lg:flex-row gap-10 px-6 lg:px-0  lg:items-center lg:justify-center  lg:gap-12 transition-all duration-300 ease-in-out",
            isOpen
              ? "flex  absolute h-screen left-0 top-0 !z-50 bg-[#082632] lg:shadow-none   pt-5 lg:pt-0 "
              : "hidden lg:flex lg:unset"
          )}
        >
          <div className="w-full flex gap-20  justify-between">
            <Link
              href="/"
              className="text-primary lg:hidden tracking-widest flex flex-col font-Nunito uppercase items-start text-2xl font-black"
            >
              <span className="text-white -mb-3">Wise</span>
              <span>Wox.</span>
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="block lg:hidden transition-all ease-in-out duration-300"
            >
              {isOpen ? (
                <X size={40} className="text-primary" />
              ) : (
                <MenuIcon size={40} className="text-primary" />
              )}
            </button>
          </div>

          <ul className="w-full flex flex-col gap-6 lg:flex-row lg:gap-12">
            {NavManual?.map((item) => {
              const isActive = router.pathname === item?.href;
              return (
                <li key={item?.label}>
                  <Link
                    href={item?.href}
                    className="relative text-lg text-white font-Nunito font-bold transition-colors duration-300 ease-in-out group"
                  >
                    {item?.label}
                    <span
                      className={classNames(
                        "absolute left-0 -bottom-1 h-[3px] bg-primary group-hover:bg-primary transition-all duration-500 ease-in-out origin-left",
                        isActive
                          ? "w-full"
                          : "w-0 group-hover:w-full active-underline"
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="w-full lg:hidden mt-auto mb-20 flex flex-wrap items-center justify-center gap-4">
            <Button
              variant="secondary"
              label="Contact Us"
              className="w-full max-w-[250px]"
            />
            <Button
              variant="primary"
              label="Book a consultation"
              className="w-full max-w-[250px]"
            />
          </div>
        </div>

        <div className="w-fit hidden lg:flex items-center space-x-2">
          <Button variant="secondary" label="Contact Us" className="w-fit" />
          <Button variant="primary" label="Book a consultation" />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
