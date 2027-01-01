'use client';

import { create } from '@orama/orama';
import { useDocsSearch } from 'fumadocs-core/search/client';
import { SearchDialog, SearchDialogOverlay, SearchDialogContent, SearchDialogHeader, SearchDialogIcon, SearchDialogInput, SearchDialogClose, SearchDialogList } from 'fumadocs-ui/components/dialog/search';

export function Busca({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const { search, setSearch, query } = useDocsSearch({
    type: 'static',
    from: `${process.env.NEXT_PUBLIC_BASE_PATH || ''}/api/search`,
    initOrama: () => create({ schema: { _: 'string' }, language: 'portuguese' }),
  });
  return <SearchDialog open={open} onOpenChange={onOpenChange} search={search} onSearchChange={setSearch} isLoading={query.isLoading}>
    <SearchDialogOverlay />
    <SearchDialogContent><SearchDialogHeader><SearchDialogIcon /><SearchDialogInput placeholder="Buscar na documentação" /><SearchDialogClose /></SearchDialogHeader>
      <SearchDialogList items={query.data === 'empty' ? null : query.data} />
    </SearchDialogContent>
  </SearchDialog>;
}
