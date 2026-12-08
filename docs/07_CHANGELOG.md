# 07 — Changelog

## 1. Objetivo

Este documento registra alterações relevantes realizadas no website da Voitechrj e em sua estrutura de documentação.

O changelog existe para manter um histórico simples e rastreável da evolução do projeto, facilitando a compreensão do que foi alterado, quando e por qual motivo.

---

## 2. Critérios de registro

Devem ser registradas principalmente:

- alterações estruturais no website;
- mudanças relevantes de conteúdo;
- decisões que afetem funcionalidades existentes;
- mudanças de identidade visual;
- correções relevantes de erros;
- alterações de arquitetura ou tecnologia;
- criação ou reorganização importante da documentação;
- mudanças que possam afetar manutenção, desempenho, SEO, acessibilidade ou conversão.

Alterações pequenas e internas, sem impacto relevante no projeto, podem ser omitidas.

---

## 3. Formato

As entradas devem seguir, sempre que possível, este formato:

```text
## AAAA-MM-DD — Título da alteração

### Alterado
- Item alterado.

### Motivo
- Motivo da alteração.

### Impacto
- Impacto esperado ou observado.
```

O registro deve ser objetivo e descrever o estado real do projeto. Não registrar como concluída uma alteração que ainda não foi validada.

---

## 4. Histórico

### 2026-12-08 — Coluna desktop ampliada e Hero mobile compactada

#### Alterado
- **Hero (`style.css`)**: coluna de texto ampliada de forma fluida até `45rem`, mantendo o alinhamento do contêiner global; imagem reposicionada para preservar espaço de leitura.
- **Tablet (`style.css`)**: altura da Hero limitada de acordo com a viewport nas larguras entre 768px e 991px.
- **Tablet (`style.css`)**: tipografia do título ajustada ao espaço disponível.
- **Mobile (`style.css`)**: altura máxima reduzida para `30rem`, crescimento proporcional ajustado para `74svh` e espaçamentos verticais compactados; em paisagem curta, mensagem e espaçamentos são reduzidos para manter o CTA visível.
- **Documentação (`docs/04_DESIGN.md`, `docs/08_ERROS.md`)**: registrada a composição responsiva e a redução de espaço vazio no mobile.
- **Validação visual**: conferida em desktop (1440×900), tablet (1024×768 e 820×1180), mobile retrato (390×844 e 360×800) e paisagem (844×390); CTA dentro da Hero e sem overflow horizontal.

#### Motivo
- Aproveitar melhor a área escura no desktop sem aplicar a largura ampliada no celular, onde o excesso de espaço vertical também precisava ser reduzido.

#### Impacto
- A largura do texto acompanha a tela no desktop, enquanto tablet e mobile mantêm limites próprios e o CTA permanece dentro do fluxo.

### 2026-12-08 — Altura e contraste da Hero ajustados por viewport

#### Alterado
- **Hero (`style.css`)**: altura mínima passou a acompanhar a viewport no desktop, com limites entre `38rem` e `46rem`; no mobile, passou a crescer proporcionalmente à altura disponível, limitada a `38rem`.
- **Hero mobile (`style.css`)**: reforçado o degradê escuro sob o texto para preservar leitura sobre a foto.
- **Documentação (`docs/04_DESIGN.md`, `docs/08_ERROS.md`)**: registradas a proporção visual desejada e a correção de altura/contraste.

#### Motivo
- Dar mais presença à Hero em relação às seções seguintes sem impor uma altura fixa em dispositivos com telas menores ou em orientação paisagem.

#### Impacto
- A Hero ocupa mais espaço vertical em telas altas e mantém altura baseada no conteúdo quando a viewport é curta.

### 2026-12-08 — Texto da Hero adaptado para desktop e mobile

#### Alterado
- **Hero (`index.html`, `style.css`)**: substituídas a chamada genérica e a ausência de descrição por textos específicos para desktop e mobile, alinhados ao fluxo real de avaliação, orçamento e aprovação.
- **Hero mobile (`style.css`)**: ampliada a largura disponível para o texto e ajustada a hierarquia entre título, descrição e CTA.
- **Documentação (`docs/04_DESIGN.md`, `docs/05_CONTEUDO.md`)**: registrada a adaptação de texto entre formatos e documentadas as versões atuais da Hero.

#### Motivo
- Melhorar o aproveitamento do espaço e apresentar uma mensagem própria para cada formato, com informações relevantes para quem procura manutenção em Niterói.

#### Impacto
- A Hero explica o serviço e o processo antes do contato, preservando a navegação para a solicitação de atendimento.

### 2026-12-07 — Hero Enxuto e Acordeões com Animação Nativa (`interpolate-size`)

#### Alterado
- **Hero (`index.html`)**: removido o parágrafo `.hero-desc` do bloco de texto do banner; a tagline passou a ocupar uma única linha (`Atendimento especializado em Niterói.`), mantendo o destaque visual de `.hero-tagline-sub`.
- **Acordeão do FAQ (`style.css`, `script.js`)**: substituída a animação por `max-height` calculado em JS por `block-size` animada nativamente via `interpolate-size: allow-keywords` no `:root` e `block-size: auto` em `.faq-item.active .faq-answer`, dispensando medições de `scrollHeight`.
- **Acordeão do rodapé mobile (`style.css`, `script.js`)**: mesma migração para `block-size` animada por classe `.active`, removendo os ajustes inline de altura no JS.
- **Acessibilidade de movimento (`style.css`)**: adicionadas regras `@media (prefers-reduced-motion: reduce)` desativando a transição dos acordeões.
- **Formatação (`index.html`, `style.css`, `script.js`)**: reindentação e reflow de atributos decorrentes da execução da skill de orientação web moderna (sem mudança de comportamento).

#### Motivo
- Reduzir a densidade de texto do Hero e modernizar os acordeões com recurso nativo de CSS, eliminando lógica imperativa de medição de altura no JavaScript e respeitando a preferência do usuário por menos movimento.

#### Impacto
- Hero mais direto, com CTA em evidência. FAQ e acordeão do rodapé seguem abrindo/fechando com a mesma transição, agora com menos código JS; navegadores sem suporte a `interpolate-size` exibem abertura instantânea, sem quebra funcional.

---

### 2026-11-17 — Migração da Documentação para o Padrão Global Unificado (`docs/`)

