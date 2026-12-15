# Versões salvas do catálogo

Pontos do site guardados para poder voltar a eles depois, se for preciso.

## Catálogo 4.6.0 · 2026-12-15

Estado do site antes de adicionar a skill de UI/UX ao repositório e antes de qualquer mudança de visual feita com ela.

- **Commit:** `340d63c320be3951aedd3416b82a7f9e36a36df9` (merge do PR #8 na `main`). Ele fica para sempre no
  histórico da `main`, então serve como ponto de volta.
- **Ver no GitHub:** https://github.com/gusttavoteles/hernanijoias/tree/340d63c320be3951aedd3416b82a7f9e36a36df9
- **Tag (opcional):** para dar um nome fácil a esse ponto, crie no GitHub em **Releases → Draft a new release**,
  com a tag `v4.6.0-catalogo-atual` apontando para o commit acima. Os comandos abaixo funcionam com ou sem a tag.

### O que essa versão tem

- **53 peças** no catálogo (`data/produtos.js`): 24 com pedras, 10 texturizadas, 9 lisas, 7 com frisos e 3 anéis.
  As 5 últimas (do fornecedor) entraram na 4.6.0 com selo "Novidade".
- Visual claro de joalheria: fundo branco e off-white, dourado da logo HJ, Cormorant Garamond + Inter.
- Cabeçalho com logo HJ, busca, favoritos e Instagram; menu de estilos.
- Banner de noivos ("O seu para sempre começa com um sim") e atalhos por estilo de aliança.
- Grade responsiva (2 colunas no celular, 3 no computador), filtros, ordenação, favoritos e busca.
- Galeria por modelo com setas, miniaturas, teclado e deslize, e link direto `#modelo=<id>`.
- Botão "Fazer pedido" pelo WhatsApp da loja (`556291539754`), com o Instagram como alternativa.
- Fotos de estúdio em fundo branco e preto com logo HJ.

O histórico completo de cada mudança até aqui está no [CHANGELOG.md](../CHANGELOG.md), da 1.0 à 4.6.0.

### Como voltar a essa versão

**Só olhar ou baixar:** abra o link acima e use **Code → Download ZIP**. Abrindo o `index.html` do ZIP
no navegador, o site aparece exatamente como era.

**No computador, sem mexer na `main`:**

```bash
git fetch origin
git switch -c volta-catalogo 340d63c
```

**Voltar o site publicado para essa versão** (desfaz as mudanças posteriores com um commit novo, sem apagar histórico):

```bash
git switch main
git pull
git restore --source 340d63c -- index.html css js data img
git commit -m "Volta o site para o catálogo 4.6.0"
git push
```

Depois do push, o GitHub Pages publica de novo em alguns minutos. A pasta `.claude/` (skill do Claude) não faz
parte do site e pode ficar como está.
