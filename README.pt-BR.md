[🌎 Read in English](./README.md) | [🇧🇷 Leia em Português](./README.pt-BR.md)

# 🍽️ Random Meal Generator

Um gerador de refeições aleatórias que utiliza uma API externa para exibir receitas completas com **nome, imagem, ingredientes, instruções** e até mesmo um **vídeo do YouTube** com o preparo.

Projeto desenvolvido com **HTML, CSS, JavaScript e PHP**.

---

## 🚀 Funcionalidades

- 🔀 Gerar uma refeição aleatória ao clicar no botão.
- 📝 Exibir:
  - Nome da receita
  - Lista de ingredientes e medidas
  - Modo de preparo
  - Imagem da refeição
- ▶️ Exibir vídeo do YouTube da receita (quando disponível).
- 🔄 Possibilidade de gerar novas refeições ao clicar novamente no botão.

---

## 🛠️ Tecnologias utilizadas

- **HTML5** → Estrutura da aplicação
- **CSS3** → Estilização
- **JavaScript (ES6+)** → Manipulação da DOM e integração com a API
- **PHP** → Intermediação da chamada para a API

---

## 🌐 API Utilizada

Este projeto consome a [TheMealDB API](https://www.themealdb.com/api.php), que fornece receitas, ingredientes e vídeos relacionados.

---

## 📂 Estrutura do Projeto

/random-meal-generator
│── index.html # Página principal
│── style.css # Estilos da aplicação
│── includes/
│ └── functions.php # Script PHP para buscar a refeição
└── README.md # Documentação

## Instalação

1. Clone este repositório:

```bash
    git clone https://github.com/sarahvjustino/Random-Meal-Generator.git
```

2. Inicie um servidor local (pode ser XAMPP, WAMP, Laragon ou PHP nativo):

```bash
    php -S localhost:8000
```

3. Acesse no navegador:

```bash
    http://localhost:8000/index.html
```