#### Alterado
- **Reorganização documental (`docs/`)**: movidos os 12 arquivos de documentação da raiz para `docs/` (`docs/00_CONTEXT.md` a `docs/10_COMO-PEDIR-MUDANCA.md` + `docs/AUDITORIA.md`), normalizando `04_IDENTIDADE_VISUAL.md` para `docs/04_DESIGN.md`.
- **Referências internas**: atualizadas 96 referências cruzadas entre os documentos de `docs/` para os novos caminhos e atualizadas a árvore em `docs/02_ARQUITETURA.md` e a seção de documentação em `docs/00_CONTEXT.md`.
- **Raiz enxuta (`README.md` e `AGENTS.MD`)**: criado `README.md` com índice clicável para `docs/`; `AGENTS.MD` substituído por versão enxuta com regras específicas do website (complementando o protocolo global em `~/.gemini/config/AGENTS.md`); removidos `AGENTS_PTBR.md` e `.agents/skills/explicador-didatico` duplicados localmente.

#### Motivo
- Alinhar o repositório ao padrão global unificado (`docs/` numerado + raiz limpa) para todos os projetos, eliminando poluição na raiz, duplicação de instruções/skills e garantindo o ciclo automático de leitura e atualização documental.

#### Impacto
- Zero impacto no código-fonte (`index.html`, `style.css`, `script.js`, `assets/`) ou no deploy estático do GitHub Pages. Conformidade `PADRAO_UNIFICADO` (8/8 do núcleo obrigatório) validada via auditor `project_docs.mjs`.

---

### 2026-11-17 — Centralização e Snap ao Centro no Mobile (Serviços e Avaliações)

#### Alterado
- **Carrosséis Mobile (`style.css` — exclusivamente `@media (max-width: 767px)`)**:
  - Aplicado `scroll-snap-align: center` e `scroll-snap-stop: always` nos cards de **Serviços** (`.service-card-clean`) e **Avaliações** (`.testimonial-card-premium`).
  - Corrigida a largura full-bleed de `.services-slider` (`width: auto` junto a `margin: 0 -1rem`), zerado `scroll-padding-inline: 0` e calculado o respiro lateral simétrico (`padding-inline: max(1rem, calc((100% + 2rem - min(84vw, 336px)) / 2))`) para que o 1º, os intermediários e o último card encaixem exatamente no centro da tela.

#### Motivo
- Eliminar o desalinhamento à esquerda dos cards de Serviços e Avaliações no mobile e garantir encaixe centralizado um a um durante o swipe lateral, sem qualquer impacto no layout desktop.

#### Impacto
- Alinhamento visual simétrico desde o primeiro carregamento no celular e navegação lateral precisa centralizando cada card seguinte.

### 2026-11-17 — Avaliações 100% Reais com Link Individual no Google Maps e Hover Clicável

#### Alterado
- **Seção de Avaliações (`index.html`, `style.css`, `script.js`)**:
  - Substituídos os textos genéricos anteriores por **18 avaliações 100% reais** extraídas do perfil da Voitechrj no Google Maps (5 estrelas, sem truncamento e com **18 links individuais únicos** `maps.app.goo.gl/...`), fechando **3 telas exatas de 3×2** no desktop.
  - Reordenadas estrategicamente as 6 primeiras avaliações (Tela 1) por impacto de conversão: **Anna Clara** (montagem PC), **Julio Orlando** (vídeos/fotos em tempo real + entrega em 1 dia), **Thiago Lauriano** (recuperação de dados + segurança), **Fernando Souza** (honestidade no orçamento), **Matheus Fiaux** (reparo crítico + prazo/valor) e **Raisa Beatriz** (atenção preventiva + cuidado na entrega).
  - Convertido cada card em `<a href="..." target="_blank" rel="noopener noreferrer">` com `cursor: pointer`, destaque visual no `hover` (`translateY(-4px) scale(1.012)`, borda/fundo azulado institucional `#345a87`, destaque na pílula `Google` e rótulo flutuante `"Ver no Google ↗"`).
  - Atualizado `initHorizontalDragScroll` em `script.js` com limiar de arrasto (`DRAG_THRESHOLD_PX = 6`), bloqueio de `dragstart` nativo e cancelamento de clique pós-arrasto para impedir aberturas acidentais ao deslizar no desktop.
  - Removido o botão redundante `"Conferir avaliações no Google"` abaixo da trilha, mantendo apenas a dica de rolagem lateral.

#### Motivo
- Elevar a autenticidade da prova social permitindo verificar cada depoimento diretamente na avaliação pública real no Google Maps, priorizando nas primeiras posições os relatos que mais quebram objeções de contratação.

#### Impacto
- Prova social 100% verificável clique a clique, UX clara de clicabilidade no desktop e mobile sem conflito com o arrasto horizontal, e 3 telas exatas de 3×2 sem sobras na última coluna.

### 2026-11-17 — Avaliações Desktop em Grade 3×2 Expandida (6 Cards Inteiros por Rolagem)

#### Alterado
- **Seção de Avaliações (`index.html`, `style.css`)**:
  - Removidos os 5 wrappers legados `.testimonials-page` / `.testimonials-grid-2x2`, deixando as 20 avaliações como filhas diretas de `.testimonials-slider`.
  - Expandido o container exclusivamente de `#social-proof` no desktop (`max-width: 1520px; padding: 0 3rem`).
  - Aplicada grade horizontal `3 colunas × 2 linhas` no desktop (`>= 1024px`) com cálculo exato de coluna (`calc((100% - 2.5rem - 1px) / 3)`), eliminando cortes na margem do 3º card e encaixando a rolagem de **6 em 6 avaliações** (`:nth-child(6n + 1)`).
  - Tablet (`768px`–`1023px`) ajustado para `2×2` (4 cards por rolagem) e Mobile (`<= 767px`) mantido em trilha única de swipe nativo (`84vw`).

#### Motivo
- Corrigir o corte na borda direita do 3º card no desktop e exibir 6 avaliações completas por vez (3 em cima + 3 embaixo) em largura confortável exclusiva para a seção de Avaliações.

#### Impacto
- Leitura mais ampla e equilibrada no desktop sem nenhum card cortado nas margens, preservando 100% do swipe mobile e sem alterar o container das demais seções.

### 2026-11-17 — Avaliações em Rolagem Lateral Unificada e Remoção do Bloco 5.0 / Paginação

#### Alterado
- **Seção de Avaliações (`index.html`, `style.css`, `script.js`)**:
  - Removidos o bloco `5.0`, estrelas agregadas, texto `+150 avaliações no Google`, texto descritivo da barra e o menu de paginação (`<`, dots, `>`) em ambas as versões (mobile e desktop).
  - Unificadas todas as 20 avaliações em uma **trilha horizontal de rolagem manual** (`scroll-snap-type: x mandatory`, `84vw` no mobile e cards de `380px` no desktop com arrasto de mouse `initHorizontalDragScroll` e zero autoplay brigando com a leitura).
  - Mantidos centralizados abaixo da trilha apenas a instrução `"Deslize para o lado para ver mais avaliações →"` e o botão `"Conferir avaliações no Google"` / `"Ver no Google"`.

