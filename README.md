[🌎 Read in English](./README.md) | [🇧🇷 Leia em Português](./README.pt-BR.md)

# 🍽️ Random Meal Generator

A random meal generator that uses an external API to display complete recipes with **name, image, ingredients, instructions** and even a **YouTube video** of the preparation.

Project built with **HTML, CSS, JavaScript and PHP**.

---

## 🚀 Features

- 🔀 Generate a random meal by clicking the button.
- 📝 Display:
  - Recipe name
  - List of ingredients and measurements
  - Cooking instructions
  - Meal image
- ▶️ Show YouTube video of the recipe (when available).
- 🔄 Ability to generate new meals by clicking the button again.

---

## 🛠️ Technologies Used

- **HTML5** → Application structure
- **CSS3** → Styling
- **JavaScript (ES6+)** → DOM manipulation and API integration.
- **PHP** → API call handling

---

## 🌐 API Used

This project consumes the [TheMealDB API](https://www.themealdb.com/api.php), which provides recipes, ingredients, and related videos.

---

## 📂 Project Structure

/random-meal-generator
│── index.html # Main page
│── style.css # Application styles
│── includes/
│ └── functions.php # PHP script to fetch meals
└── README.md # Documentation

## Installation

1. Clone this repository:

```bash
    git clone https://github.com/sarahvjustino/Random-Meal-Generator.git
```

2. Start a local server (XAMPP, WAMP, Laragon, or PHP built-in server):

```bash
    php -S localhost:8000
```

3. Open in your browser:

```bash
    http://localhost:8000/index.html
```
