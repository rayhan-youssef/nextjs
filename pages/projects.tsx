import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';

export default function Projects() {
  return (
    <>
      <Head>
        <title>Projects | My Portfolio</title>
      </Head>
      <main style={{ padding: '2rem', maxWidth: 1000, margin: '0 auto' }}>
        <h1>Projects</h1>

        <section style={{ display: 'grid', gap: '2rem', marginTop: '1.5rem' }}>
          <article>
            <h2>My Work</h2>
            <Image
              src="/work.PNG"
              alt="Screenshot of my work"
              width={600}
              height={350}
              style={{ borderRadius: '8px' }}
            />
            <p>A short description of the work I have done, showcasing my full-stack skills.</p>
          </article>
        </section>

        <p style={{ marginTop: '2rem' }}>
          <Link href="/">Back to home</Link>
        </p>
      </main>
    </>
  );
}

