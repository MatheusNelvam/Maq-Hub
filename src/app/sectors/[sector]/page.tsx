import Link from "next/link";

interface SectorPageProps {
  params: { sector: string };
}

export default function SectorPage({ params }: SectorPageProps) {
  const sector = params.sector;
  const sectorName = sector === 'ti' ? 'TI' : sector === 'manutencao' ? 'Manutenção' : 'Produção';

  // Mock articles
  const articles = [
    { id: 1, title: 'Como configurar o sistema', status: 'published' },
    { id: 2, title: 'Manutenção preventiva', status: 'published' },
    { id: 3, title: 'Novo artigo em revisão', status: 'pending' },
  ];

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-3xl font-bold mb-8">Setor {sectorName}</h1>
      <div className="mb-8">
        <Link href="/create" className="bg-blue-500 text-white px-4 py-2 rounded">Criar Novo Artigo</Link>
      </div>
      <h2 className="text-2xl font-semibold mb-4">Artigos</h2>
      <ul className="space-y-4">
        {articles.map(article => (
          <li key={article.id} className="border p-4 rounded">
            <Link href={`/articles/${article.id}`} className="text-blue-600 hover:underline">
              {article.title}
            </Link>
            {article.status === 'pending' && <span className="text-yellow-600 ml-2">(Pendente Aprovação)</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}