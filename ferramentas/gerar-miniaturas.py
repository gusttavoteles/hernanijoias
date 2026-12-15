#!/usr/bin/env python3
"""Gera as miniaturas leves (WebP) usadas nos cards do catálogo.

Para cada foto img/produtos/<modelo>/<foto>.jpg cria, ao lado,
<foto>.card.webp com 640 px de largura. A foto original continua
sendo usada na galeria. Rode de novo sempre que adicionar fotos:

    python3 ferramentas/gerar-miniaturas.py

Requer Pillow (pip install pillow). Só cria as miniaturas que faltam
(ou que ficaram mais velhas que a foto original).
"""
import pathlib
import sys

from PIL import Image

RAIZ = pathlib.Path(__file__).resolve().parent.parent / "img" / "produtos"
LARGURA = 640

novas = 0
for foto in sorted(RAIZ.glob("*/*")):
    if foto.suffix.lower() not in (".jpg", ".jpeg", ".png") or ".card." in foto.name:
        continue
    destino = foto.with_name(foto.stem + ".card.webp")
    if destino.exists() and destino.stat().st_mtime >= foto.stat().st_mtime:
        continue
    with Image.open(foto) as img:
        img = img.convert("RGB")
        if img.width > LARGURA:
            img = img.resize((LARGURA, round(img.height * LARGURA / img.width)), Image.LANCZOS)
        img.save(destino, "WEBP", quality=80, method=6)
    novas += 1
    print("criada:", destino.relative_to(RAIZ.parent.parent))

print(f"{novas} miniatura(s) nova(s).", file=sys.stderr)
