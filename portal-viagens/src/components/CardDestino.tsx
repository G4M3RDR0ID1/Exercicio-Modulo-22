import Link from "next/link";
import styles from "@/styles/CardDestino.module.css";

export default function CardDestino({ destino }: { destino: any }) {
  return (
    <div className={styles.card}>
      <img src={destino.imagem} alt={destino.nome} />
      <h3>{destino.nome}</h3>
      <Link href={`/destinos/${destino.id}`} className={styles.button}>
        Ver detalhes
      </Link>
    </div>
  );
}
