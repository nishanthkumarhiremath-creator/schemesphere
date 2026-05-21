"use client";

import { useEffect, useState } from "react";

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  useEffect(() => {
    setBookmarks(JSON.parse(localStorage.getItem("schemesphere-bookmarks") ?? "[]") as string[]);
  }, []);
  function toggle(slug: string) {
    setBookmarks((current) => {
      const next = current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug];
      localStorage.setItem("schemesphere-bookmarks", JSON.stringify(next));
      return next;
    });
  }
  return { bookmarks, toggle };
}
