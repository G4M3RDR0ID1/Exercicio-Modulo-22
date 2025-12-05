import Link from "next/link";
import styles from "@/styles/Home.module.css";

export default function HomePage() {
  return (
    <div className={styles.container}>
      <h1>🌍 Bem-vindo ao Portal de Viagens</h1>
      <p>Descubra destinos incríveis pelo mundo!</p>
      <Link href="/destinos">Ver destinos</Link>
    </div>
  );
}
