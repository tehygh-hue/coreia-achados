# coreia achados

Curadoria em português (PT-BR) de beleza, comida e casa coreana, ligada aos canais `@esecoreia` (Instagram, YouTube Shorts, TikTok). Site estático, sem build.

## Estrutura

```
index.html          página única: achados, critério, calculadora de importação, FAQ
assets/style.css    estilos (tema claro/escuro por [data-theme])
assets/app.js       tema, filtros, calculadora, leitura do links.json
assets/favicon.svg  ícone
links.json          links de afiliado por produto (id -> affiliate_url)
sitemap.xml         sitemap para Search Console
robots.txt          libera tudo e aponta o sitemap
```

## Como publicar o link de afiliado de um produto

1. Gere o link de rastreamento no AliExpress Portals (`s.click.aliexpress.com/...`).
2. Abra `links.json`, encontre o produto pelo `id` (o mesmo `data-product` do card) e preencha:

```json
"affiliate_url": "https://s.click.aliexpress.com/e/_XXXXXXX",
"status": "live"
```

3. Commit e push. O site lê o arquivo a cada carregamento — não precisa mexer no HTML.

Produto com `affiliate_url` vazio aparece como "Link em breve" e não recebe clique.

## Regra de conteúdo

- Preço sempre como faixa típica ("US$ 9–14"), nunca valor fixo: vendedor e câmbio mudam todo dia.
- Toda página com link de afiliado mantém a divulgação no rodapé (exigência de transparência e das próprias plataformas).
- Calculadora de imposto: alíquotas de dezembro/2026 (Remessa Conforme 0% até US$ 50, 60% − US$ 30 acima; ICMS 17%/20% por dentro; IOF 3,5%).
