'use client';

import Script from 'next/script';

export default function PluginScripts() {
  return (
    <>
      {/* 1️⃣ Core */}
      <Script src="/js/jquery-3.7.1.min.js" strategy="beforeInteractive" />
      <Script src="/js/bootstrap.min.js" strategy="afterInteractive" />

      {/* 2️⃣ Utilities */}
      <Script src="/js/validator.min.js" strategy="afterInteractive" />

      {/* 3️⃣ Navigation & Sliders */}
      <Script src="/js/jquery.slicknav.js" strategy="afterInteractive" />
      <Script src="/js/swiper-bundle.min.js" strategy="afterInteractive" />

      {/* 4️⃣ Counters */}
      <Script src="/js/jquery.waypoints.min.js" strategy="afterInteractive" />
      <Script src="/js/jquery.counterup.min.js" strategy="afterInteractive" />

      {/* 5️⃣ Layout & Effects */}
      <Script src="/js/jquery.magnific-popup.min.js" strategy="afterInteractive" />
      <Script src="/js/SmoothScroll.js" strategy="afterInteractive" />
      <Script src="/js/parallaxie.js" strategy="afterInteractive" />

      {/* 6️⃣ Cursor & Animations */}
      <Script src="/js/gsap.min.js" strategy="afterInteractive" />
      <Script src="/js/magiccursor.js" strategy="afterInteractive" />
      <Script src="/js/SplitText.min.js" strategy="afterInteractive" />
      <Script src="/js/ScrollTrigger.min.js" strategy="afterInteractive" />

      {/* 7️⃣ Media & Scroll */}
      <Script src="/js/jquery.mb.YTPlayer.min.js" strategy="afterInteractive" />
      <Script src="/js/wow.min.js" strategy="afterInteractive" />

      {/* 8️⃣ Main Custom */}
      <Script src="/js/function.js" strategy="afterInteractive" />

      {/* 9️⃣ External (optional) */}
      <Script
        src="https://demo.awaikenthemes.com/assets/js/theme-panel.js"
        strategy="afterInteractive"
      />
    </>
  );
}