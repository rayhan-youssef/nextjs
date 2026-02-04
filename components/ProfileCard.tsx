import Image from 'next/image';
import styles from '../styles/ProfileCard.module.css';

export default function ProfileCard() {
  return (
    <section className={styles.card}>
      <Image
        src="/pic.jpg"
        alt="Profile picture of Rayhan"
        width={160}
        height={160}
        className={styles.avatar}
      />
    </section>
  );
}

