import Head from 'next/head';
import Link from 'next/link';

export default function About() {
  return (
    <>
      <Head>
        <title>About | My Portfolio</title>
      </Head>
      <main style={{ padding: '2rem', maxWidth: 800, margin: '0 auto' }}>
        <h1>About Me</h1>
        <p>I'm a developer who enjoys working with React, TypeScript, and Next.js.</p>
        <p>
          <Link href="/">Back to home</Link>
        </p>
      </main>
    </>
  );
}

