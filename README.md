# Portfólio — Alessandro Coran Filho

**Cartão de visitas digital** – Site pessoal que centraliza meus projetos, demonstra minha evolução técnica e facilita o contato com recrutadores e parceiros de tecnologia.

<div align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel" />
</div>

<div align="center">
  <img src="imagens/captura-tela.png" alt="Captura de tela do portfólio" width="800" />
</div>

## Acessar o site

Hospedado gratuitamente na Vercel:

<div align="center">

**[portfolio-house-omega.vercel.app](https://portfolio-house-omega.vercel.app/)**

</div>

## Funcionalidades

- **Apresentação pessoal** – foto, bio e stack técnica na seção inicial
- **Projetos com filtros** – cards de projetos filtráveis por front-end e back-end (projetos full stack aparecem nos dois filtros), com links para o site e para o repositório de cada um
- **Habilidades técnicas** – ícones das tecnologias que estudo e utilizo
- **Tema claro e escuro** – alternância no cabeçalho com preferência salva no navegador (padrão: grafite escuro)
- **Textura e profundidade** – grain sutil e vignette em ambos os temas, evitando telas lisas de duas cores
- **Layout amplo** – conteúdo aproveita melhor a largura da página em monitores grandes, com gutters fluidos
- **Certificados** – certificados e comprovantes de participação em cursos, palestras e eventos técnicos
- **Seção de contato** – e-mail, GitHub e LinkedIn
- **Design responsivo** – adaptado para desktop, tablet e celulares
- **Animações de entrada** – elementos surgem suavemente ao rolar (respeitam `prefers-reduced-motion`)

## Tecnologias

- HTML5
- CSS3 (variáveis customizadas, Grid, Flexbox)
- JavaScript (tema, filtro de projetos, menu mobile, animações de entrada, sem frameworks)

## Estrutura do projeto

```
Portifolio/
├── index.html
├── css/
│   └── style.css
├── javascript/
│   └── script.js
├── vercel.json
└── imagens/
    ├── FotoPerfil.png
    ├── favicon.svg
    ├── captura-tela.png
    ├── icons/
    │   ├── css3.svg
    │   ├── git.svg
    │   ├── github.svg
    │   ├── html5.svg
    │   ├── java.svg

    │   ├── spring.svg
    │   └── sqlite.svg
    └── certificados/
        ├── certificado-blueplex-redes.png
        ├── certificado-claude-code.png
        ├── certificado-gdg-build-ai-angular.png
        ├── certificado-gdg-cloud-connect.png
        ├── certificado-ia-bradesco.png
        ├── certificado-palestra-fatec-mercado.png
        ├── certificado-palestra-nao-e-bug.png
        └── certificado-vertex-ai-prompt-design.png
```

## Como executar localmente

O site é estático e não depende de build. Basta abrir o `index.html` no navegador ou servir a pasta raiz do projeto (recomendado, pois os caminhos são absolutos):

```bash
# na raiz do projeto
python -m http.server 8080
# depois acesse http://localhost:8080
```
