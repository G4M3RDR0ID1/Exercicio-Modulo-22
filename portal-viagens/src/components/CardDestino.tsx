import Link from "next/link";
import styles from "@/styles/CardDestino.module.css";
import Image from "next/image";

export default function CardDestino({ destino }: { destino: any }) {
  return (
    <div className={styles.card}>
      <Image src={destino.imagem} alt={destino.nome} width={300} height={200} />
      <h3>{destino.nome}</h3>
      <Link href={`/destinos/${destino.id}`}>Ver detalhes</Link>
    </div>
  );
}
