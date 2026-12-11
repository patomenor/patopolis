# @patomenor/patopolis

UI kit em React com [daisyUI 5](https://daisyui.com) e [Tailwind CSS 4](https://tailwindcss.com).

Veja todos os componentes em **https://patopolis.patomenor.net**.

## Instalação

```bash
npm install @patomenor/patopolis react-icons
```

`react` e `react-dom` (18 ou superior) são dependências peer.

## Uso

Importe o CSS uma vez, na entrada da aplicação, e use os componentes:

```tsx
import '@patomenor/patopolis/style.css';
import { BannerHero, Button, Footer } from '@patomenor/patopolis';

export const App = () => (
  <>
    <BannerHero
      title="Olá"
      description="Feito com Patopolis."
      actions={[{ label: 'Começar', href: '/start' }]}
    />
    <Button color="primary" label="Clique aqui" />
    <Footer socials={[{ icon: 'github', href: 'https://github.com/patomenor', label: 'GitHub' }]} />
  </>
);
```

O `style.css` já inclui o Tailwind e o daisyUI compilados, então o projeto não precisa ter Tailwind instalado.

### Temas

Os componentes seguem o tema do daisyUI. Há tema claro (padrão) e escuro (aplicado automaticamente quando o sistema prefere escuro). Para fixar um tema:

```html
<html data-theme="dark">
```

## Desenvolvimento

```bash
bun install
bun run storybook        # Storybook em http://localhost:6006
bun run typecheck
bun run build            # gera dist/ (ESM, CJS, tipos e style.css)
bun run preview          # build do Storybook servido pelo wrangler dev
```

## Publicação

Publicado pelo GitHub Actions (`.github/workflows/publish.yml`) quando uma tag `v*` é enviada:

```bash
npm version minor        # atualiza package.json, cria commit e tag
git push --follow-tags
```

## Licença

[MIT](./LICENSE)
