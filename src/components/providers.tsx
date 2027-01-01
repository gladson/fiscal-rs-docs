'use client';
import { RootProvider } from 'fumadocs-ui/provider/next';
import { Busca } from './search';
import type { ReactNode } from 'react';

export function Providers({ children }: { children: ReactNode }) {
  return <RootProvider i18n={{ locale: "pt-BR", translations: { search: "Buscar na documentação", searchNoResult: "Nenhum resultado", toc: "Nesta página", tocNoHeadings: "Sem seções", lastUpdate: "Atualizado", chooseLanguage: "Escolher idioma", nextPage: "Próxima página", previousPage: "Página anterior", chooseTheme: "Escolher tema", editOnGithub: "Editar no GitHub" } }} search={{ SearchDialog: Busca }}>{children}</RootProvider>;
}
