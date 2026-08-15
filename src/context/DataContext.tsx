import { createContext, useContext, useEffect, useState } from "react";
import { blogPosts, projects as fallbackProjects } from "../data";
import type { Project, BlogPost, DocNode, Experience } from "../data";

interface DataContextType {
  projects: Project[];
  posts: BlogPost[];
  docs: DocNode[];
  experiences: Experience[];
  loading: boolean;
  refresh: () => void;
}

const DataContext = createContext<DataContextType>({
  projects: [],
  posts: [],
  docs: [],
  experiences: [],
  loading: false,
  refresh: () => {},
});

const hiddenInterviewSections = new Set(["llm", "项目实习", "微服务", "设计模式"]);

function normalizeSectionTitle(title: string) {
  return title.trim().toLowerCase().replace(/\s+/g, "").replace(/[&＆]/g, "");
}

function filterInterviewSections(nodes: DocNode[]): DocNode[] {
  return nodes
    .filter((node) => !hiddenInterviewSections.has(normalizeSectionTitle(node.title)))
    .map((node) => node.children ? { ...node, children: filterInterviewSections(node.children) } : node);
}

function parseArray(value: unknown): any[] {
  if (Array.isArray(value)) return value;
  if (typeof value !== "string" || value.trim() === "") return [];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function mapApiProject(p: any): Project {
  return {
    id: String(p.id),
    sortOrder: p.sortOrder ?? undefined,
    num: p.num ?? undefined,
    title: p.title ?? "",
    subtitle: p.subtitle ?? undefined,
    description: p.description ?? "",
    longDescription: p.longDescription ?? undefined,
    overview: p.overview ?? undefined,
    detail: p.detail ?? undefined,
    category: p.category ?? undefined,
    role: p.role ?? undefined,
    period: p.period ?? undefined,
    features: parseArray(p.features),
    tags: parseArray(p.tags),
    stack: parseArray(p.stack),
    thumbnailUrl: p.thumbnailUrl || undefined,
    imageUrl: p.imageUrl ?? "",
    link: p.link || undefined,
    github: p.github || undefined,
  };
}

function normalizeProjectIdentity(value?: string) {
  return value?.trim().toLowerCase().replace(/[\s_-]+/g, "") ?? "";
}

function isSameProject(fallback: Project, remote: Project) {
  const fallbackTitle = normalizeProjectIdentity(fallback.title);
  const remoteTitle = normalizeProjectIdentity(remote.title);
  const sameTitle = Boolean(fallbackTitle && remoteTitle && fallbackTitle === remoteTitle);
  const sameNumber = Boolean(fallback.num && remote.num && fallback.num === remote.num);
  return sameTitle || sameNumber;
}

function mergeProjects(fallback: Project[], remote: Project[]) {
  const usedRemoteIndexes = new Set<number>();
  const merged = fallback.map((project) => {
    const remoteIndex = remote.findIndex(
      (candidate, index) => !usedRemoteIndexes.has(index) && isSameProject(project, candidate),
    );
    if (remoteIndex === -1) return project;
    usedRemoteIndexes.add(remoteIndex);
    return remote[remoteIndex];
  });

  return [
    ...merged,
    ...remote.filter((_, index) => !usedRemoteIndexes.has(index)),
  ];
}

function mapApiPost(p: any): BlogPost {
  const category = p.category ?? p.tag ?? "";
  return {
    id: String(p.id),
    sortOrder: p.sortOrder ?? undefined,
    title: p.title ?? "",
    snippet: p.snippet ?? "",
    content: p.content ?? undefined,
    date: p.date ?? "",
    readTime: p.readTime ?? "",
    category: category || undefined,
    tag: category || undefined,
  };
}

function mapApiExperience(e: any): Experience {
  return {
    id: String(e.id),
    company: e.company ?? "",
    role: e.role ?? "",
    date: e.date ?? "",
    description: e.description ?? "",
    achievements: parseArray(e.achievements),
    techStack: parseArray(e.techStack),
  };
}

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [projects, setProjects] = useState<Project[]>(fallbackProjects);
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [docs, setDocs] = useState<DocNode[]>([]);
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [projRes, postsRes, docsRes, expRes] = await Promise.all([
        fetch("/api/projects"),
        fetch("/api/posts"),
        fetch("/api/docs"),
        fetch("/api/experiences"),
      ]);
      const [apiProjects, apiPosts, apiDocs, apiExp] = await Promise.all([
        projRes.ok ? projRes.json() : [],
        postsRes.ok ? postsRes.json() : [],
        docsRes.ok ? docsRes.json() : [],
        expRes.ok ? expRes.json() : [],
      ]);
      const mappedProjects = apiProjects.map(mapApiProject);
      setProjects(mergeProjects(fallbackProjects, mappedProjects));
      setPosts(apiPosts.length ? apiPosts.map(mapApiPost) : blogPosts);
      setDocs(filterInterviewSections(apiDocs as DocNode[]));
      setExperiences(apiExp.map(mapApiExperience));
    } catch (error) {
      console.error("Failed to load database content", error);
      setProjects(fallbackProjects);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAll(); }, []);

  return (
    <DataContext.Provider value={{ projects, posts, docs, experiences, loading, refresh: fetchAll }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);
