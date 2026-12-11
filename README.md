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

### Projetos com Tailwind 4 (Astro, Vite)

Se o projeto já usa Tailwind 4, importe o tema em vez do `style.css`. Assim o Tailwind do projeto gera as classes dos componentes e as das próprias páginas num CSS só:

```css
@import "tailwindcss";
@import "@patomenor/patopolis/theme.css";
```

O tema traz o daisyUI, as cores, os raios e a fonte (Inter) do site da pato menor, e a variante `dark:` ligada ao tema do daisyUI. Carregue a Inter no projeto (por exemplo `@fontsource/inter`, pesos 400, 500 e 600).

### Layout e tipografia

Espaçamento e tipografia seguem o site da pato menor e ficam disponíveis para as páginas:

| Token | Uso |
| --- | --- |
| `CONTAINER` | `mx-auto max-w-2xl px-4 sm:px-6 lg:max-w-7xl lg:px-8` |
| `SECTION` | `py-16 sm:py-20` |
| `TEXT.display` / `TEXT.heading` / `TEXT.title` | títulos h1, h2 e h3 (`font-medium tracking-tight`) |
| `TEXT.lead` / `TEXT.body` / `TEXT.muted` | textos de apoio em `base-content/70` |
| `ACTION` | botão principal no tamanho do site |

`Section` e `Container` aplicam esses espaçamentos.

### Tema claro/escuro sem hidratação

`ThemeToggle` e `ThemeSwitcher` funcionam em páginas renderizadas no servidor. Coloque o script do tema no `<head>`:

```astro
---
import { THEME_SCRIPT } from '@patomenor/patopolis';
---
<script is:inline set:html={THEME_SCRIPT} />
```

### Layouts

- `SiteShell`: cabeçalho (`SiteHeader`), conteúdo e rodapé em colunas, usado pelo site.
- `StatusShell`: página de status (`StatusOverall`, `StatusServices`, `IncidentHistory`).
- `BlogShell`: blog com menu enxuto, coluna de leitura e rodapé.

Em Astro, o `<html>`/`<head>` ficam no layout `.astro` e o shell vai no `<body>`, com `<slot />` dentro. Componentes interativos (`TechSection`, `TechGrid`) precisam de `client:visible`; o resto funciona sem JavaScript.

### Instalação direto do GitHub

Enquanto o pacote não está no npm, instale pelo repositório (o script `prepare` faz o build):

```bash
npm install github:patomenor/patopolis
```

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
