# Regras Específicas — Voitechrj Website

> Este arquivo complementa o protocolo global em `~/.gemini/config/AGENTS.md`.
> Contém exclusivamente regras, restrições e fluxo específicos deste repositório.

## Leitura Obrigatória Antes de Agir

1. `docs/00_CONTEXT.md` — estado atual, seções e princípios.
2. Documentos da área afetada:
   - Layout, CSS, responsividade, cores ou tipografia → `docs/04_DESIGN.md`
   - Textos, serviços, contatos, avaliações ou FAQ → `docs/05_CONTEUDO.md`
   - Arquitetura e estrutura de arquivos → `docs/02_ARQUITETURA.md`
   - Decisões permanentes / novas dependências → `docs/03_DECISOES_TECNICAS.md`
   - Bugs e manutenção → `docs/08_ERROS.md` e `docs/09_MANUTENCAO.md`

## Restrições Específicas deste Projeto

1. **Stack estática nativa**: manter HTML5 (`index.html`), CSS3 (`style.css`) e JavaScript vanilla (`script.js`) + `assets/`. Não adicionar frameworks, bundlers ou bibliotecas externas sem necessidade comprovada e registro prévio em `docs/03_DECISOES_TECNICAS.md`.
2. **Isolamento de produtos**: não misturar código, stack ou regras do `Gestao_de_Servicos_Voitechrj` neste website institucional.
3. **Preservação de comportamento**: não quebrar navegação por âncoras (`data-scroll`), menu mobile, carrosséis mobile, formulário de solicitação via WhatsApp `(21) 99447-2406`, FAQ, modais legais (`openModal`/`closeModal`) ou botão voltar ao topo.
4. **Identidade visual sistêmica**: alterações visuais devem preservar a consistência global definida em `docs/04_DESIGN.md` e ser verificadas em desktop e mobile.
5. **Publicação (`main` / GitHub Pages)**: não realizar commits/pushes diretos na branch `main` sem autorização explícita.

## Validação Mínima Antes de Concluir

- Verificar regressões visuais e funcionais em **desktop e mobile**.
- Atualizar automaticamente `docs/07_CHANGELOG.md` (e `docs/06_TAREFAS.md`, `docs/08_ERROS.md` ou `docs/03_DECISOES_TECNICAS.md`, conforme aplicável).