#### Motivo
- Padronizar a navegação por arrasto lateral entre Serviços (mobile) e Avaliações, limpar elementos repetitivos na base da prova social e eliminar conflito de transição automática durante a leitura.

#### Impacto
- Experiência de leitura de avaliações mais limpa, natural e controlada pelo visitante em celular e desktop.

### 2026-11-17 — Ajuste Mobile: Menu Drawer sem Duplicação de CTA e Hero em 2 Colunas com Degradê Horizontal

#### Alterado
- **Menu Hambúrguer Mobile (`style.css`, `<= 767px`)**:
  - Expandida a altura mínima de `.mobile-nav` para `calc(100dvh - 4.5rem)`, cobrindo a área do Hero atrás do menu aberto e eliminando a duplicação visual do botão `"Solicitar atendimento"`.
- **Hero Mobile (`style.css`, `<= 991px`)**:
  - Substituído o véu vertical escuro pela composição em **2 colunas semelhante ao desktop**: coluna esquerda de texto (`max-width: 76%`–`78%`) sobre `#14161b` + degradê horizontal da esquerda para a direita (`90deg`) encontrando `.hero-banner-visual` nos 66% direitos com alta clareza (`opacity: 0.92`) e recorte superior que mantém a marca d'água oculta.
  - Botão `.btn-hero-banner-cta` ajustado para largura proporcional à coluna esquerda (`min-width: 215px`), preservando a visibilidade das fotos à direita.
  - Zero alterações na versão desktop (`>= 992px`).

#### Motivo
- Corrigir a sobreposição visual do CTA do Hero abaixo do menu hambúrguer aberto e devolver clareza e protagonismo à transição das fotos no Hero mobile.

#### Impacto
- Menu mobile limpo com apenas um CTA visível e Hero mobile com leitura nítida à esquerda e fotos bem iluminadas à direita, mantendo consistência visual com o desktop.

### 2026-11-17 — Otimização Exclusiva Mobile (Hero, Swipe de Serviços, Diferenciais Compactos e Ergonomia)

#### Alterado
- **Hero Mobile (`style.css`, `<= 991px`)**:
  - Aplicado véu escuro vertical/radial dedicado no `.hero-banner-fade` e elevada a cor de `.hero-desc` para `#d6dbe3` com `text-shadow` sutil, eliminando perda de contraste sobre o gabinete claro (`gallery-2.jpg`).
  - Ajustado enquadramento de `.hero-banner-slider` (`scale(1.12)` ancorado ao topo) + fechamento escuro na base para ocultar a marca d'água inferior da foto sem conflitar com as animações dos slides.
  - Botão `.btn-hero-banner-cta` expandido para `width: 100%` (`52px` de altura) em telas `<= 580px`.
- **Serviços Mobile (`style.css`, `script.js`, `<= 767px`)**:
  - Transformados os 8 serviços em trilha horizontal de **swipe nativo com snap** (`84vw` + peek do próximo card) usando `display: contents` nos wrappers de página, preservando 100% do carrossel 2×2 no desktop e desativando o timer automático JS no mobile (`disableBelowWidth: 767`).
- **Diferenciais, Avaliações, Âncoras e Rodapé Mobile (`style.css`)**:
  - Cards de Diferenciais compactados em **layout horizontal** (CSS Grid 2 colunas com ícone à esquerda) em `<= 639px`.
  - Adicionado `scroll-margin-top: 76px` nas seções e âncoras (`#faq`, `#booking`) para compensar o header fixo.
  - Botões de navegação de Avaliações ampliados para área mínima de toque `44×44px` e largura do `.site-footer .container` alinhada em `100%` (`padding: 0 1rem`) com o restante da página.

#### Motivo
- Corrigir problemas reais de legibilidade, marca d'água aparente, scroll longo demais e ergonomia de toque identificados em inspeção real de tela mobile, mantendo o desktop 100% inalterado.

#### Impacto
- Leitura nítida na primeira tela do celular, descoberta imediata dos 8 serviços por arrasto natural, menor altura de rolagem e alvos de toque confortáveis.

### 2026-11-17 — Degradês Tonais e Transições Interativas entre Seções

#### Alterado
- **Transições de Cor Preservando Paleta Original (`style.css`)**:
  - **Hero (`#hero`)**: adicionada camada de elevação tonal suave na base (`#14161b` $\rightarrow$ `#1b202b`) antes do encontro com a seção clara de Serviços.
  - **Serviços (`#services`) e Avaliações (`#social-proof`)**: mantido o branco `#ffffff` puro atrás dos cards, com degradê de borda em névoa fria (`#e6ebf2` $\rightarrow$ `#f5f7fa` $\rightarrow$ `#ffffff`) e sombra interna sutil de acomodação nas divisas com o tema escuro.
  - **Diferenciais (`#features`)**: adicionada luz atmosférica fria difusa no topo (`rgba(52, 90, 135, 0.17)`) e degradê tonal suave nas bordas sobre a base `#14161b`.
  - **Contato & FAQ (`#contact-faq`) $\rightarrow$ Rodapé (`#site-footer`)**: fusão contínua por degradê vertical (`#161a24` $\rightarrow$ `#0e1015` $\rightarrow$ `#0b0d12`), eliminando o corte seco entre as duas seções escuras.
- **Pontes Interativas de Fronteira (`style.css`, `script.js`)**:
  - Implementadas linhas horizontais de precisão em degradê azul institucional (`::before`) no topo de cada seção que se expandem suavemente a partir do centro (`scaleX`) ao entrar na viewport via `IntersectionObserver` (`.seam-active`), com fallback estático para `prefers-reduced-motion: reduce`.

#### Motivo
- Eliminar a transição seca de `1px` entre seções alternadas (claro/escuro e escuro/escuro) sem alterar a cor principal, a tipografia nem o layout consolidado de nenhuma seção.

#### Impacto
- Fluxo visual mais fluido e integrado durante a rolagem, com sensação de profundidade entre planos e zero impacto em layout ou performance.

### 2026-11-16 — Auditoria e Refatoração Tipográfica Sistemática (Skill Impeccable)

#### Alterado
- **Carregamento e Entrega de Fontes (`index.html` & `style.css`)**:
  - Eliminado `@import` bloqueante de renderização no topo do `style.css`.
  - Inseridos `<link rel="preconnect">` e `<link rel="stylesheet">` oficiais no `<head>` do `index.html` com `display=swap`.
  - Incluído explicitamente o peso 600 do Roboto no carregamento para eliminar síntese artificial de faux-bold, além de Roboto Mono para metadados técnicos.
