"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {

  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const carRef = useRef(null);
  const statsRef = useRef([]);

  useEffect(() => {

    const ctx = gsap.context(() => {

      // LETTER ANIMATION
      const letters = titleRef.current.querySelectorAll("span");

      gsap.from(letters, {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.05,
        ease: "power3.out"
      });

      // STATS ANIMATION
      gsap.from(statsRef.current, {
        opacity: 0,
        y: 30,
        duration: 1,
        stagger: 0.2,
        delay: 0.8,
        ease: "power2.out"
      });

      // SCROLL ANIMATION (MAIN PART)
      gsap.to(carRef.current, {
        x: 600,
        scale: 1.1,
        rotate: 5,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.5
        }
      });

    }, heroRef);

    return () => ctx.revert();

  }, []);

  const text = "WELCOME ITZFIZZ";

  return (
    <section ref={heroRef} className="h-screen relative flex flex-col justify-center items-center overflow-hidden">

      {/* HEADLINE */}
      <h1
        ref={titleRef}
        className="text-4xl md:text-6xl font-bold tracking-[0.5em] text-center"
      >
        {text.split("").map((letter, i) => (
          <span key={i} className="inline-block">
            {letter === " " ? "\u00A0" : letter}
          </span>
        ))}
      </h1>

      {/* CAR IMAGE */}
      <img
        ref={carRef}
        src="https://images.unsplash.com/photo-1503376780353-7e6692767b70"
        alt="car"
        className="w-[600px] mt-16 object-contain pointer-events-none"
      />

      {/* STATS */}
      <div className="absolute bottom-12 flex gap-10 text-center">

        <div ref={el => statsRef.current[0] = el}>
          <h2 className="text-3xl font-bold">95%</h2>
          <p className="text-gray-400">Customer Satisfaction</p>
        </div>

        <div ref={el => statsRef.current[1] = el}>
          <h2 className="text-3xl font-bold">120K+</h2>
          <p className="text-gray-400">Miles Driven</p>
        </div>

        <div ref={el => statsRef.current[2] = el}>
          <h2 className="text-3xl font-bold">4.9★</h2>
          <p className="text-gray-400">Average Rating</p>
        </div>

      </div>

    </section>
  );
}