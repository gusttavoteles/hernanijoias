# Hernani Joias · Catálogo Online

Catálogo online da **Hernani Joias** ([@hernanijoias](https://instagram.com/hernanijoias)), loja especializada em ouro.
Site estático (HTML, CSS e JavaScript puros), sem dependências e pronto para publicar no **GitHub Pages**.

## O que o catálogo faz

- **Grade de joias** responsiva: 2 colunas no celular, 3 no tablet e 4 no computador.
- **Galeria por modelo**: ao tocar/clicar na foto, abre uma janela com **todas as fotos daquele modelo**,
  com setas, miniaturas, contador (ex.: 2 / 3), teclado (← → e Esc) e deslizar com o dedo no celular.
- **Filtro por categoria** (Anéis, Alianças, Colares, Brincos, Pulseiras, Pingentes) e **busca** por nome ou material
  (ignora acentos).
- **Botão "Tenho interesse"** em cada modelo: abre o WhatsApp com a mensagem pronta citando o modelo
  ou, se o WhatsApp não estiver configurado, a conversa do Instagram.
- **Link direto para um modelo**: `index.html#modelo=<id>` já abre a galeria daquele modelo (bom para compartilhar).
- **Imagens ilustrativas** marcadas como "Foto em breve" enquanto as fotos reais não forem adicionadas.
- Acessibilidade: navegação por teclado, foco preso dentro da galeria, textos alternativos e respeito a
  "reduzir movimento" do sistema.

## Identidade visual

| Papel | Cor | Uso |
|---|---|---|
| Preto ônix | `#0B0B0C` / `#141416` | Fundo principal e cards |
| Dourado (da logo HJ) | `#F6D86B` → `#E5A925` → `#A9730F` | Títulos, botões, destaques |
| Champanhe / marfim | `#F4EDE1` | Cor complementar: textos, selos e a seção "A loja" |

Tipografia: **Cormorant Garamond** (títulos, elegante e serifada) + **Inter** (textos, leitura fácil).
A logo (monograma HJ dourado) está em `img/logo/` e também é usada como favicon e ícone do celular.

## Estrutura de pastas

```
index.html              Página do catálogo
css/style.css           Estilos (paleta e layout)
js/app.js               Grade, filtros, busca e galeria
data/produtos.js        >>> DADOS DAS JOIAS (o arquivo que você edita) <<<
img/logo/               Logo HJ, favicon e ícones
img/placeholders/       Imagens ilustrativas por categoria
img/produtos/           Coloque aqui as fotos reais (uma pasta por modelo)
.nojekyll               Faz o GitHub Pages servir os arquivos como estão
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

## Como adicionar um novo modelo

Copie um bloco `{ ... }` em `data/produtos.js`, cole logo abaixo e altere os campos:

| Campo | Exemplo | Observação |
|---|---|---|
| `id` | `"anel-coracao"` | Único, sem espaços nem acentos |
| `nome` | `"Anel Coração"` | Nome exibido |
| `categoria` | `"anel"` | `anel`, `alianca`, `colar`, `brinco`, `pulseira` ou `pingente` |
| `material` | `"Ouro 18k"` | |
| `peso` | `"2,4 g"` | Deixe `""` para não mostrar |
| `preco` | `1890` ou `null` | `null` mostra "Sob consulta" |
| `descricao` | `"..."` | Texto curto da galeria |
| `selos` | `["Novidade"]` | Opcional, aparece no canto da foto |
| `fotos` | `[...]` | Veja a seção acima |

## Configurar o WhatsApp

No topo de `data/produtos.js`, preencha o número com DDI + DDD, só números:

```js
whatsapp: "5511999998888",
```

Com o número preenchido, o botão "Fale conosco" e o "Tenho interesse" passam a abrir o WhatsApp.

## Ver no computador

Basta abrir o `index.html` no navegador (funciona com duplo clique, sem servidor).

## Publicar no GitHub Pages

1. No GitHub, abra **Settings → Pages**.
2. Em **Source**, escolha **Deploy from a branch**, branch `main` e pasta `/ (root)`. Salve.
3. Em alguns minutos o catálogo fica disponível em `https://gusttavoteles.github.io/hernanijoias/`.

> Em repositórios privados, o GitHub Pages exige um plano pago. Com o repositório público ele é gratuito.

## Histórico de mudanças

Veja o [CHANGELOG.md](CHANGELOG.md).
