import TablaComparativa from "@/components/TablaComparativa";
import { AVISO_PRECIOS, type Herramienta } from "@/lib/herramientas";

export default function PaginaEspecialidad({
  titulo,
  intro,
  lista,
}: {
  titulo: string;
  intro: string;
  lista: Herramienta[];
}) {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight text-primary">{titulo}</h1>
      <p className="mt-3 max-w-3xl leading-relaxed text-neutral-600">{intro}</p>
      <div className="mt-6">
        <TablaComparativa lista={lista} />
      </div>
      <p className="mt-4 text-xs leading-relaxed text-neutral-500">{AVISO_PRECIOS}</p>
    </div>
  );
}
