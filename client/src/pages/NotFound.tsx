import { useEffect } from "react";

export default function NotFound() {
  useEffect(() => {
    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex";
    document.head.appendChild(robots);

    // Never render a visible 404 screen; send unmatched routes straight to the homepage.
    window.location.replace("/");

    return () => robots.remove();
  }, []);

  return null;
}
