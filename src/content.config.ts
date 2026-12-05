import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';
import { CATEGORY_NAMES, FORMAT_KEYS, SITE_NAME } from './config/site';
import { TAG_KEYS } from './config/tags';

// Pola artykułu. Błędnie wypełnione pole zatrzymuje publikację z czytelnym komunikatem,
// zamiast wpuścić błąd na stronę. Wzór artykułu: szablony/artykul.md
const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string().min(10, 'Tytuł jest za krótki.'),
    seoTitle: z.string().max(65, 'Tytuł dla Google: maks. 65 znaków.').optional(), // krótszy tytuł do Google (opcjonalny)
    description: z.string().min(50, 'Opis jest za krótki (min. 50 znaków).').max(170, 'Opis jest za długi — Google utnie go po ok. 160 znakach.'),
    category: z.enum(CATEGORY_NAMES),
    format: z.enum(FORMAT_KEYS).default('analiza'),
    tags: z.array(z.enum(TAG_KEYS)).max(5, 'Maksymalnie 5 tematów.').default([]),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    draft: z.boolean().default(false),
    featured: z.boolean().default(false),
    readTime: z.string().optional(), // puste = liczone automatycznie
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    // Kluczowa liczba na kafelku (np. "-13%"), tylko sprawdzona w źródle. Ujemna = linia wykresu wybija się w dół.
    keyNumber: z.string().max(10, 'Kluczowa liczba: maks. 10 znaków.').optional(),
    keyNumberLabel: z.string().max(32, 'Podpis liczby: maks. 32 znaki.').optional(), // np. "w 9 godzin"
    author: z.string().default(`Redakcja ${SITE_NAME}`),
    // xPosts: wewnętrzne propozycje wpisów do X — NIE są wyświetlane na stronie.
    xPosts: z.array(z.string()).default([]),
    sources: z.array(z.url('Źródło musi być pełnym adresem URL (https://...).')).default([]),
  }),
});
export const collections = { articles };