- **Tokens de Escala Tipográfica Modular (`:root` em `style.css`)**:
  - Criadas variáveis semânticas de escala tipográfica (`--text-2xs` a `--text-6xl`), alturas de linha (`--leading-*`) e tracking (`--tracking-*`).
  - Eliminada a fragmentação caótica de 14 tamanhos arbitrários inferiores a 1rem (`0.885rem`, `0.765rem`, `0.835rem`, etc.).
- **Rítmica, Quebra de Linhas e Números Tabulares**:
  - Inserido `text-wrap: balance` em títulos (`h1..h6`, `.hero-title`, `.section-title`, `.service-card-title`, etc.) prevenindo viúvas/órfãs responsivas.
  - Inserido `text-wrap: pretty` em parágrafos de corpo e descrições.
  - Aplicado `font-variant-numeric: tabular-nums` e `--font-mono` em dados numéricos, notas, badges (`.verified-badge`, `.google-review-pill`, `.proof-score-num`).
  - Adicionado estilo dedicado para `::selection` e `text-underline-offset: 3px`.
- **Acessibilidade e Contraste**:
  - Elevado o piso de legibilidade de badges e micro-legendas para mínimo de 12px/13px (`--text-2xs`/`--text-xs`).
  - Aprimorado o contraste de placeholders no formulário sobre fundo escuro.

#### Motivo
- Padronização e refinamento visual de alto padrão segundo os critérios da skill `impeccable` (`typeset` e `craft floor`), eliminando micro-fragmentações e inconsistências tipográficas.

#### Impacto
- FCP e LCP otimizados pela eliminação do `@import` bloqueante, hierarquia visual nítida e consistente, leitura mais confortável em qualquer viewport sem palavras soltas em quebras de linha.

### 2026-08-25 — Acordeão Retrátil no Rodapé Mobile, Remoção de Badge e Ajuste de Alinhamento

#### Alterado
- **Rodapé Mobile (`.site-footer`)**:
  - Implementado sistema de acordeão retrátil para as seções **Navegação**, **Serviços** e **Atendimento** no mobile (`@media (max-width: 767px)`), com botões em formato de card (borda fixa, cantos arredondados, fundo escuro e seta animada).
  - Removida a borda do conteúdo expandido (links e contatos agora expandem diretamente abaixo do botão, sem caixa envolvente ou bordas extras).
  - Removido o badge "Atendimento com agendamento" (`.footer-status-pill`).
  - Largura convencional ajustada para ~82% da tela do celular (`max-width: 480px; width: 82%;`), centralizada na tela.
  - Todos os títulos, listas de links, dados de atendimento e a 4ª coluna da marca **voitechrj** (logo, descrição e redes sociais Instagram e Facebook) foram alinhados à esquerda dentro dessa largura.
  - Corrigido o alinhamento do ícone de mapa (`map-pin`): agora agrupado diretamente ao lado de "Niterói, RJ" via classe `.contact-link-row`.
  - No desktop (`min-width: 768px`), o layout permanece estático em 4 colunas abertas sem qualquer alteração visual.

#### Motivo
- Atendimento à solicitação visual para tornar o rodapé móvel mais compacto, organizado e interativo no modelo de acordeão retrátil, corrigindo o espaçamento do ícone de localização.

#### Impacto
- Navegação mobile muito mais enxuta, ergonômica e com acabamento de alto padrão.

### 2026-08-24 — Alinhamento à esquerda da seção Hero no Mobile

#### Alterado
- **Hero (`.hero-text-banner`, `.hero-desc`, `.hero-banner-actions`)**:
  - Ajustado o comportamento responsivo para telas móveis e tablets (`max-width: 991px`), alinhando o título ("Manutenção de informática com clareza e confiança"), subtítulo/tagline, texto descritivo e botão CTA à esquerda (`text-align: left`, `align-items: flex-start`, `justify-content: flex-start`), padronizando o alinhamento com a identidade do desktop e do rodapé.

#### Motivo
- Atendimento à solicitação visual para manter a leitura do bloco hero alinhada à esquerda em dispositivos móveis.

#### Impacto
- Leitura mais confortável e coerente na visualização mobile.

### 2026-08-24 — Alinhamento de Políticas de Privacidade, Termos de Serviço e FAQ

#### Alterado
- **Termos de Serviço (`#terms-modal`)**:
  - Eliminada a menção ao valor fixo de R$ 50,00 para taxa de diagnóstico, alinhando a redação à diretriz operacional e à FAQ (diagnóstico inicial sem custo como regra, informando previamente caso haja necessidade de análise técnica aprofundada).
  - Incluída cláusula explícita sobre **Peças e Componentes**, estabelecendo que a Voitechrj não comercializa peças físicas (orienta o cliente na compra) e que a garantia da Voitechrj cobre estritamente a mão de obra/instalação.
  - Detalhado o escopo de garantia do serviço técnico (eliminando a promessa de prazo fixo de 7 dias em Diferenciais, FAQ e Termos, conforme diretriz de validação operacional), condições de devolução de equipamento caso haja necessidade de desmontagem e regras de pagamento antes da retirada.
- **Política de Privacidade (`#privacy-modal`)**:
  - Reestruturação completa em tópicos objetivos em conformidade com as diretrizes da LGPD para websites estáticos.
  - Esclarecido que o website não possui banco de dados nem armazena informações dos formulários (utilizados unicamente para compor a mensagem no WhatsApp do próprio usuário).
  - Informada a ausência de cookies de rastreamento invasivo e fornecido o e-mail de contato oficial (`voitechrj@gmail.com`).
- **Dúvidas Frequentes (FAQ & Acessibilidade)**:
  - Refinada a primeira resposta da FAQ para abranger montagem de setups gamer/workstation do zero e consultoria de peças.
  - Adicionados atributos ARIA nos acordeões (`aria-expanded` dinâmico e `aria-controls` vinculado aos IDs de resposta) e estrutura acessível para diálogos nos modais legais (`role="dialog"`, `aria-modal="true"`, `aria-labelledby`).

#### Motivo
- Corrigir inconsistências de valores e termos comerciais entre os modais, a FAQ e a documentação do projeto, garantindo 100% de segurança jurídica, clareza operacional e acessibilidade.

#### Impacto
- Total coerência entre todas as seções e documentos legais antes do commit e publicação.
- Experiência transparente, confiável e acessível para todos os visitantes.

