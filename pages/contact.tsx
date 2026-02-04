import Head from 'next/head';
import Link from 'next/link';

export default function Contact() {
  return (
    <>
      <Head>
        <title>Contact | My Portfolio</title>
      </Head>
      <main style={{ padding: '2rem', maxWidth: 800, margin: '0 auto' }}>
        <h1>Contact</h1>
        <p>Email: rayhan@gmail.com</p>
        <p>LinkedIn: linkedin.com/in/rayhan-youssef</p>
        <p>
          <Link href="/">Back to home</Link>
        </p>
      </main>
    </>
  );
}

