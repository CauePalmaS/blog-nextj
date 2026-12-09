
import artigosData from "../data/artigos.json";
import slugify from "slugify";

export interface Artigo {
  title: string;
  author: string;
  date: string;
  description: string;
  content: string;
}

export function getArtigos() {
  return artigosData.map((artigo) => ({
    ...artigo,
    slug: slugify(artigo.title, {
      lower: true,
      strict: true,
    }),
  }));
}

export function getArtigo(slug: string) {
  return getArtigos().find((artigo) => artigo.slug === slug);
}
