
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArtigo, getArtigos } from "../../../lib/artigos";

// Gera as rotas durante a build
export function generateStaticParams() {
  const artigos = getArtigos();

  return artigos.map((artigo) => ({
    slug: artigo.slug,
  }));
}

// Gera metadados específicos para cada artigo
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const artigo = getArtigo(slug);

  if (!artigo) {
    return {
      title: "Artigo não encontrado",
      description: "O artigo solicitado não foi encontrado.",
    };
  }

  return {
    title: `${artigo.title} | Meu Blog`,
    description: artigo.description,
  };
}

// Página dinâmica do artigo
export default async function ArtigoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const artigo = getArtigo(slug);

  if (!artigo) {
    notFound();
  }

  return (
    <main className="container">
      <article className="artigo-completo">
        <Link href="/">← Voltar para o início</Link>

        <h1>{artigo.title}</h1>

        <div className="informacoes">
          <span>Autor: {artigo.author}</span>
          <span>Publicado em: {artigo.date}</span>
        </div>

        <p className="conteudo">
          {artigo.content}
        </p>
      </article>
    </main>
  );
}
