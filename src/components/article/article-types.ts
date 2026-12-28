export interface ArticleItem {
  title?: string;
  description?: string;
  label?: string;
  value?: string;
  detail?: string;
  question?: string;
  answer?: string;
}

export interface ArticleTable {
  columns?: string[];
  rows?: string[][];
}

export type ArticleElementType = 'table' | 'checklist' | 'quote' | 'notice' | 'timeline' | 'process' | 'risk' | 'faq' | 'glossary' | 'facts';

export interface ArticleElement {
  type: ArticleElementType;
  id?: string;
  description?: string;
  text?: string;
  quote?: string;
  attribution?: string;
  table?: ArticleTable;
  items?: ArticleItem[];
}

export interface ArticleSubsection {
  title: string;
  paragraphs?: string[];
  elements?: ArticleElement[];
}

export type ArticleSectionType = 'article-content-section' | 'article-definition-section' | 'article-facts-section' | 'article-process-section' | 'article-requirements-section' | 'article-risk-section' | 'article-faq-section';

export interface ArticleBlock {
  type?: string;
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  image?: { src: string; alt: string; width: number; height: number };
  text?: string;
  quote?: string;
  attribution?: string;
  term?: string;
  definition?: string;
  alternateName?: string;
  paragraphs?: string[];
  items?: ArticleItem[];
  table?: ArticleTable;
  href?: string;
  elements?: ArticleElement[];
  subsections?: ArticleSubsection[];
}
