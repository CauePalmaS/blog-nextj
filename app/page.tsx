import Link from "next/link";
import { getArtigos } from "../lib/artigos";

export default function Home() {
  const artigos = getArtigos();

  return (
    <main className="container">
      <header className="header">
        <h1>Meu Blog</h1>
        <p>Artigos sobre tecnologia e programação.</p>
      </header>

      <section className="artigos">
        <h2>Últimos artigos</h2>

        <div className="lista-artigos">
          {artigos.map((artigo) => (
            <article className="card" key={artigo.slug}>
              <h3>{artigo.title}</h3>

              <p>{artigo.description}</p>

              <small>
                Por {artigo.author} | {artigo.date}
              </small>

              <Link href={`/artigos/${artigo.slug}`}>
                Ler artigo →
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
