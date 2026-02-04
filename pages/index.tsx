import Head from 'next/head';
import Hero from '../components/Hero';
import ProfileCard from '../components/ProfileCard';

export default function Home() {
  return (
    <>
      <Head>
        <title>My Portfolio</title>
      </Head>
      <main>
        <Hero
          title="Hi, I'm Rayhan"
          subtitle="Full-stack developer passionate about building robust, modern web experiences."
        />
        <ProfileCard />
      </main>
    </>
  );
}