### 2026-08-24 — Redesign do Rodapé (Dark Technical & Minimalist Elegance)

#### Alterado
- Implementada nova estrutura e estilos para o rodapé (`.site-footer`), organizado em 4 colunas balanceadas de larguras simétricas (`repeat(4, 1fr)`) e barra inferior:
  - **Coluna 1 (Navegação)**: Links rápidos para todas as seções com rolagem suave (`data-scroll`), em estilo neutro e limpo.
  - **Coluna 2 (Serviços)**: Links diretos para as especialidades (Formatação, Limpeza Térmica, Upgrades, Montagem, Revisão).
  - **Coluna 3 (Atendimento)**: Telefone/WhatsApp, e-mail, endereço com lembrete de agendamento prévio e badge técnico monocromático (preto e branco) no mesmo padrão refinado dos botões de redes sociais.
  - **Coluna 4 (Marca & Redes)**: Logo oficial com avatar sutil, nome institucional, descrição clara dos serviços em Niterói/RJ e botões estilizados para Instagram e Facebook.
  - **Barra Inferior**: Copyright 2026 com contraste mais nítido e claro, e botões interativos para abertura dos modais de Política de Privacidade e Termos de Serviço.
- Ajustada a centralização horizontal do contêiner (`max-width: 1200px; margin: 0 auto;`) com alinhamento rigorosamente à esquerda para todos os textos, títulos e blocos internos.
- Ajuste mobile exclusivo: contêiner compacto de `max-width: 280px` centralizado na tela, mantendo os títulos das seções (`.footer-title` e marca) alinhados à esquerda e todos os textos, links, itens de contato, botões e copyright centralizados. O layout desktop permaneceu 100% inalterado.
- Adicionadas regras de CSS responsivo com grid adaptativo e micro-interações refinadas de hover.

#### Motivo
- Conferir ao rodapé um fechamento visual profissional, elegante, discreto e funcional, 100% alinhado com a identidade visual e os blocos da página.

#### Impacto
- Maior percepção de confiança e acabamento técnico de alto padrão.
- Facilidade de contato rápido e navegação clara em qualquer dispositivo.

### 2026-08-24 — Conversão da seção "Dúvidas Frequentes" em Modal Interativo

#### Alterado
- A seção estática de FAQ (`#faq`) foi removida do fluxo linear da landing page.
- Criado o modal `#faq-modal` (`.modal-faq`) com design Dark Premium, cabeçalho limpo, botão de fechar, scroll interno responsivo e acordeão interativo para as perguntas frequentes.
- Largura do modal ajustada para `max-width: min(1000px, 94vw)`, alinhada ao sistema de grid de 1200px da página.
- Atualizados os botões de navegação no menu desktop, menu mobile e links rápidos do rodapé para acionar a abertura do modal (`data-modal="faq"`).
- O menu mobile se fecha automaticamente ao abrir o modal de dúvidas.
- Fechamento do modal suportado por botão `×`, clique no backdrop ou tecla `Esc`.

#### Motivo
- Tornar a landing page mais enxuta e focada em conversão, serviços e avaliações reais, oferecendo o FAQ sob demanda sem perder a posição de rolagem do usuário.

#### Impacto
- Experiência de navegação mais ágil e moderna.
- Redução da extensão vertical da página principal.

#### Alterado
- Criado o `07_CHANGELOG.md`.
- Estabelecido o padrão para registro das alterações relevantes do projeto.

#### Motivo
- Criar um histórico oficial e simples da evolução do website e de sua documentação.

#### Impacto
- A documentação do projeto passa a contar com um local específico para acompanhar alterações relevantes.

### 2026-08-20 — Alinhamento operacional e de conteúdo

#### Alterado
- Ajustado o formulário de agendamento para funcionar como solicitação inicial de atendimento.
- Formulário atualizado para coletar nome, sobrenome, equipamento, descrição do problema e quando começou, quando informado.
- Fluxo do formulário direcionado ao WhatsApp sem confirmação automática de horário ou execução do serviço.
- FAQ alinhada às regras atuais de prazo, pagamento, garantia, diagnóstico, atendimento presencial, remoto e peças.
- Removidas afirmações comerciais incompatíveis com a operação atual.
- Depoimentos fictícios deixaram de ser apresentados como avaliações reais.
- Contexto do projeto atualizado para refletir o fluxo atual.
- Descrição do atendimento remoto corrigida, removendo a referência a clientes já conhecidos.
- O valor específico da taxa de diagnóstico deixou de ser tratado como informação pública do site; eventual taxa deve ser informada previamente ao cliente quando aplicável.

#### Motivo
- Garantir que o conteúdo público do website represente a operação real da Voitechrj sem expor regras internas desnecessariamente.

#### Impacto
- Maior coerência entre site e operação.
- Fluxo de primeiro contato mais claro.
- Regras comerciais internas ficam separadas do conteúdo público.

### 2026-08-20 — Redesign inicial do Header

#### Alterado
- Header reorganizado visualmente para uma apresentação mais discreta e técnica.
- Navegação principal passou de botões controlados por JavaScript para links semânticos com âncoras.
- `Solicitar atendimento` mantido como principal ação do Header, com destaque visual moderado.
- Menu mobile preservado e ajustado para continuar funcionando com a nova navegação.
- Estados de foco e atributos de acessibilidade adicionados ao menu.
- Criado `header.css` para concentrar o tratamento visual específico desta etapa do redesign.

#### Motivo
- Os itens `Diferenciais`, `Solicitar atendimento`, `Depoimentos` e `Dúvidas frequentes` são destinos internos da mesma página, portanto links são semanticamente mais adequados que botões.
- Iniciar o redesign pelo Header conforme a ordem definida no documento de identidade visual.

#### Impacto
- Navegação mais coerente semanticamente.
- Header mais próximo da direção visual definida.
- Funcionalidades existentes de navegação suave e menu mobile preservadas.

### 2026-08-20 — Padronização de largura dos containers

#### Alterado
- Container principal padronizado para `max-width: 1200px`.
- Header, conteúdo das seções e Footer passam a utilizar o mesmo limite quando baseados na classe `.container`.
- Espaçamento lateral foi preservado para manter a responsividade em telas menores.

#### Motivo
- Criar uma largura estrutural consistente para o redesign e melhorar o aproveitamento de espaço em telas desktop.

#### Impacto
- Maior consistência horizontal entre Header, seções e Footer.
- Mantida a responsividade do layout.

### 2026-08-20 — Ajuste final da navegação do Header

