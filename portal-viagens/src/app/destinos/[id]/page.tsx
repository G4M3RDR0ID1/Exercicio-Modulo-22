import { destinos } from "@/data/destinos";

export default async function DestinoPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const destino = destinos.find(d => d.id === id.toLowerCase());

  if (!destino) {
    return <p>Destino não encontrado</p>;
  }

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h2>{destino.nome}</h2>
      <img
        src={destino.imagem}
        alt={destino.nome}
        style={{ width: "100%", maxWidth: "600px", borderRadius: "8px" }}
      />
      <p style={{ marginTop: "20px", fontSize: "1.1rem", color: "#555" }}>
        {destino.descricao}
      </p>
    </div>
  );
}
