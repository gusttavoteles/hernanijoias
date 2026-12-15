# Changelog

Todas as mudanças relevantes do catálogo da Hernani Joias ficam registradas aqui.
Formato inspirado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/).

## [1.0.0] · 2026-12-15

### Criado
- `index.html`: página única do catálogo com cabeçalho fixo, destaque (hero) com a logo HJ,
  seção de catálogo, seção "A loja", rodapé e a janela de galeria (lightbox).
- `css/style.css`: identidade visual preto ônix + dourado (tons extraídos da logo) + champanhe/marfim
  como cor complementar; layout mobile-first com grade de 2/3/4 colunas; animações suaves com respeito
  a "reduzir movimento".
- `js/app.js`: montagem da grade a partir dos dados, filtros por categoria, busca sem acentos,
  galeria por modelo (setas, miniaturas, contador, teclado, deslizar no celular, foco preso),
  botão "Tenho interesse" (WhatsApp ou Instagram), link direto `#modelo=<id>` e troca automática
  para imagem ilustrativa quando uma foto não é encontrada.
- `data/produtos.js`: arquivo de dados com configuração da loja (Instagram, WhatsApp), categorias e
  12 modelos de exemplo (anéis, alianças, colares, brincos, pulseiras e pingente), todos com preço
  "Sob consulta" e sem fotos reais ainda.
- `img/logo/`: logo HJ enviada pela loja, redimensionada para logo (600 px), favicon (64 px),
  ícone do iPhone (180 px) e imagem de compartilhamento (512 px).
- `img/placeholders/`: ilustrações em SVG por categoria (anel, colar, brinco, pulseira, pingente),
  marcadas "Foto em breve · Imagem ilustrativa".
- `img/produtos/`: pasta onde ficam as fotos reais de cada modelo.
- `.nojekyll`: para publicação direta no GitHub Pages.
- `README.md`: documentação completa (como adicionar fotos e modelos, configurar WhatsApp, publicar).

### Pendente
- Fotos reais de cada modelo (substituir as ilustrações).
- Número de WhatsApp da loja em `data/produtos.js`.
- Conferir nomes, descrições e preços dos modelos de exemplo com o catálogo real da loja.
