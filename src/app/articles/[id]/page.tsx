interface ArticlePageProps {
  params: { id: string };
}

export default function ArticlePage({ params }: ArticlePageProps) {
  const id = params.id;

  // Mock article
  const article = {
    title: 'Como configurar o sistema',
    content: `
      <h2>Introdução</h2>
      <p>Este artigo explica como configurar o sistema.</p>
      <img src="/placeholder.jpg" alt="Imagem" />
      <h2>Passo 1</h2>
      <p>Faça isso e aquilo.</p>
      <h2>Passo 2</h2>
      <p>Depois faça isso.</p>
    `,
    toc: [
      { id: 'intro', title: 'Introdução' },
      { id: 'step1', title: 'Passo 1' },
      { id: 'step2', title: 'Passo 2' },
    ]
  };

  return (
    <div className="container mx-auto p-8 flex">
      <aside className="w-1/4 pr-8">
        <h3 className="text-lg font-semibold mb-4">Índice</h3>
        <ul className="space-y-2">
          {article.toc.map(item => (
            <li key={item.id}>
              <a href={`#${item.id}`} className="text-blue-600 hover:underline">{item.title}</a>
            </li>
          ))}
        </ul>
      </aside>
      <main className="w-3/4">
        <h1 className="text-3xl font-bold mb-8">{article.title}</h1>
        <div dangerouslySetInnerHTML={{ __html: article.content }} />
      </main>
    </div>
  );
}