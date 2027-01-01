import { getLLMText, source } from '@/lib/source';
export const dynamic = 'force-static';
export async function GET() {
  const page = source.getPage([]);
  if (!page) throw new Error('Página inicial da documentação ausente');
  return new Response(await getLLMText(page), { headers: { 'Content-Type': 'text/markdown' } });
}
