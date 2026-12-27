import { useEffect, useState } from "react";

const POSTS_URL = `${import.meta.env.BASE_URL}assets/linkedIn_posts.json`;

export function useLinkedInPosts() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    let cancelled = false;
    fetch(POSTS_URL)
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        if (!cancelled) setPosts(Array.isArray(data) ? data : []);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  return posts;
}
