interface Destino {
  id: string;
  nome: string;
  imagem: string;
  descricao: string;
}

const destinos: Destino[] = [
  { id: "1", nome: "Paris", imagem: "/paris.jpg", descricao: "Cidade luz e romance." },
  { id: "2", nome: "Rio de Janeiro", imagem: "/rio.jpg", descricao: "Praias e alegria." },
  { id: "3", nome: "Tóquio", imagem: "/tokyo.jpg", descricao: "Tecnologia e tradição." },
  { id: "4", nome: "Nova York", imagem: "/ny.jpg", descricao: "A cidade que nunca dorme." },
];

export default function DestinoPage({ params }: { params: { id: string } }) {
  const destino = destinos.find(d => d.id === params.id);

  if (!destino) return <p>Destino não encontrado</p>;

  return (
    <div>
      <h2>{destino.nome}</h2>
      <img src={destino.imagem} alt={destino.nome} width="400" />
      <p>{destino.descricao}</p>
    </div>
  );
}
