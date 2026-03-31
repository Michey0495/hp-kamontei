"use client";

import { useState, useEffect, useCallback } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Concept from "./components/Concept";
import Menu from "./components/Menu";
import Access from "./components/Access";
import Footer from "./components/Footer";

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const observerCallback = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    []
  );

  useEffect(() => {
    if (!loaded) return;
    const observer = new IntersectionObserver(observerCallback, {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    });
    const elements = document.querySelectorAll(".reveal");
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [loaded, observerCallback]);

  return (
    <div
      className={`transition-opacity duration-1000 ${loaded ? "opacity-100" : "opacity-0"}`}
    >
      <Header />
      <main>
        <Hero />
        <Concept />
        <Menu />
        <Access />
      </main>
      <Footer />
    </div>
  );
}
