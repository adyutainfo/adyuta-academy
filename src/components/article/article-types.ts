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

export interface ArticleBlock {
  type?: string;
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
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
}