#### Alterado
- Menu hambúrguer ocultado em telas desktop e mantido somente no mobile.
- Links da navegação desktop alinhados à direita dentro do container de 1200px.
- `Solicitar atendimento` definido como último item da navegação e mantido como CTA destacado.
- Ordem visual da navegação corrigida para evitar que o CTA apareça entre os demais links.

#### Motivo
- Corrigir a organização visual identificada durante a validação do Header.

#### Impacto
- Header desktop com navegação convencional, alinhada à direita.
- CTA claramente posicionado como última ação.
- Menu mobile preservado para telas pequenas.

### 2026-08-21 — Criação da Seção de Serviços e Reordenação em Cascata

#### Alterado
- Criada a seção dedicada `Nossos Serviços` (`#services`) com grid responsivo para os 4 serviços principais (Instalação de SSD, Limpeza Completa, Troca de Pasta Térmica, Formatação).
- Reorganizada a ordem física das seções no `index.html` em cascata contínua: Início (`#hero`) → Serviços (`#services`) → Diferenciais (`#features`) → Avaliações (`#social-proof`) → Benefícios (`.benefits`) → Dúvidas (`#faq`) → Solicitar Atendimento (`#booking`).
- Atualizados os links de navegação no desktop, mobile e rodapé para incluir `Início` e `Serviços`, encurtar `Dúvidas` e padronizar `Avaliações`.
- Removidas regras de `order` manual no `header.css`, garantindo ordem estritamente semântica e natural.
- Ajustado o layout centralizado do Hero e o grid responsivo de Serviços no `style.css`.

#### Motivo
- Eliminar o efeito de saltos para cima e para baixo ao clicar nos links do menu, estabelecendo uma ordem de rolagem natural e lógica para o visitante.
- Dar visibilidade imediata aos serviços prestados pela Voitechrj na navegação.

#### Impacto
- Navegação desktop e mobile 100% em cascata progressiva do topo ao rodapé.
- Hero mais focado na chamada de conversão e serviços organizados em seção própria.

### 2026-08-21 — Padronização de Alturas, Hero em 85vh (Scroll Cue) e Paddings Responsivos

#### Alterado
- Container geral atualizado com `max-width: 1200px` e padding lateral responsivo (`1.5rem` no desktop e `1rem` no mobile).
- Cabeçalho estruturado com largura total (`100%`) no fundo e conteúdo centralizado e alinhado aos `1200px`.
- Seção Hero configurada para 85vh no Desktop (`min-height: calc(85vh - 4.5rem)` com respiro de `4.5rem 0`), reservando ~15% da altura da tela para exibir a borda inicial da seção de Serviços e induzir a rolagem.
- Seção Hero adaptada no mobile para altura fluida (`min-height: auto; padding: 4rem 0 5rem 0`).
- Padronizados os espaçamentos verticais de todas as seções subsequentes (`Serviços`, `Diferenciais`, `Avaliações`, `Agendamento` e `FAQ` com `5rem 0` desktop / `3.5rem 0` mobile; `Benefícios` com `6rem 0` desktop / `4rem 0` mobile; `Footer` com `4rem 0 2rem 0` desktop / `3rem 0 1.5rem 0` mobile).

#### Motivo
- Permitir que o visitante veja imediatamente o início da seção de Serviços no rodapé da primeira tela (*scroll cue* de 15%), incentivando a exploração contínua do site.

#### Impacto
### 2026-08-21 — Hero em 2 Colunas e Catálogo de 8 Serviços com Fotos Reais

#### Alterado
- Seção Hero reestruturada em **duas colunas no desktop** (layout 50/50):
  - Coluna da esquerda com badge de autoridade ("Atendimento Especializado • RJ e Niterói"), título e descrição alinhados à esquerda e botões de ação (CTA principal + Avaliações).
  - Coluna da direita com card de hardware de alta qualidade (foto real de montagem de PC Gamer com badge flutuante em *glassmorphism*).
- Seção `Nossos Serviços` expandida para **8 serviços completos** organizados em grid responsivo (4x2 no desktop, 2 colunas em tablets, 1 coluna no mobile):
  1. *Montagem e Cable Management* (incluindo consultoria e montagem do zero)
  2. *Limpeza + Pasta Térmica*
  3. *Formatação Completa*
  4. *Limpeza de Hardware [Notebook]*
  5. *Limpeza de Hardware [Desktop]*
  6. *Reparo de Sistema*
  7. *Instalação de SSD c/ S.O.*
  8. *Backup de Arquivos* (serviço explícito e dedicado)
- Substituídas todas as imagens genéricas de banco de imagens pelas **fotos reais e autorais dos serviços da Voitechrj**.
- Preços omitidos no website para direcionar orçamentos personalizados via WhatsApp.

#### Motivo
- Melhorar a escaneabilidade, estética e modernidade da Hero com layout dividido.
- Espelhar o catálogo autêntico de serviços do WhatsApp, gerando máxima autoridade e credibilidade com fotos reais.

### 2026-08-21 — Hero Bento Dark Glass com Vitrine de Miniaturas Verticais

#### Alterado
- Seção Hero finalizada com moldura unificada em **Bento Dark Glass** (`.bento-hero-frame`), integrando a coluna de texto/CTA e a galeria sob um fundo sofisticado de estúdio com iluminação radial suave em azul da marca (`#034694`) e vidro fosco (*glassmorphism*).
- Galeria interativa estruturada em **Vitrine com Miniaturas Verticais** à direita da foto principal:
  - Foto principal com proporção vertical perfeita, legenda técnica superior compacta e botão de expansão em tela cheia (Lightbox).
  - Marca d'água autoral `@VOITECHRJ` preservada com 100% de visibilidade e nitidez, sem sobreposição de tarjas escuras inferiores.
  - Coluna lateral de miniaturas fotográficas com destaque luminoso na foto ativa e transição suave ao clique.
- Tagline "Atendimento especializado em Niterói." padronizada na cor `#f8f8f8`.
- Botão "Voltar ao Topo" aprimorado com alto contraste (azul da marca + borda `#3b82f6` + SVG nativo), z-index 999 e detecção universal de rolagem.
- Otimização do botão "Início" e do logotipo para rolagem suave ao topo absoluto (`top: 0`).

#### Motivo
- Atender à preferência do cliente pelo formato de miniaturas verticais da Opção 3 combinado à sofisticação da moldura Bento Glass.
- Destacar e valorizar as fotos autorais e a assinatura `@VOITECHRJ`.

### 2026-08-24 — Atualização Tipográfica para a Família Roboto e Refinamento do Rodapé

