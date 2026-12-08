# Documentação do Trilateration Map

Site de documentação construído com [Docusaurus](https://docusaurus.io/) e publicado em
https://wthallys.github.io/docs-trilateration-map/

```bash
npm install
npm run start   # servidor de desenvolvimento em http://localhost:3000/docs-trilateration-map/
npm run build   # gera o site estático em build/
npm run serve   # serve o build localmente
```

A publicação é automática: cada `git push` na branch `main` executa o workflow
`.github/workflows/deploy.yml`, que gera o build e o publica no GitHub Pages.

O código-fonte da aplicação documentada está em https://github.com/wthallys/Trilateration-Map
