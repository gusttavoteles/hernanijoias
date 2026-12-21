# Changelog

Todas as mudanças relevantes do catálogo da Hernani Joias ficam registradas aqui.
Formato inspirado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/).

## [4.16.0] · 2026-12-21

### Adicionado
- **3 modelos novos na primeira fileira** do catálogo: Par de Alianças em Ouro Rosé com Friso e Pedras, Anel
  Espiral em Ouro Rosé com Pedras e Par de Anéis Espiral Tricolor e Cravejado. Fotos tratadas no padrão de estúdio
  (fundo branco e preto, logo HJ), com selo "Novidade" e miniaturas WebP.
- Na edição das fotos: a marca de outra joalheria gravada nas bordas dos anéis em espiral foi apagada. Os nomes dos
  modelos são descritivos e não usam o nome de outra marca.

## [4.15.0] · 2026-12-17

### Adicionado
- **4 modelos novos na primeira fileira** do catálogo, na linha de alianças largas em espiral: pares Espiral com
  Gravação na Borda, Espiral Bicolor com Pedras, Espiral com Pirâmides e Pedras e Espiral Polidas com Pedras. Fotos
  tratadas no padrão de estúdio (fundo branco e preto, logo HJ), com selo "Novidade" e miniaturas WebP.
- Na edição das fotos: a marca de outra joalheria gravada nas bordas foi apagada, os nomes e a data gravados em um
  dos pares foram removidos (dados pessoais de clientes) e a marca de outra loja na tampa do estojo foi cortada.
  Os nomes dos modelos são descritivos e não usam o nome de outra marca.

## [4.14.0] · 2026-12-17

### Removido
- **Modelos repetidos.** O catálogo passa de 101 para 96 modelos. Saíram 5 cards que repetiam a foto (ou a mesma
  peça) de outro card; ficou sempre a versão com a foto mais limpa ou mais nítida:
  - Par de Alianças Chanfradas Largas II (mesma foto de Par de Alianças Chanfradas Largas).
  - Par de Alianças com Frisos e Pedras Laterais II (mesma foto de Par de Alianças com Frisos e Pedras Laterais).
  - Par de Alianças Finas Gravadas com Pedras (mesma foto de Par de Alianças Delicadas com Pedras).
  - Par de Alianças com Dois Frisos, foto no mármore (mesma peça e mesma foto de Par de Alianças com Frisos e
    Recortes, que tem o recorte em estúdio, mais limpo).
  - Par de Alianças com Friso Central e Pedra (mesma peça de Par de Alianças com Friso e Pedra Quadrada, que tem a
    foto mais nítida).
- **Foto repetida dentro de um card**: Par de Alianças com Dois Frisos mostrava também a foto do Par de Alianças
  Jateadas com Dois Frisos, que é outro modelo (jateado). A foto saiu desse card e continua no card jateado.
- `ferramentas/ordem-repetidos.json`, que mandava as cópias para o final, não é mais usado: fotos repetidas não
  viram mais cards separados.

## [4.13.1] · 2026-12-15

### Alterado
- **Cards repetidos separados**: nos 5 pares de fotos repetidas, o card original fica no topo do catálogo e a
  cópia vai para o final, em vez de aparecerem lado a lado. A lista dos pares fica em
  `ferramentas/ordem-repetidos.json` e vale também para os próximos lotes.

## [4.13.0] · 2026-12-15

### Adicionado
- **3 modelos novos** com fotos de estúdio (fundo branco e preto, logo HJ), selo "Novidade", botão de pedido e
  miniaturas WebP, encaixados na ordem por nitidez: pares Retas Finas Chanfradas, Largas Jateadas com Pedras e
  Abauladas com Ponto de Luz.

## [4.12.0] · 2026-12-15

### Adicionado
- **13 modelos novos** com fotos de estúdio (fundo branco e preto, logo HJ), selo "Novidade", botão de pedido e
  miniaturas WebP, encaixados na ordem por nitidez: Aliança Reta Polida, Aliança Reta com Friso Central, Aliança
  Masculina com Frisos e os pares Abauladas com Frisos Laterais, com Friso e Fileira de Pedras, Largas Escovadas com
  Pedras, com Friso Central e Pedra, com Coração Vazado e Pedras, Finas Gravadas com Pedras, com Pedras e Anel
  Solitário, Retas Chanfradas, com Dois Frisos e Jateadas com Friso e Pedra.

