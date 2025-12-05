import CardDestino from "@/components/CardDestino";
import { destinos } from "@/data/destinos";

export default function DestinosPage() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px" }}>
      {destinos.map(destino => (
        <CardDestino key={destino.id} destino={destino} />
      ))}
    </div>
  );
}
