import Link from 'next/link';

export default function HomePage() {
  return <main className="mx-auto max-w-4xl px-6 py-20">
    <h1 className="text-5xl font-bold">FiscalBR</h1>
    <p className="mt-6 text-xl">Ferramentas Rust para documentos fiscais brasileiros.</p>
    <p className="mt-4">Gere e leia documentos, assine XML e integre serviços conforme os recursos de cada pacote. A cobertura e a maturidade variam por documento e provedor.</p>
    <nav className="mt-8 flex gap-6"><Link href="/docs">Documentação</Link><a href="https://docs.rs/fiscalbr">API Rust</a><a href="https://github.com/gladson/fiscal-rs">Código-fonte</a></nav>
  </main>;
}
