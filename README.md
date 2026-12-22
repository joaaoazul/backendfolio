# joaoazul.dev

Site estático em português e inglês. Sem base de dados, sem cookies e sem dependências no browser.

- `fontes/`: textos (`fonte.html`, `fonte-en.html`), interações (`site.js`), imagens e CV.
- `python monta.py`: gera `site/` e `vercel.json`. Precisa de Pillow.
- `site/`: o que o Vercel publica.

## Testar

```bash
npm i --no-save playwright-core
python testes/servir.py 8099 200 &
node testes/aspeto.mjs & node testes/interacoes.mjs
```

Usam o Edge instalado. `aspeto.mjs` abre as duas línguas em seis tamanhos e falha se faltar uma imagem.
`interacoes.mjs` percorre os projetos, marca férias, joga a liga e faz as perguntas do treino.

A versão anterior, em Flask, está na etiqueta `flask-final`.
