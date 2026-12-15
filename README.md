# Hernani Joias · Catálogo Online

Catálogo online da **Hernani Joias** ([@hernanijoias](https://instagram.com/hernanijoias)), loja especializada em ouro. O catálogo mostra **alianças** (por estilo) e alguns **anéis**.
Site estático (HTML, CSS e JavaScript puros), sem dependências e pronto para publicar no **GitHub Pages**.

## O que o catálogo faz

Visual claro e minimalista de joalheria (fundo branco, tipografia serifada espaçada, fotos em fundo off-white),
com o layout de uma vitrine de e-commerce de joias como referência.

- **Cabeçalho**: logo HJ no canto superior esquerdo, **HERNANI JOIAS** centralizado, ícones de busca,
  favoritos e Instagram à direita, e menu de estilos de aliança logo abaixo.
- **Banner de noivos** ("O seu para sempre começa com um sim") com botão que leva às alianças.
- **Atalhos "Escolha o estilo da aliança"**: Lisas, Com frisos, Com pedras e Texturizadas.
- **Grade de alianças** responsiva: 2 colunas no celular e 3 no computador.
- **Filtros** na lateral (no celular, numa gaveta pelo botão "Filtrar"): estilo, Novidades e
  Meus favoritos. **Ordenação** por relevância, novidades, nome ou preço.
- **Favoritos**: o coração em cada joia salva o modelo no navegador do cliente.
- **Galeria por modelo**: ao tocar/clicar na foto, abre uma janela com **todas as fotos daquele modelo**,
  com setas, miniaturas, contador (ex.: 2 / 3), teclado (← → e Esc) e deslizar com o dedo no celular.
- **Busca** pela lupa do topo, por nome, material ou descrição (ignora acentos).
- **Botão "Fazer pedido"** em cada card e na galeria: abre o WhatsApp da loja com a mensagem pronta
  citando o modelo (ou, se o WhatsApp não estiver configurado, a conversa do Instagram).
- **Link direto para um modelo**: `index.html#modelo=<id>` já abre a galeria daquele modelo (bom para compartilhar).
- **Imagens ilustrativas** marcadas como "Foto em breve" enquanto as fotos reais não forem adicionadas.
- Acessibilidade: navegação por teclado, foco preso dentro da galeria, textos alternativos e respeito a
  "reduzir movimento" do sistema.

## Identidade visual

| Papel | Cor | Uso |
|---|---|---|
| Branco | `#FFFFFF` | Fundo principal |
| Off-white | `#F8F6F2` | Fundo das fotos, galeria e diferenciais |
| Champanhe | `#EFE8DC` | Banner de noivos e linhas |
| Grafite / preto | `#1C1B19` / `#141414` | Textos, botões e faixa superior |
| Dourado (da logo HJ) | `#D9A021` e `#9C6A0E` (texto) | Destaques, selos, favoritos, menu ativo, contorno de foco |
| Cinzas de texto | `#6B655B` e `#736C61` | Textos de apoio (contraste mínimo 4,5:1) |
| Verde WhatsApp | `#1A7F45` | Botão "Fazer pedido" |

Tipografia: **Cormorant Garamond** (títulos, elegante e serifada) + **Inter** (textos, leitura fácil).
A logo (monograma HJ dourado) está em `img/logo/`. No site é usada a versão com fundo transparente
(`hj-logo-transparente.png`), feita a partir da logo original para combinar com o fundo branco. No cabeçalho
e no rodapé vai uma cópia leve dela, `hj-logo-144.webp`.

## Estrutura de pastas

```
index.html              Página do catálogo
css/style.css           Estilos (paleta e layout)
js/app.js               Grade, filtros, busca e galeria
data/produtos.js        >>> DADOS DAS JOIAS (o arquivo que você edita) <<<
img/logo/               Logo HJ, favicon e ícones
img/banner/             Ilustração do banner de noivos (e a foto, quando houver)
img/placeholders/       Imagens ilustrativas por categoria
img/produtos/           Coloque aqui as fotos reais (uma pasta por modelo)
ferramentas/            gerar-miniaturas.py (cria as fotos leves dos cards)
.nojekyll               Faz o GitHub Pages servir os arquivos como estão
docs/VERSOES.md         Versões salvas do site e como voltar a elas
.claude/skills/         Skill de UI/UX usada pelo Claude (não faz parte do site)
```

## Como adicionar ou trocar as fotos de um modelo

1. Crie uma pasta com o `id` do modelo dentro de `img/produtos/`.
   Ex.: `img/produtos/anel-solitario-classico/`
2. Coloque as fotos lá (JPG ou WEBP, de preferência **quadradas**, por volta de 1200 × 1200 px e até ~300 KB).
3. Em `data/produtos.js`, preencha o campo `fotos` do modelo na ordem desejada. A primeira é a capa:

```js
fotos: [
  "img/produtos/anel-solitario-classico/1.jpg",
  "img/produtos/anel-solitario-classico/2.jpg",
  "img/produtos/anel-solitario-classico/3.jpg",
],
```

Se um caminho estiver errado, o site mostra a imagem ilustrativa em vez de uma imagem quebrada.

4. Gere as **miniaturas leves** dos cards (WebP de 640 px, cerca de 20 KB cada):

```bash
python3 ferramentas/gerar-miniaturas.py
```

Ele cria `1.card.webp` ao lado de `1.jpg` e só faz as que faltam. Os cards usam a miniatura e a galeria
usa a foto original. Se esquecer este passo, o site continua funcionando com a foto original, só fica
mais pesado no celular.

## Como adicionar um novo modelo

Copie um bloco `{ ... }` em `data/produtos.js`, cole logo abaixo e altere os campos:

| Campo | Exemplo | Observação |
|---|---|---|
| `id` | `"anel-coracao"` | Único, sem espaços nem acentos |
| `nome` | `"Anel Coração"` | Nome exibido |
| `categoria` | `"friso"` | estilo: `lisa`, `friso`, `pedra`, `texturizada` ou `anel` |
| `material` | `"Ouro 18k"` | |
| `peso` | `"2,4 g"` | Deixe `""` para não mostrar |
| `preco` | `1890` ou `null` | `null` mostra "Sob consulta" |
| `descricao` | `"..."` | Texto curto da galeria |
| `selos` | `["Novidade"]` | Opcional, aparece no canto da foto. "Novidade" também ativa o filtro Novidades |
| `noivos` | `true` | Opcional, coloca o modelo na coleção Noivos |
| `fotos` | `[...]` | Veja a seção acima |

## Trocar a ilustração do banner de noivos por uma foto

Salve a foto em `img/banner/` (de preferência horizontal, 4:3, por volta de 1600 × 1200 px) e informe o caminho
no topo de `data/produtos.js`:

```js
bannerNoivos: "img/banner/noivos.jpg",
```

Use apenas fotos próprias da loja ou com direito de uso.

## Configurar o WhatsApp

No topo de `data/produtos.js`, preencha o número com DDI + DDD, só números:

```js
whatsapp: "5511999998888",
```

O número atual é o da loja, +55 62 9153-9754 (`556291539754`). Com o número preenchido, o botão
"Fale conosco" e os botões "Fazer pedido" abrem o WhatsApp.

## Ver no computador

Basta abrir o `index.html` no navegador (funciona com duplo clique, sem servidor).

## Publicar no GitHub Pages

1. No GitHub, abra **Settings → Pages**.
2. Em **Source**, escolha **Deploy from a branch**, branch `main` e pasta `/ (root)`. Salve.
3. Em alguns minutos o catálogo fica disponível em `https://gusttavoteles.github.io/hernanijoias/`.

> Em repositórios privados, o GitHub Pages exige um plano pago. Com o repositório público ele é gratuito.

## Skill de UI/UX para o Claude

A pasta `.claude/skills/ui-ux-pro-max/` traz a skill **UI/UX Pro Max**
([nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill), licença MIT).
Quando o Claude trabalha neste repositório, ele carrega a skill sozinho em tarefas de visual, layout,
tipografia, cores, acessibilidade e experiência de uso, e consulta a base de estilos, paletas e boas práticas
que vem com ela (scripts em Python 3, sem dependências). A skill não é usada pelo site e não muda nada para
quem visita o catálogo. A origem e a licença estão em `ORIGEM.md` e `LICENSE`, dentro da própria pasta.

## Histórico de mudanças

Veja o [CHANGELOG.md](CHANGELOG.md).

## Versões salvas

O estado do site antes da skill de UI/UX (catálogo 4.6.0) fica guardado no commit `340d63c` da `main`.
O que ela contém e como voltar a ela está em [docs/VERSOES.md](docs/VERSOES.md).
