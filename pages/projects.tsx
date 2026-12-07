import Head from "next/head";
import Projects from "@/components/Projects";

const ProjectsPage = () => {
  return (
    <>
      <Head>
        <title>Projects — Kajal Rekha</title>
        <meta
          name="description"
          content="Explore full-stack, SaaS, eCommerce, and AI web applications built by Kajal Rekha."
        />
      </Head>
      <main className="pt-16">
        <Projects />
      </main>
    </>
  );
};

export default ProjectsPage;