## [4.11.0] · 2026-12-15

### Adicionado
- **10 modelos novos** com fotos de estúdio (fundo branco e preto, logo HJ), selo "Novidade", botão de pedido e
  miniaturas WebP, encaixados na ordem por nitidez: Aliança Chanfrada com Friso em Ouro Branco e os pares Jateadas
  com Três Frisos, com Frisos e Fileira de Pedras, Jateadas com Cortes em X, Largas com Faixas Jateadas, Retas com
  Duas Pedras, Diamantadas com Friso Duplo, Abauladas com Friso Central, Matelassê Diamantadas e Bicolor com Pedras.

## [4.10.0] · 2026-12-15

### Adicionado
- **12 modelos novos** com fotos de estúdio (fundo branco e preto, logo HJ), selo "Novidade", botão de pedido e
  miniaturas WebP: Par de Alianças Polidas com Curva de Pedras, Finas com Friso Lateral, Chanfradas Largas II,
  com Friso e Pedra Quadrada, com Frisos e Pedras Laterais II, Abauladas Polidas, Clássicas Finas, Jateadas
  Chanfradas, Finas com Cortes Diagonais, Retas Polidas II e Polidas e Jateadas com Friso; e a Aliança Fina com
  Pedras em Canaleta. Duas são fotos novas de modelos que já estavam no site; a loja pediu para entrarem como
  cards próprios.
- Os modelos novos entraram na posição de nitidez correspondente (ordem padrão por nitidez, versão 4.9.0).

### Não incluído
- Par de alianças chanfradas com "REISMAN" gravado por dentro (marca de outra joalheria).

## [4.9.0] · 2026-12-15

### Alterado
- **Fotos mais nítidas primeiro.** Na ordem padrão (Relevância), as peças agora aparecem da foto mais nítida para a
  mais suave, e dentro de cada peça a foto mais nítida virou a capa. A nitidez foi medida de forma objetiva em cada
  foto publicada: nas bordas mais fortes da peça, a razão entre o Laplaciano e o gradiente (bordas finas e definidas
  dão valor alto; fotos ampliadas de originais pequenos ou desfocados dão valor baixo). Peças com várias fotos usam a
  nota da melhor foto.
- No topo: Trio de Alianças com Anel Solitário, Par de Alianças com Aparador Cravejado, Trio Diamantado com Anel Solitário, Par de Alianças Chanfradas Largas, Par de Alianças Facetadas.
- No fim: Par de Alianças Chanfradas Escovadas, Par de Alianças Diamantadas Quadriculadas, Par de Alianças Retas Finas, Par de Alianças Escovadas com Friso, Par de Alianças Lapidadas Geométricas.

## [4.8.0] · 2026-12-15

### Adicionado
- **10 modelos novos** com fotos de estúdio (fundo branco e preto, logo HJ), selo "Novidade", botão de pedido
  e miniaturas WebP (`ferramentas/gerar-miniaturas.py`): Par de Alianças Chanfradas Escovadas, Jateadas com
  Bordas Chanfradas, Trançadas Cravejadas (3 fotos), Piramidais com Corte Diagonal, Diamantadas e Jateadas,
  com Espinha Diamantada, com Zigue-Zague Diamantado e com Estrelas Diamantadas; Aliança Jateada com Trança
  Central e Aliança com Friso Trançado. Fotos na mão ou no estojo mantiveram o cenário, tratado e emoldurado.

### Não incluído (envio de 15/12, 14h03)
- 9 fotos já publicadas antes (repetidas).
- Marcas de outras joalherias: anel com "Cartier" gravado e anel no modelo Bvlgari com as letras gravadas
  (mais a cópia da foto Bvlgari já recusada antes).
- Prints de outras lojas: foto com a marca d'água "PYTER", print de Reels ("Mozãooo, corre aqui!") e print
  de catálogo "7/10".

## [4.7.0] · 2026-12-15

Revisão de UI/UX feita com a skill UI/UX Pro Max. A identidade (branco + dourado, logo, título central,
banner de noivos e botão do WhatsApp) não mudou.