#### Alterado
- Substituídas as famílias `Montserrat` e `Open Sans` pela família **`Roboto`** (pesos 300, 400, 500, 700, 900) para todo o corpo e títulos, e **`Roboto Mono`** (pesos 400, 500, 600) para detalhes e tags técnicas.
- Títulos de seções e display ajustados com `letter-spacing: -0.02em` para melhor densidade e leitura em tema escuro.
- Hierarquia semântica de cabeçalhos refinada:
  - Marca `voitechrj` no rodapé e no rodapé de avaliações ajustada para `span` estilizado com classe de display, evitando cabeçalhos dispersos.
  - Títulos de colunas do rodapé (*Entre em Contato* e *Links Rápidos*) promovidos a `<h3>` semânticos.
- Documento `04_IDENTIDADE_VISUAL.md` atualizado na seção de tipografia.

#### Motivo
- Conferir uma linguagem visual mais técnica, direta e enxuta, alinhada à proposta de suporte e manutenção de informática da Voitechrj.
- Garantir uma árvore de headings (`h1` a `h3`) 100% limpa, acessível e otimizada para SEO.

### 2026-08-24 — Ajuste Isolado dos Botões do Hero (Espelhados no Menu)

#### Alterado
- **Restauração Global:** Restauradas as variáveis globais `:root` (`--color-primary: #034694`, etc.) e estilos globais das demais seções da página.
- **Botão Principal do Hero (`Solicitar atendimento` / `.btn-hero-main`):**
  - Espelha exatamente o visual do botão do Menu (`.nav-cta`): cor `#345a87` (hover `#3d6899`), cantos arredondados em `0.45rem`, padding `0.6rem 1rem`, `font-size: 0.92rem` e `font-weight: 500`.
- **Botões Secundários do Hero (`Ver Avaliações` e `Avaliar` / `.btn-secondary`):**
  - Ajustados com o mesmo arredondamento de `0.45rem`, padding proporcional (`0.6rem 0.85rem`), `font-size: 0.875rem` e hover que destaca a borda no azul `#345a87`.

#### Motivo
- Atender ao pedido de replicar o visual exato do botão do Menu exclusivamente para as ações do Hero, mantendo o restante da página com suas configurações originais.

### 2026-08-24 — Redesenho da Seção de Serviços (Grid 2x2 com Carrossel Automático de 5s)

#### Alterado
- **Layout Clean dos Cards de Serviços:** Substituído o padrão antigo (texto sobreposto com gradiente escuro na imagem) por estrutura com imagem ampla em destaque no topo do card e bloco de informações logo abaixo (título em destaque, descrição de alta legibilidade e link de solicitação com rolagem suave).
- **Grid 2x2 Espaçoso:** Serviços organizados em 4 itens por página (2 colunas x 2 linhas no desktop), proporcionando maior destaque visual a cada serviço.
- **Carrossel Automático de 5s:** Sistema de alternância suave entre Página 1 (serviços 1 a 4) e Página 2 (serviços 5 a 8) a cada 5 segundos, com pausa automática no hover e controles interativos (dots numéricos e botões anterior/próximo).
- **Responsividade:** Layout adaptável para 1 coluna fluida em telas mobile.

### 2026-08-24 — Layout Horizontal 2x2 Ocupando a Largura Total (1200px)

#### Alterado
- **Aproveitamento Total da Largura (1200px):** Removida a limitação estreita centralizada; o grid 2x2 agora ocupa harmoniosamente toda a largura do container (`max-width: 1200px`).
- **Cards Horizontais (Texto à Esquerda + Foto ao Lado):** Cada um dos 4 cards por página foi reestruturado com o bloco de texto (título, descrição detalhada e link de ação) à esquerda e a foto em destaque ao lado direito.
- **Fundo Branco #ffffff & Responsividade:** Mantida a integração em `#ffffff` sem emendas nas fotos, com adaptação responsiva fluida para tablets e celulares.
- **Controles Minimalistas (Setas Básicas e Bolinhas):** Substituídos os botões numéricos por duas bolinhas simples discretas (com expansão no estado ativo) e setas limpas com hover suave.
- **Simplificação de Textos do Cabeçalho:** Título simplificado para *"Serviços"* e subtítulo ajustado para *"Montagem e otimização para computadores e notebooks."*.
- **Correção do Botão Voltar ao Topo:** Limpeza de variáveis antigas no JavaScript que causavam interrupção na execução, garantindo exibição instantânea do botão `#back-to-top` ao rolar a página.

#### Motivo
- Corrigir o erro de execução de script e garantir a usabilidade do botão voltar ao topo.

### 2026-08-24 — Seção de Avaliações em Tema Claro Clean (Idêntico a Serviços)

