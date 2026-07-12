# 🍽️ React Recipe App

A responsive recipe finder application built with **React** and **Chakra UI**.

The app allows users to browse recipes, search for recipes by name or health labels, view detailed recipe information, and switch between light and dark mode.

## 🚀 Features

* Recipe overview page with all available recipes
* Recipe detail page for individual recipes
* Search recipes by:

  * Recipe name
  * Health labels (for example Vegan, Vegetarian, Gluten-Free)
* Displays:

  * Recipe image
  * Meal type
  * Dish type
  * Diet labels
  * Health labels
  * Cautions / allergens
  * Ingredients
  * Cooking time
  * Servings
  * Nutritional information
* Responsive design for desktop and mobile
* Light and dark mode support
* Hover effects on recipe cards

## 🛠️ Technologies

The project was built using:

* React
* Vite
* Chakra UI
* JavaScript
* CSS-in-JS styling with Chakra UI
* Edamam recipe dataset

## 📦 Installation

Clone the repository:

```bash
git clone https://github.com/Anni-png/react-recipe-app.git
```

Navigate into the project folder:

```bash
cd react-recipe-app
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The application will be available at the local development URL shown in your terminal.

## 📁 Project Structure

```
src
├── components
│   └── ui
│       └── color-mode.jsx
├── pages
│   ├── RecipeListPage.jsx
│   └── RecipePage.jsx
├── utils
│   └── data.js
├── App.jsx
└── main.jsx
```

## 🌙 Dark Mode

The application includes a light/dark mode toggle using Chakra UI and `next-themes`.

The selected theme follows the user's system preference on the first visit and can be changed with the theme switch button.

## 📱 Responsive Design

The layout adapts to different screen sizes:

* Mobile: single-column recipe cards
* Tablet: multiple columns
* Desktop: full recipe grid layout

## 🎯 Purpose

This project was created as part of a React learning exercise to practice:

* Components
* Props
* State management
* Conditional rendering
* Array methods (`map`, `filter`)
* Responsive UI design
* Working with external datasets

## 👩‍💻 Author

Created by **Anni-png**

GitHub:
https://github.com/Anni-png