### Melhorado
- **Site bem mais leve no celular:** os cards agora usam miniaturas WebP de 640 px em vez da foto grande
  (1600 × 2000). Ao abrir o site no celular, as imagens baixadas caíram de cerca de 5,6 MB para 0,7 MB.
  A galeria continua mostrando a foto original em alta. As miniaturas são criadas por
  `ferramentas/gerar-miniaturas.py` (veja o README). A logo do cabeçalho e do rodapé também ganhou
  uma versão leve (109 KB → 7 KB).
- **Textos mais legíveis:** o cinza de apoio (contagem, trilha, filtros) passou de `#9A9387` para `#736C61`,
  e "Ouro 18k · Sob medida" nos cards ficou um pouco maior e mais escuro. Todos passam o contraste mínimo de 4,5:1.
- **Botões maiores para o dedo:** "Fazer pedido", "Filtrar", "Ordenar", favoritos e ícones do topo com 44 px.
- **Verde do WhatsApp** um tom mais escuro (`#1A7F45`), para o texto branco ler melhor.
- **Selos maiores:** "Novidade", "Ver fotos" e "Imagem ilustrativa" saíram de ~9 px para ~11 px.
- **Teclado:** o contorno de foco usa o dourado escuro, que agora aparece bem sobre o branco.
  Bordas das caixas de filtro e do campo de ordenar também ficaram mais visíveis.

### Alterado
- As opções "Menor preço" e "Maior preço" ficam escondidas enquanto nenhuma peça tiver preço
  (hoje todas estão "Sob consulta"). Elas voltam sozinhas quando houver preços em `data/produtos.js`.

### Corrigido
- Miniaturas da galeria anunciadas corretamente para leitores de tela.
- Removido um estilo solto no filtro escondido de "Noivos".

## [Ferramentas] · 2026-12-15

