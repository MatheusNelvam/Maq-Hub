export default function AdminPage() {
  // Mock pending articles
  const pendingArticles = [
    { id: 3, title: 'Novo artigo em revisão', sector: 'TI', author: 'João Silva' },
    { id: 4, title: 'Atualização do sistema', sector: 'Manutenção', author: 'Maria Santos' },
  ];

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-3xl font-bold mb-8">Painel de Administração</h1>
      <h2 className="text-2xl font-semibold mb-4">Artigos Pendentes de Aprovação</h2>
      <ul className="space-y-4">
        {pendingArticles.map(article => (
          <li key={article.id} className="border p-4 rounded flex justify-between items-center">
            <div>
              <h3 className="font-semibold">{article.title}</h3>
              <p>Setor: {article.sector} | Autor: {article.author}</p>
            </div>
            <div className="space-x-2">
              <button className="bg-green-500 text-white px-4 py-2 rounded">Aprovar</button>
              <button className="bg-red-500 text-white px-4 py-2 rounded">Rejeitar</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}