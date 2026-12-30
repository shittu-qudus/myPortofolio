import Footer from "@/comps/footer";
import Navbar from "@/comps/navbar";
import { ReactNode, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const [showWelcome, setShowWelcome] = useState(false);
  const handledVisit = useRef(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (handledVisit.current) return;
    handledVisit.current = true;

    const visitKey = "portfolio-visit-notified-v1";
    try {
      if (window.localStorage.getItem(visitKey)) return;
      window.localStorage.setItem(visitKey, "true");
    } catch {
      // Continue with this page view if browser storage is unavailable.
    }

    setShowWelcome(true);
    void fetch("https://formspree.io/f/mgvnlqjd", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        name: "Portfolio visitor",
        message: `A visitor opened the portfolio at ${window.location.pathname}.`,
        _subject: "Portfolio visit notification",
      }),
      keepalive: true,
    }).catch(() => {
      // The welcome toast still appears if the notification request is blocked.
    });
  }, []);

  useEffect(() => {
    if (!showWelcome) return;
    const timeout = window.setTimeout(() => setShowWelcome(false), 7000);
    return () => window.clearTimeout(timeout);
  }, [showWelcome]);

  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
      <AnimatePresence>
        {showWelcome && (
          <motion.div
            className="ct-toast"
            role="status"
            aria-live="polite"
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.28, ease: "easeOut" }}
          >
            <span className="ct-toast-check" aria-hidden="true">✓</span>
            <span className="ct-toast-copy">
              <strong>Welcome to my portfolio</strong>
              <span>Your visit has been noted. Thanks for stopping by!</span>
            </span>
            <button className="ct-toast-close" type="button" aria-label="Dismiss welcome message" onClick={() => setShowWelcome(false)}>
              ×
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Layout;
