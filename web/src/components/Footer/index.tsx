import Link from "next/link";
import React from "react";
import { MdEmail } from "react-icons/md";
import { BsTelephone } from "react-icons/bs";

const Footer: React.FC = () => {
  const Year = new Date().getFullYear();

  return (
    <footer className="w-full relative pb-10 overflow-hidden">
      <div className="w-full bg-transparent pb-10 lg:py-20">
        <div className="overflow-hidden">
          <div className="flex animate-marquee whitespace-nowrap">
            {[...Array(6)]?.map((_, i) => (
              <Link
                href="tel:+923438942102"
                key={i}
                className="text-[50px] lg:text-[96px] font-extrabold tracking-[1px] font-Roboto text-primary stroke-primary bg-clip-text px-10"
                style={{ WebkitTextStroke: "1px #FFFFFF4D" }}
              >
                CALL FOR PROJECT
                <span className="text-white ml-4">+92 (343)8942102</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className="w-full max-w-[1346px] mx-auto px-4 flex flex-col gap-12 lg:flex-row lg:justify-between">
        <div className="max-w-[400px] flex flex-col gap-6">
          <p className="text-white/80 font-Nunito text-base font-normal">
            At Wisewox, we’re not just another software studio we are your
            dedicated technology partner. With a passion for innovation and a
            commitment to excellence, we help you transform ideas into powerful
            digital solutions.
          </p>

          <div className="flex flex-col gap-3">
            <Link
              href="mailto:info@wisewox.com"
              className="flex items-center gap-2 font-Nunito text-base text-white/80 font-semibold hover:text-primary"
            >
              <MdEmail size={16} /> info@wisewox.com
            </Link>
            <Link
              href="mailto:info@wisewox.com"
              className="flex items-center gap-2 font-Nunito text-base text-white/80 font-semibold hover:text-primary"
            >
              <BsTelephone size={16} /> +92 (343) 8942102
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
          <div>
            <h4 className="font-bold font-Nunito text-lg text-secondary/80 mb-4">Company</h4>
            <ul className="flex flex-col gap-2">
              <li className="font-Nunito text-base text-white/90 hover:text-primary"><Link href="#">About</Link></li>
              <li className="font-Nunito text-base text-white/90 hover:text-primary"><Link href="#">Careers</Link></li>
              <li className="font-Nunito text-base text-white/90 hover:text-primary"> <Link href="#">Team</Link></li>
              <li className="font-Nunito text-base text-white/90 hover:text-primary"> <Link href="#">Blogs</Link></li>
              <li className="font-Nunito text-base text-white/90 hover:text-primary"> <Link href="#">Portfolio</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold font-Nunito text-lg text-secondary/80 mb-4">Technologies</h4>
            <ul className="flex flex-col gap-2">
              <li className="font-Nunito text-base text-white/90 hover:text-primary"><Link href="/" target="_blank">React</Link></li>
              <li className="font-Nunito text-base text-white/90 hover:text-primary"><Link href="/" target="_blank">Next.js</Link></li>
              <li className="font-Nunito text-base text-white/90 hover:text-primary"><Link href="/" target="_blank">Node.js</Link></li>
              <li className="font-Nunito text-base text-white/90 hover:text-primary"><Link href="/" target="_blank">Firebase</Link></li>
              <li className="font-Nunito text-base text-white/90 hover:text-primary"><Link href="/" target="_blank">React Native</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold font-Nunito text-lg text-secondary/80 mb-4">Services</h4>
            <ul className="flex flex-col gap-2">
              <li className="font-Nunito text-base text-white/90 hover:text-primary"><Link href="#">Web Development</Link></li>
              <li className="font-Nunito text-base text-white/90 hover:text-primary"><Link href="#">Mobile Apps</Link></li>
              <li className="font-Nunito text-base text-white/90 hover:text-primary"><Link href="#">AI & ML Solutions</Link></li>
              <li className="font-Nunito text-base text-white/90 hover:text-primary"><Link href="#">MVP Development</Link></li>
              <li className="font-Nunito text-base text-white/90 hover:text-primary"><Link href="#">UI/UX Design</Link></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/20 mt-12 pt-6 text-center text-base font-Nunito text-white/70">
        © {Year} Wisewox. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
