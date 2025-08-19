import React, { useEffect, useRef } from "react";
import Button, { BUTTON_FRAGMENT } from "@/src/components/Button";
import AnimatedWords from "@/src/components/AnimatedWords";
import { motion } from "framer-motion";
import { groq } from "next-sanity";

interface HeroSectionProps {
  heading: string;
  text: string;
  button: any
}
const HeroSection: React.FC<HeroSectionProps> = ({
  heading,
  text,
  button
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const particles: {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      color: string;
    }[] = [];
    const colors = [
      "rgba(255,255,255,0.65)",
      "rgba(173,216,230,0.65)",
      "rgba(135,206,250,0.65)",
      "rgba(240,248,255,0.65)",
    ];
    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 6 + 3,
        speedX: Math.random() * 0.4 - 0.2,
        speedY: Math.random() * 0.4 - 0.2,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    function drawShinyBall(
      ctx: CanvasRenderingContext2D,
      x: number,
      y: number,
      size: number,
      color: string
    ) {
      const gradient = ctx.createRadialGradient(
        x,
        y,
        size * 0.1,
        x,
        y,
        size / 2
      );
      gradient.addColorStop(0, color.replace("0.65", "1")); // bright core
      gradient.addColorStop(0.6, color);
      gradient.addColorStop(1, "rgba(0,0,0,0)"); // fade out
      ctx.beginPath();
      ctx.arc(x, y, size / 2, 0, Math.PI * 2);
      ctx.fillStyle = gradient;
      ctx.fill();

      const halo = ctx.createRadialGradient(
        x,
        y,
        size / 2,
        x,
        y,
        size * 1.5
      );
      halo.addColorStop(0, color.replace("0.65", "0.15"));
      halo.addColorStop(1, "rgba(0,0,0,0)");
      ctx.beginPath();
      ctx.arc(x, y, size * 1.5, 0, Math.PI * 2);
      ctx.fillStyle = halo;
      ctx.fill();
    }

    function animate() {
      ctx.clearRect(0, 0, width, height);
      ctx.save();
      ctx.translate(width / 2, height / 2);
      ctx.strokeStyle = "rgba(255,255,255,0.3)";
      ctx.lineWidth = 0.5;
      ctx.restore();

      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        drawShinyBall(ctx, p.x, p.y, p.size, p.color);
      });

      requestAnimationFrame(animate);
    }

    animate();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section className="w-full overflow-hidden bg-[#001E2B] min-h-[70vh] md:min-h-screen flex items-center justify-center relative">

      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />


      <div className="w-full max-w-[1346px] px-4 mx-auto flex flex-col items-center justify-between gap-8 my-32 relative z-10">
        <div className="w-full max-w-3xl mx-auto flex flex-col justify-center items-center gap-4">
          <motion.h1
            className="w-full text-4xl md:text-[70px] text-center font-Nunito font-bold text-white"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.4 }}
          >
            <AnimatedWords text={heading} />
          </motion.h1>
          <motion.p
            className="lg:px-10 text-lg text-white/90 !font-Nunito font-medium text-center"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.4 }}
          >
            {text}
          </motion.p>
          <motion.div
            className="mt-6 flex flex-col md:flex-row gap-4"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.4 }}
          >
            <Button
              {...button}
              className="w-fit min-w-[250px]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

export const HERO_SECTION_FRAGMENT = groq`
_type == 'heroSection' =>{
  identifier,
  _type,
  heading,
  text,
  button{${BUTTON_FRAGMENT}}
}
`;