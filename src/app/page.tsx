import Link from "next/link";

export default function Home() {
  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-8 row-start-2 items-center">
        <h1 className="text-4xl font-bold">Maq Hub - Centro de Ajuda</h1>
        <p className="text-lg">Bem-vindo ao centro de ajuda. Selecione seu setor para começar.</p>
        <div className="flex gap-4">
          <Link href="/sectors/ti" className="bg-blue-500 text-white px-4 py-2 rounded">TI</Link>
          <Link href="/sectors/manutencao" className="bg-green-500 text-white px-4 py-2 rounded">Manutenção</Link>
          <Link href="/sectors/producao" className="bg-red-500 text-white px-4 py-2 rounded">Produção</Link>
        </div>
      </main>
    </div>
  );
}