#### Alterado
- **Tema Claro (Light Background #ffffff):** Transição de fundo, bordas sutis e tipografia escura (`#14161b` e `#555c68`) para a seção de Avaliações, espelhando exatamente a harmonia e o acabamento limpo da seção de Serviços.
- **Cards de Avaliação Clean:** Cards em fundo branco com borda suave `rgba(0, 0, 0, 0.08)`, sombra sutil e hover sem borda azul.
- **Controles Minimalistas no Tema Claro:** Setas circulares com contorno neutro e bolinhas (*dots*) de navegação integradas em tons de cinza/preto.
- **Estrutura 2x2 com Carrossel de 5 Páginas (20 Avaliações Reais):** 5 páginas rotativas contendo 4 avaliações por página (total de 20 avaliações de clientes), transição automática a cada 5s, pausa no hover e 5 indicadores de bolinha (*dots*) com navegação por setas.
- **Banner de Prova Social Google (Minimalista):** Removidos o fundo e a caixa delimitadora, integrando o contador diretamente na seção com linha divisória sutil superior, nota 5.0 em `#14161b` e chamada `+150 avaliações<br>no Google.`.
- **Link Oficial Direto do Google Reviews:** Atualizado o link do botão para abrir diretamente o modal/popup oficial de avaliações da Voitechrj no Google Meu Negócio (`#lrd=...`).
- **Dimensões e Simetria Perfeita dos Cards (Desktop & Grid):** Configurado `grid-auto-rows: 1fr`, `height: 100%` e `min-height: 255px` uniforme, garantindo que absolutamente todos os 20 cards das 5 páginas possuam exatamente a mesma largura e a mesma altura milimétrica, sem variações entre linhas ou páginas.

#### Motivo
- Refinar o acabamento visual da seção de avaliações, tornando o banner inferior mais integrado e clean, além de garantir acesso imediato às avaliações oficiais no Google.

### 2026-08-25 — Barra de Prova Social Google Definitiva no Mobile (Linha Única & Botão Padrão PC)

#### Alterado
- **Adoção da Linha Única no Mobile (Mini Trust Bar):**
  - **Lado Esquerdo:** Nota `5.0` em destaque + 5 estrelas douradas + `+150 avaliações no Google` em formato compacto.
  - **Lado Direito:** Botão de ação *"Ver no Google ↗"*, alinhado na mesma linha horizontal.
  - **Padronização dos Cantos do Botão:** Substituído o formato pílula extremo pelo mesmo acabamento retangular suave do desktop (`border-radius: 0.45rem;`), garantindo consistência visual em todas as telas.
  - **Otimização de Espaço de Tela:** Sem texto longo empurrando a página no celular, mantendo a altura da barra em menos de 55px com 10px de padding e 20px de margem.

#### Motivo
- Atender à escolha do usuário por um visual idêntico e consistente com o desktop, eliminando excessos de rolagem no smartphone.

### 2026-08-25 — Correção do Link Direto de Abertura do Modal de Avaliações Google

#### Alterado
- **Correção da URL de Avaliações (#lrd):**
  - Ajustada a sintaxe do parâmetro `#lrd=0x97013146222ed5:0x9e8be72486a0b8c6,1` removendo vírgulas excedentes no final que impediam o carregamento automático do modal de comentários/reviews do Google em navegadores Desktop e Mobile.

#### Motivo
- Garantir que o clique no botão abra instantaneamente o pop-up com todas as avaliações reais dos clientes da Voitechrj.

### 2026-08-25 — Remoção das Bordas Circulares das Setas de Navegação

#### Alterado
- **Setas Minimalistas e Limpas (Serviços e Avaliações):**
  - Removido o contorno circular (`border: 1px solid...`, `border-radius: 50%` e `background-color`) dos botões de seta anterior/próximo (`.services-nav-btn` e `.testimonials-nav-btn`).
  - As setas agora são renderizadas de forma limpa e direta, com efeito de destaque suave e transição de cor no hover em Desktop e Mobile.

#### Motivo
- Atender ao pedido do usuário por um acabamento ainda mais minimalista e fluido nos controles dos carrosséis.

### 2026-11-01 — Aplicação do Padrão Pedagógico de Código (Explicador Didático)

#### Alterado
- **Padronização Didática de Código (`script.js`, `header.css`, `style.css`):**
  - Aplicação integral dos três pilares da skill `explicador-didatico`.
  - Inclusão de contratos estruturados de módulo e funções (Pilar 1).
  - Divisão do fluxo lógico em blocos numerados e delimitados (Pilar 2).
  - Adição de comentários conceituais focados no 'porquê', edge cases e notas didáticas pedagógicas (`// Nota didática:`) (Pilar 3).

#### Motivo
- Elevar a manutenibilidade, legibilidade e conformidade arquitetural do código com os padrões do Antigravity.

### 2026-11-08 — Refatoração Estrutural e Eliminação de Débito Técnico (Untangle Codebase)

#### Alterado
- **Consolidação de Estilos e Eliminação de `header.css`:**
  - Unificação completa das regras de estilização do cabeçalho em `style.css`, eliminando o arquivo redundante `header.css` e a requisição HTTP secundária em `index.html`.
  - Remoção de regras herdadas e obsoletas do header em `style.css` que eram silenciosamente sobrescritas.
- **Unificação da Orquestração de Carrosséis (`script.js`):**
  - Implementação da fábrica `createPaginatedCarousel`, eliminando 100+ linhas de duplicação entre os carrosséis de Serviços e Depoimentos.
- **Remoção de Código Morto (Dead Code / Surplus):**
  - Exclusão do `#lightbox-modal` não utilizado em `index.html`, suas regras de exibição em `style.css` e o controlador/listener de teclado redundante em `script.js`.
- **Despacho Declarativo de Modais (`script.js`):**
  - Abertura de modais generalizada via seletor dinâmico `[data-modal]`, desacoplando o código de IDs específicos.
- **Normalização de Altura Dinâmica:**
  - Ajuste na expansão do acordeão mobile do rodapé utilizando o `scrollHeight` natural, eliminando a constante mágica de compensação (`+ 40px`).

#### Motivo
- Simplificar a arquitetura de código, reduzir tokens lidos em manutenções futuras, prevenir quebras ocultas e melhorar performance de carregamento.

---

## 5. Estado do documento

**Status:** atualizado.

Este arquivo deve ser atualizado conforme alterações relevantes sejam realizadas e validadas no projeto.





## 2026-12-02 — Melhoria visual do rodapé (mobile-first) e remoção das setas no carrossel de serviços

### Alterado
- `style.css`:
  - Reordenação do bloco da marca (`.footer-col-brand`) como âncora inicial (`order: -1`) tanto no mobile quanto no desktop.
  - Ajuste de proporções do grid do rodapé no desktop (`1.35fr 1fr 1fr 1.15fr`) e espaçamento inferior (`.site-footer` no mobile com `padding-bottom: 4.5rem` e `.footer-bottom-inner` no desktop com `padding-right: 4rem`) para eliminar a sobreposição com o botão flutuante de voltar ao topo.
- `index.html`:
  - Remoção dos botões de seta (`#services-prev-btn` e `#services-next-btn`) nos controles do carrossel de serviços (`#services`), mantendo os indicadores de página (bolinhas) no desktop e a experiência de swipe horizontal nativo no mobile.
  - Verificado que a seção de avaliações (`#social-proof`) já opera sem setas e com swipe horizontal nativo no mobile.

### Motivo
- Corrigir colisão visual do botão de voltar ao topo com o link de Termos de Serviço, melhorar a hierarquia mobile-first do rodapé e simplificar a navegação do carrossel de serviços.

## 2026-12-02 — Paginação por bolinhas nas avaliações (desktop) e remoção da dica de rolagem

### Alterado
- `index.html`:
  - Removida a dica textual `Deslize para o lado para ver mais avaliações →` (`.testimonials-swipe-hint`).
  - Adicionados os indicadores de página (`.testimonials-carousel-controls` / `.testimonials-dots-container` com 3 `.testimonials-dot`) em `#testimonials-carousel`.
- `style.css`:
  - Ocultada a barra de rolagem horizontal em `.testimonials-slider` e estilizados os indicadores `.testimonials-dot` no desktop, ocultando-os no mobile (`<= 767px`) para manter o swipe nativo.
- `script.js`:
  - Adicionada a função `initTestimonialsDots()` para sincronizar cliques nas bolinhas e rolagem horizontal da trilha.

### Motivo
- Substituir a barra de rolagem horizontal no desktop por paginação por bolinhas consistente com a seção de serviços e remover texto redundante de dica de rolagem.
