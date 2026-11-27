# Portfolio, Dalila Miguel de Lima

Site estático (HTML + CSS + um pouco de JS), pronto para GitHub Pages. Não precisa de build.

Endereço final: **https://jalves-d.github.io/portfolio-dalilamiguel/**
(os QR codes do PDF "QR Dalila Miguel de Lima" apontam para este endereço, então mantenha o nome do repositório `portfolio-dalilamiguel`).

## Publicar (conta jalves-d)

1. No GitHub, crie um repositório **público** chamado `portfolio-dalilamiguel`, vazio (sem README, sem .gitignore).
2. No Terminal do Mac, dentro desta pasta:
   ```bash
   cd ~/Downloads/Portfolio_Dalila/sitio-github-pages
   git init
   git add .
   git commit -m "Portfolio de Dalila Miguel de Lima"
   git branch -M main
   git remote add origin https://github.com/jalves-d/portfolio-dalilamiguel.git
   git push -u origin main
   ```
   Se tiver o GitHub CLI: `gh repo create jalves-d/portfolio-dalilamiguel --public --source=. --push` substitui o passo 1 e o `remote add`/`push`.
3. No GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, branch `main`, pasta `/ (root)`. Salve.
4. Em um ou dois minutos o site fica em https://jalves-d.github.io/portfolio-dalilamiguel/. Teste os QR codes com o celular.

## Estrutura

- `index.html`: portada, projetos, "Sobre mí" e contato
- `proyectos/*.html`: uma página por projeto
- `img/`: imagens otimizadas para web (planos recortados sem carimbo, nomes de clientes ou endereços; sem planos da Marinha)
- `assets/`: estilos, script do visor de imagens, fontes (TeX Gyre Adventor e Fira Sans, licenças livres) e favicon
- `portfolio.pdf`: portfolio leve para download
- `cv.pdf`: currículo

## Editar o contato

Os dados de contato estão em `index.html`, na seção `id="contacto"` (lista `clist`).
