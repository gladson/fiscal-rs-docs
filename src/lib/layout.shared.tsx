import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import Image from 'next/image';

export const gitConfig = {
  user: 'gladson',
  repo: 'fiscal-rs-docs',
  branch: 'main',
};

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <>
          <Image src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/logo.png`} alt="FiscalBR" width={24} height={24} />
          FiscalBR
        </>
      ),
    },
    links: [
      {
        text: 'Docs',
        url: '/docs',
        active: 'nested-url',
      },
      {
        text: 'API Reference',
        url: 'https://docs.rs/fiscalbr',
        external: true,
      },
      {
        text: 'crates.io',
        url: 'https://crates.io/crates/fiscalbr',
        external: true,
      },
    ],
    githubUrl: `https://github.com/gladson/fiscal-rs`,
  };
}
