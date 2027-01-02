# Documentação FiscalBR

Site de documentação da biblioteca [FiscalBR](https://github.com/gladson/fiscal-rs), com Next.js, Fumadocs e conteúdo MDX em `content/docs`. A matriz informa as versões dos pacotes publicados e o MSRV Rust 1.88.

Para desenvolver, use Node.js 20.9 ou superior e Bun. Instale com `bun install --frozen-lockfile`, execute `bun run dev` e valide com `bun run types:check` e `bun run build`. O build estático é gravado em `out/`.

A hospedagem oficial é o [GitHub Pages](https://gladson.github.io/fiscal-rs-docs/). Para reproduzir a exportação publicada e verificá-la localmente, execute:

```bash
NEXT_PUBLIC_BASE_PATH=/fiscal-rs-docs NEXT_PUBLIC_SITE_URL=https://gladson.github.io bun run build
NEXT_PUBLIC_BASE_PATH=/fiscal-rs-docs bun run check:export
```

A publicação pelo workflow é exclusivamente manual; sua configuração exige autorização administrativa separada. Consulte a licença e os avisos de proveniência dos respectivos projetos.

Este repositório de documentação é distribuído sob a [licença MIT](./LICENSE). A biblioteca é um projeto separado; consulte sua licença e os avisos de proveniência no repositório do produto. Contribuições seguem [CONTRIBUTING.md](./CONTRIBUTING.md), [código de conduta](./CODE_OF_CONDUCT.md) e [política de segurança](./SECURITY.md).