### Adicionado
- **Skill UI/UX Pro Max** em `.claude/skills/ui-ux-pro-max/`, copiada sem alterações do projeto
  [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (licença MIT,
  mantida em `LICENSE` na pasta). O Claude passa a usá-la sozinho nas próximas mudanças de visual do site.
  O site em si não mudou.
- **Versão salva do catálogo:** o commit `340d63c` guarda o site como estava antes da skill
  (catálogo 4.6.0, 53 peças). O que ela tem e como voltar a ela está em [docs/VERSOES.md](docs/VERSOES.md).

## [4.6.0] · 2026-12-15

### Adicionado
- **5 modelos novos do fornecedor** com fotos de estúdio (fundo branco e preto, logo HJ), selo "Novidade"
  e botão de pedido: Par de Alianças Abauladas Clássicas, Par de Alianças com Friso e Meia Aliança
  Cravejada, Par de Alianças Retas Largas Polidas, Aliança Reta com Anel Solitário de Seis Garras e
  Aliança com Friso e Anel Solitário Cravejado.
- A pedido da loja, o coração gravado na parte interna das peças (marca do fornecedor) foi apagado das fotos.

## [4.5.0] · 2026-12-15

### Adicionado
- **Par de Alianças Retas Finas** (estilo Lisas), com fotos de estúdio em fundo branco e preto e logo HJ.
  A pedido da loja, o coração gravado na parte interna das alianças foi apagado da foto. A foto original é
  pequena (261 × 261 px), então a versão ampliada fica um pouco mais suave que as demais.

## [4.4.0] · 2026-12-15

### Adicionado
- **5 peças novas** com fotos de estúdio (fundo branco e preto, logo HJ), selo "Novidade" e botão de pedido:
  Trio Diamantado com Anel Solitário, Par de Alianças Jateadas com Frisos e Pedras, Par de Alianças Largas
  Jateadas com Coração Vazado, Par de Alianças Finas Tradicionais (foto no estojo, com o cenário tratado)
  e Anel Diamantado Abaulado (categoria Anéis).

## [4.3.0] · 2026-12-15

### Adicionado
- Os anéis voltaram ao catálogo, a pedido da loja: **Anel Chuveiro Cravejado** (2 fotos) e **Anel Diamantado
  em Camadas**, com as mesmas fotos de estúdio de antes e botão "Fazer pedido".
- Categoria **Anéis** no menu e nos filtros, ao lado dos estilos de aliança.

### Alterado
- "Todas as alianças" passou a "Todas as peças", já que o catálogo voltou a ter anéis.

### Conferido
- As 31 fotos do envio de 15/12 (WhatsApp 08.54) são cópias exatas das fotos de 11/12: nenhuma foto nova.
  Continuam fora as 3 com a marca Bvlgari e as 2 capturas de tela de outras lojas.

## [4.2.0] · 2026-12-15

### Adicionado
- **13 modelos novos de alianças** com fotos de estúdio (fundo branco e preto, logo HJ no topo), feitos a partir
  das fotos enviadas pela loja, com o selo "Novidade" e botão "Fazer pedido" pelo WhatsApp:
  Par de Alianças Largas com Frisos e Pedras, Delicadas com Pedras, Chanfradas com Anel Solitário,
  Chanfradas Largas, com Frisos e Pedras Laterais, com Friso e Volta Cravejada, Finas com Pedras em Onda,
  Retas com Fileira de Pedras, Escovadas com Friso, Côncavas Polidas, com Frisos e Recortes,
  com Aparador Cravejado e o Trio de Alianças com Anel Solitário.
- 9 fotos tiveram a peça recortada do fundo; 4 fotos (alianças em estojo ou sobre pedra) mantiveram
  o cenário original, tratadas e emolduradas no mesmo layout.
- Nenhuma dessas fotos tem marca de outra joalheria; as fotos com "VIVARA" gravado nas peças não foram usadas.

## [4.1.0] · 2026-12-15

### Alterado
- **Banner de noivos**: a ilustração das duas alianças foi trocada pela foto enviada pela loja, de uma mão
  com aliança e anel solitário (`img/banner/noivos.jpg`, recortada em 4:3 com foco na mão), configurada
  em `bannerNoivos` (`data/produtos.js`). A ilustração continua como reserva caso a foto não carregue.

## [4.0.0] · 2026-12-15

O catálogo passa a ser **somente de alianças**.

### Removido
- Os 10 modelos ilustrativos que não eram alianças: Anel Solitário Clássico, Anel Aparador Cravejado,
  Anel Chevalier Liso, Colar Gota Delicado, Corrente Cartier, Brinco Gota Clássico, Argola Média Polida,
  Pulseira Elos Portugueses, Pulseira Riviera e Pingente Coração.
- Anel Chuveiro Cravejado e Anel Diamantado em Camadas (e as fotos deles em `img/produtos/`).
- Atalhos "Para o grande dia" (Solitários, Brincos e Colares para noiva) e o item "Noivos" do menu,
  já que todas as peças são alianças.

### Alterado
- As categorias viraram **estilos de aliança**: Lisas, Com frisos, Com pedras e Texturizadas, no menu,
  nos filtros e nos novos atalhos "Escolha o estilo da aliança" (com fotos reais).
- "Todas as joias" virou "Todas as alianças"; título, descrição da página, faixa do topo e texto do
  banner falam só de alianças.
- "Conjunto Anel Solitário e Alianças" passou a se chamar "Par de Alianças com Anel Solitário".

### Adicionado
- Fotos que ainda não estavam no site, tratadas no mesmo estilo de estúdio (fundo branco e preto, logo HJ):
  - **Par de Alianças Diamantadas Quadriculadas** (novo, a partir de um dos vídeos enviados).
  - **Par de Alianças Lapidadas Geométricas** (novo).
  - **Aliança com Textura Piramidal e Anel Solitário** (novo).
  - Foto extra no Par de Alianças com Dois Frisos, no Par de Alianças Chanfradas Polidas e, a partir do
    outro vídeo, no Par de Alianças com Frisos Diagonais.
- Continuam fora do site 5 imagens: 2 capturas de tela de outras lojas (Instagram e site de outra
  joalheria) e 3 fotos de anéis com a marca Bvlgari, para não divulgar peças de terceiros como da Hernani Joias.

## [3.0.0] · 2026-12-15

### Adicionado
- **25 modelos novos com fotos de estúdio**, feitos a partir das fotos enviadas pela loja (WhatsApp, 11/12/2026):
  23 pares de alianças (tradicionais, retas, chanfradas, com friso, com pedra, jateadas, facetadas,
  diamantadas, com coração vazado e outras), o Conjunto Anel Solitário e Alianças, o Anel Chuveiro
  Cravejado e o Anel Diamantado em Camadas. Cada foto tem duas versões, fundo branco e fundo preto,
  com a logo HJ no topo (`img/produtos/<id>/N-fundo-branco.jpg` e `N-fundo-preto.jpg`, 1600 × 2000 px).
- Tratamento das fotos: barra do celular removida, peça recortada do fundo, ampliação, redução de ruído,
  nitidez, correção de cor do ouro, sombra suave e reflexo. Fotos com a joia na mão ou dentro de estojo
  foram mantidas com o cenário original, tratadas e emolduradas no mesmo layout.
- **Botão "Fazer pedido" (WhatsApp) em todos os cards**, com mensagem pronta citando o modelo e pedindo
  a disponibilidade. O botão da galeria virou "Fazer pedido no WhatsApp", em verde.
- Número de WhatsApp da loja configurado: +55 62 9153-9754 (`556291539754`).
- Todas as descrições terminam com "Peças feitas sob medida. Confira a disponibilidade no WhatsApp." e os
  cards mostram "Ouro 18k · Sob medida".

### Alterado
- Fotos dos cards no formato 4:5 (antes quadradas), para mostrar a logo e a peça inteiras.
- Os modelos ilustrativos "Aliança Tradicional 5 mm" e "Aliança Fosca com Friso" foram substituídos
  pelos modelos reais equivalentes (Par de Alianças Tradicionais Abauladas e Par de Alianças Foscas com
  Friso e Pedra). A Aliança Ranhurada passou para o topo da lista.

### Não incluído
- 3 fotos repetidas, 2 quadros de vídeo iguais a fotos já usadas e os 2 vídeos.
- 5 capturas de tela de Instagram, sites e anúncios de outras lojas, e 2 fotos de anéis com a marca
  Bvlgari gravada, para não divulgar como da Hernani Joias peças e fotos de terceiros.

## [2.1.0] · 2026-12-15

### Adicionado
- **Aliança Ranhurada** (`alianca-ranhurada`) no catálogo, coleção Noivos, com o selo "Novidade".
- Fotos de estúdio do modelo em `img/produtos/alianca-ranhurada/`: `1-fundo-branco.jpg` e
  `2-fundo-preto.jpg` (1600 × 2000 px). Feitas a partir de uma captura de tela do celular: barra do
  iPhone e botão de fechar removidos, alianças recortadas do fundo, ampliadas 3×, com redução de ruído,
  nitidez, correção de cor do ouro, sombra suave e reflexo; logo HJ dourada no topo e alianças embaixo.

## [2.0.0] · 2026-12-15

Novo visual claro, com o layout de uma vitrine de joalheria online como referência
(nenhum texto, imagem ou marca de terceiros foi copiado).

### Alterado
- Paleta trocada de preto e dourado para **branca**: branco, off-white, champanhe, grafite e detalhes
  em dourado da logo.
- Cabeçalho: **logo HJ no canto superior esquerdo** e **"HERNANI JOIAS" centralizado**; ícones de busca,
  favoritos e Instagram à direita; menu de categorias em caixa alta logo abaixo; faixa preta de aviso no topo.
- Cards no estilo vitrine: foto em fundo off-white, nome em serifa centralizado, material e preço;
  ao passar o mouse aparece "Ver N fotos" e, com fotos reais, a 2ª foto do modelo.
- Galeria (lightbox) em tons claros, com botão de favoritar.
- Busca passou para a lupa do topo e procura em todo o catálogo.
- Imagens ilustrativas refeitas em fundo claro.

### Adicionado
- **Banner de noivos** ("O seu para sempre começa com um sim") com ilustração de alianças entrelaçadas
  (`img/banner/aliancas.svg`) e botão para a coleção Noivos. A foto pode ser trocada em `bannerNoivos`.
- Seção **"Para o grande dia"** com atalhos para Alianças, Solitários, Brincos e Colares para noiva.
- **Filtros laterais** (gaveta no celular): categoria com contagem, Noivos, Novidades e Meus favoritos.
- **Ordenação**: relevância, novidades, nome, menor e maior preço ("Sob consulta" vai para o fim).
- **Favoritos** salvos no navegador, com contador no ícone do topo.
- Trilha de navegação (Início / categoria) e título da lista que muda conforme o filtro.
- Seção de diferenciais (ouro 18k, embalagem para presente, atendimento).
- `img/logo/hj-logo-transparente.png`: logo HJ com fundo transparente para o fundo branco.
- Campo `noivos: true` nos modelos e `bannerNoivos` na configuração (`data/produtos.js`).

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
