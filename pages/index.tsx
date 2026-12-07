import type { GetStaticProps } from "next";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Github, {
  DEFAULT_GITHUB_STATS,
  type GithubStatsData,
} from "@/components/Github";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";

type HomePageProps = {
  githubStats: GithubStatsData;
};

const HomePage = ({ githubStats }: HomePageProps) => {
  return (
    <div className="overflow-x-clip">
      <Hero />
      <main>
        <Projects />
        <Skills />
        <About />
        <Experience />
        <Github stats={githubStats} />
        <Contact />
      </main>
    </div>
  );
};

export const getStaticProps: GetStaticProps<HomePageProps> = async () => {
  const stats: GithubStatsData = { ...DEFAULT_GITHUB_STATS };

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch("https://api.github.com/users/kajal-rekha", {
        headers: { Accept: "application/vnd.github+json" },
        signal: AbortSignal.timeout(4000),
      }),
      fetch(
        "https://api.github.com/users/kajal-rekha/repos?per_page=100&type=owner",
        {
          headers: { Accept: "application/vnd.github+json" },
          signal: AbortSignal.timeout(4000),
        },
      ),
    ]);

    if (userRes.ok) {
      const userData = (await userRes.json()) as { public_repos?: number };
      if (typeof userData.public_repos === "number") {
        stats.publicRepos = userData.public_repos;
      }
    }

    if (reposRes.ok) {
      const repos = (await reposRes.json()) as Array<{
        stargazers_count?: number;
      }>;
      if (Array.isArray(repos)) {
        const starSum = repos.reduce(
          (sum, repo) => sum + (repo.stargazers_count ?? 0),
          0,
        );
        if (starSum > 0) {
          stats.totalStars = Math.max(starSum, DEFAULT_GITHUB_STATS.totalStars);
        }
      }
    }
  } catch {
    // Fall back gracefully to default stats when offline or rate-limited
  }

  return {
    props: { githubStats: stats },
    revalidate: 3600,
  };
};

export default HomePage;
