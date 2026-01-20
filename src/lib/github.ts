const USERNAME = "Dwi-Merajah";

type Repo = {
  fork: boolean;
  languages_url: string;
};

type SkillStat = {
  name: string;
  percent: number;
};

export async function getRepos(): Promise<Repo[]> {
  const res = await fetch(
    `https://api.github.com/users/${USERNAME}/repos?per_page=100`,
    { next: { revalidate: 3600 } }
  );

  if (!res.ok) return [];
  return res.json();
}

export async function getSkillStats(): Promise<SkillStat[]> {
  const repos = await getRepos();
  const totals: Record<string, number> = {};

  for (const repo of repos) {
    if (repo.fork) continue;

    const res = await fetch(repo.languages_url);
    if (!res.ok) continue;

    const langs: Record<string, number> = await res.json();

    for (const lang in langs) {
      if (langs[lang] > 0) {
        totals[lang] = (totals[lang] || 0) + langs[lang];
      }
    }
  }

  const totalBytes = Object.values(totals).reduce(
    (sum, val) => sum + val,
    0
  );

  if (totalBytes === 0) return [];

  return Object.entries(totals)
    .map(([name, bytes]) => ({
      name,
      percent: Math.round((bytes / totalBytes) * 100),
    }))
    .filter((skill) => skill.percent > 0)
    .sort((a, b) => b.percent - a.percent);
}
export type Project = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
};

export async function getProjects(): Promise<Project[]> {
  const res = await fetch(
    `https://api.github.com/users/Dwi-Merajah/repos?per_page=100&sort=updated`,
    { next: { revalidate: 3600 } }
  );

  if (!res.ok) return [];

  const repos: Project[] = await res.json();

  return repos
    .filter((repo) => !repo.name.includes("fork"))
    .slice(0, 12); // batasi biar ringan
}
export async function getGithubProfile() {
  const res = await fetch(
    "https://api.github.com/users/Dwi-Merajah",
    { next: { revalidate: 86400 } }
  );

  if (!res.ok) return null;
  return res.json();
}

export function calculateExperience(createdAt: string): string {
  const created = new Date(createdAt);
  const now = new Date();

  let years = now.getFullYear() - created.getFullYear();
  const m = now.getMonth() - created.getMonth();

  if (m < 0 || (m === 0 && now.getDate() < created.getDate())) {
    years--;
  }

  return `${Math.max(years, 0)}+ yrs`;
}