# Design system da Seiva

Guia visual do site [getseiva.vercel.app](https://getseiva.vercel.app). Ele descreve o que está no código. Se um valor mudar no código, atualize aqui também.

**Base:** Next.js (exportação estática), JavaScript, Tailwind 3 e shadcn/ui (estilo `new-york`), ícones `lucide-react`.

**Onde cada coisa fica**

| O quê | Arquivo |
| --- | --- |
| Cores e fontes | `tailwind.config.js` |
| Variáveis do shadcn/ui e classes de layout | `src/index.css` |
| Todo o texto do site | `src/content.js` |
| Uma seção por arquivo | `src/components/` |
| Componentes do shadcn/ui | `src/components/ui/` |

## 1. Princípios

- **Claro e calmo.** Fundo creme, cards brancos, azul só para o que se clica ou se quer destacar.
- **Linhas finas em vez de sombras.** A página é organizada por uma moldura central e divisórias de 1 px.
- **Sem granulado** nos degradês.
- **Honestidade.** Todo número de exemplo vem com a indicação de que é fictício.

## 2. Cores

| Classe Tailwind | Hex | Uso |
| --- | --- | --- |
| `bg` | `#F6F4EE` | Fundo da página |
| `ink` | `#1B2A33` | Texto principal |
| `mute` | `#5A6B75` | Texto secundário e segunda parte dos títulos |
| `action` | `#2F6DB5` | Botões, links, foco e item ativo |
| `actionDark` | `#245A98` | Texto azul sobre fundo `soft` |
| `brand` | `#4890D6` | Azul da marca |
| `soft` | `#E8F0FA` | Fundo azul suave |
| `line` | `#D5DCE2` | Bordas e divisórias |
| `deep` | `#0F2A2E` | Tom escuro, usado nas sombras |

Os componentes do shadcn/ui usam as mesmas cores pelas variáveis HSL em `src/index.css` (`--primary` é o `action`, `--background` é o `bg`, `--border` é o `line`).

### Selos de situação

Fundo claro com texto escuro da mesma família. A cor nunca é a única pista: o selo sempre traz o nome.

| Situação | Fundo | Texto |
| --- | --- | --- |
| Sucesso | `#DDF0E0` | `#1E5B2C` |
| Em andamento / Recorrer | `soft` | `actionDark` |
| Pendente / Falta documento | `#FBEBD0` | `#7A4B00` |
| Negado | `#FBE1DE` | `#8F1D14` |
| Revisão médica | `#ECE7F8` | `#4B3A8C` |

Aviso de simulação ou estimativa: fundo `#FBEBD0`, texto `#5C3900`, borda `#B7791F` a 40%.

### Degradês

- **Topo (janela do produto):** `linear-gradient(160deg, #E8F0FA 0%, #BBD7F3 55%, #76ACE1 100%)`
- **Azul suave (`.fundo-azul`):** `linear-gradient(150deg, #D6E6F7, #F1F6FC 55%, #BFD8F2)`. Usado no painel da etapa 1. Para um novo painel azul, use esta classe.
- **Azul e verde (`.fundo-azul-verde`):** `linear-gradient(150deg, #C9DEF5, #EAF2FB 50%, #D9ECDD)`. Usado no painel da etapa 2 e no lado do resultado da calculadora.
- **Painéis do "Como funciona"** (um por etapa, a 150°): ver `FUNDOS` em `src/components/Journey.jsx`. São azuis claros com toques de verde (`#D9ECDD`) e areia (`#F4EBDA`).

### Modo escuro

O botão no menu (`mode-toggle.jsx`, sol no claro e meia lua no escuro) oferece **Claro**, **Escuro** e **Sistema**. O padrão é Sistema, que segue o aparelho do visitante. A escolha fica no navegador (`next-themes`, sem cookie).

No escuro, o fundo é quase preto e a árvore do logo fica branca (`public/logo-branco.svg`). As classes (`bg-bg`, `text-ink`, `bg-soft` etc.) mudam sozinhas pelas variáveis `--c-*` em `src/index.css`.

| Classe | Claro | Escuro |
| --- | --- | --- |
| `bg` | `#F6F4EE` | `#0F0F0F` |
| `card` | `#FFFFFF` | `#151515` |
| `ink` | `#1B2A33` | `#EDEAE0` |
| `mute` | `#5A6B75` | `#9A958A` |
| `line` | `#D5DCE2` | `#222222` |
| `soft` | `#E8F0FA` | `#16222F` |
| `action` (texto e ícones) | `#2F6DB5` | `#74AEEA` |

- O fundo dos botões principais continua `#2F6DB5` com texto branco.
- Use `bg-card` no lugar de `bg-white`, e a classe `dark:` nos selos com cor fixa.
- **Os painéis com degradê (`.fundo-*`) ficam claros nos dois temas**, com tudo o que está dentro deles: tabelas, gráfico, textos, desenhos e logo azul. As classes `dark:` não valem ali. Menus que abrem a partir deles seguem o tema da página.

## 3. Tipografia

Fonte única: **Inter** (com `system-ui` de reserva).

| Papel | Tamanho | Peso | Ajustes |
| --- | --- | --- | --- |
| Título de seção (`.h-section`) | 32 a 52 px, fluido | 500 | entrelinha 1,1; espaçamento -0,025em; até 24 caracteres por linha |
| Título de card do "Como funciona" | 26 px, 30 px a partir de `md` | 500 | entrelinha 1,15; -0,02em |
| Título de card comum | 20 px | 500 | |
| Corpo | 17 px, 18 px a partir de `md` | 400 | entrelinha 1,6 |
| Legenda | 13 a 14 px | 400 | cor `mute` |
| Rótulo de etapa | 12 a 13 px | 500 | maiúsculas, espaçado |
| Tabela | 11 px no celular, 13 a 15 px acima | 400 | números com `tabular-nums` |

**Título em duas cores:** a primeira frase em `ink`, a segunda em `mute`. Use o componente `Titulo`.

## 4. Layout

- **Moldura (`.moldura`):** as linhas laterais (a partir de `lg`) ficam na metade do caminho entre 1200 px e a borda da janela: largura = (janela + 1200 px) ÷ 2. Em 1440 px de janela, 1320 px. Tamanhos de letra e limites de largura de texto não mudam.
- **Conteúdo (`.container-s`):** mesma largura da moldura (a relação entre as linhas e o conteúdo não mudou), com margem interna de 20 px (48 px a partir de `md`).
- **Seção (`.secao`):** linha no topo e respiro vertical de 64 px (96 px a partir de `md`).
- **Menu:** fixo, 64 px de altura, fundo `bg` a 90% com desfoque.
- **Larguras de referência:** `md` 768 px, `lg` 1024 px, `xl` 1280 px.

## 5. Formas e sombras

**Cantos retos em tudo:** botões, cards, campos, menus, selos, caixas de seleção e ilustrações são quadrados ou retângulos. A regra está em `src/index.css` (`border-radius: 0 !important`), então as classes `rounded-*` que vêm do shadcn/ui não têm efeito. Nos desenhos em SVG, use `<rect>` sem `rx`.

**Exceção:** os três botões no canto superior esquerdo das janelas são redondos, como no Safari: vermelho `#FF5F57`, amarelo `#FEBC2E` e verde `#28C840`, nos dois temas. Em HTML use a classe `.bolinha`; em SVG, `<circle>`.

Também ficam como são o logo e as formas dentro dos ícones.

Sombras são exceção: a janela do topo (`0 30px 60px -30px rgba(15,42,46,.45)`) e a borda de cima dos cards empilhados (`0 -18px 36px -26px rgba(15,42,46,.4)`). Os demais cards usam só a borda.

## 6. Componentes

Use o que já existe em `src/components/ui/` antes de criar outro.

- **Botão principal:** `CtaButton` (em `shared.jsx`). Abre o WhatsApp. É o único contato do site.
- **Botões secundários:** `Button` com `variant="outline"` ou `"ghost"`.
- **Card:** `Card` com `shadow-none`.
- **Cards de recurso:** ícone de 32 px, traço 1,5, cor `action`; título de 20 px; texto em `mute`.
- **Perguntas:** `Accordion` sem quadro, só com linhas entre os itens; a primeira começa aberta.
- **Tabelas:** `Table`. Para filtro, ordenação e páginas, TanStack Table (ver `TabelaRecursos.jsx`).
- **Lista longa com rolagem:** classes `scroll-fade scroll-fade-24`, para as bordas esmaecerem.
- **Calculadora:** card dividido em dois; campos sobre branco à esquerda, resultado sobre `.fundo-azul-verde` à direita (embaixo no celular), sempre com o aviso de estimativa.
- **Gráfico:** `chart.jsx` (Recharts). "Sem a Seiva" em `#8A96A0`, "Com a Seiva" em `action`.

### Cards empilhados ("Como funciona")

- Vão de uma linha lateral à outra da moldura.
- Os quatro têm a mesma altura, a do maior conteúdo (cerca de 520 px no computador).
- Cada card gruda abaixo do menu, e o seguinte sobe e o cobre, deixando à mostra uma faixa de 48 px com o número e o nome. Em tela baixa a faixa encolhe.
- A partir de `xl`, uma lista de etapas fica fixa à esquerda (220 px) e leva ao card ao clicar.
- Cada card: texto à esquerda (2/5) e painel com degradê à direita (3/5). Abaixo de `lg`, um embaixo do outro.

## 7. Movimento

- **Entrada ao rolar:** `Reveal`, sobe 16 px e aparece em 0,6 s.
- **Ilustrações:** classes `art-grow`, `art-rise`, `art-pulse` e `art-draw`.
- **Rolagem suave** nos links internos.
- Com `prefers-reduced-motion`, as animações e a rolagem suave são desligadas.

## 8. Acessibilidade

- Foco visível: contorno de 3 px em `action` (em fundo escuro, `#BBD7F3`).
- Link "Ir para o conteúdo" antes do menu.
- Botões só com ícone têm nome para leitor de tela.
- Áreas com rolagem podem receber foco pelo teclado.

## 9. Texto e conteúdo

- Português simples e direto. Todo texto fica em `src/content.js`.
- Não inventar números, clientes, depoimentos, parceiros, certificações nem prazos.
- Exemplos sempre marcados como fictícios. Nunca mostrar dado de paciente.
- Não prometer envio automático, integração com convênio nem área de login.
- Não publicar percentual de comissão.
- O que faltar recebe `[TROCAR]` em `content.js` e não pode aparecer na tela.
- Logos de apoiadores e depoimentos ficam escondidos até haver autorização.
- Sem analytics, rastreadores ou cookies.
