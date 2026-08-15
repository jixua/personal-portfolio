import type { BlogPost } from "./data";

export const fallbackBlogCover = "/assets/blog-editorial/enterprise-mcp-agent-architecture.webp";

const blogCoverById: Record<string, string> = {
  "1": "/assets/blog-editorial/enterprise-mcp-agent-architecture.webp",
  "2": "/assets/blog-editorial/distributed-sequence-generator.webp",
  "5": "/assets/blog-editorial/mysql-consistency-first.webp",
  "6": "/assets/blog-editorial/redis-latency-first.webp",
  "7": "/assets/blog-editorial/kafka-event-stream.webp",
};

function firstMarkdownImage(markdown = "") {
  return markdown.match(/!\[[^\]]*\]\(([^\s)]+)(?:\s+["'][^"']*["'])?\)/)?.[1];
}

export function getBlogCover(post?: Pick<BlogPost, "id" | "content">) {
  if (!post) return fallbackBlogCover;
  return blogCoverById[post.id] ?? firstMarkdownImage(post.content) ?? fallbackBlogCover;
}
