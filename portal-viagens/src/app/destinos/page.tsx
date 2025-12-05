import CardDestino from "@/components/CardDestino";
import styles from "@/styles/Destinos.module.css";


const destinos = [
  { id: "1", nome: "Paris", imagem: "/paris.jpg", descricao: "Cidade luz e romance." },
  { id: "2", nome: "Rio de Janeiro", imagem: "/rio.jpg", descricao: "Praias e alegria." },
  { id: "3", nome: "Tóquio", imagem: "/tokyo.jpg", descricao: "Tecnologia e tradição." },
  { id: "4", nome: "Nova York", imagem: "/ny.jpg", descricao: "A cidade que nunca dorme." },
];


export default function DestinosPage() {
  return (
    <div>
      <h2>Destinos Turísticos</h2>
      <div className={styles.grid}>
        {destinos.map(destino => (
          <CardDestino key={destino.id} destino={destino} />
        ))}
      </div>
    </div>
  );
}
