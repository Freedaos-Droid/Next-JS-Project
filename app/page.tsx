import styles from "./page.module.css";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <h1 className={styles.title}>Welcome to my portfolio</h1>
      <Image src="/profile.jpg" alt="My Profile Picture" width={200} height={200} />
    </div>
  );
}
