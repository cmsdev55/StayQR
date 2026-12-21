import type { GuideBlock } from "./guides";
import { BLOG_POSTS_2026_12 } from "./blog-2026-12";

/**
 * The blog: dated posts on specific QR problems and ideas, next to the evergreen guides.
 * Body blocks use the same format as guides (inline **bold** and [link](/path) only).
 */

/**
 * Byline for blog posts. Until the owner supplies a named author (name + photo), posts are credited to the team.
 * To switch to a person: set kind "person", name, role, a short bio and `image` (a file in /public, square, ≥ 400 px).
 */
export const BLOG_AUTHOR: { kind: "team" | "person"; name: string; role: string; bio: string; image?: string } = {
  kind: "team",
  name: "The EndureQR Team",
  role: "QR code makers",
  bio: "We build EndureQR, a QR code generator whose codes keep working. Every post is checked against primary sources: the QR code standard, phone makers' documentation and official developer guides.",
};

export type BlogCategory = "Fixes" | "How-to" | "Ideas" | "Explainers";

export type BlogPost = {
  slug: string;
  /** <title>, max 60 chars */
  title: string;
  h1: string;
  /** meta description 140–158 chars */
  description: string;
  category: BlogCategory;
  /** ISO dates */
  published: string;
  updated: string;
  readMinutes: number;
  /** 1–2 sentence standfirst under the H1 */
  summary: string;
  body: GuideBlock[];
  faq: { q: string; a: string }[];
  /** 2–3 free tool slugs, as for guides */
  relatedTools: string[];
  /** sources listed at the end of the post */
  sources: { label: string; url: string }[];
};

/** Newest first. */
export const BLOG_POSTS: BlogPost[] = [...BLOG_POSTS_2026_12].sort((a, b) => (a.published < b.published ? 1 : a.published > b.published ? -1 : 0));

export const blogPostBySlug = (slug: string) => BLOG_POSTS.find((p) => p.slug === slug);
