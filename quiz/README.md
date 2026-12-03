HUAN Coffee Website Rehaul

1. Project Overview

HUAN Coffee is a coffee business in the Philippines. This project is a frontend website redesign created to improve how customers explore the business, browse its coffee menu, and learn about the brand.

The rehaul focuses on a clean, modern, and responsive design while keeping the coffee shop's identity and products at the center of the experience.

2. Business Background and Reason for the Rehaul

HUAN Coffee was selected as the subject of this website rehaul because it is an existing coffee business with an established online presence.

The goal of this project is to improve the website's presentation and usability through a more organized layout, clearer navigation, and a better way to showcase its products.

The redesign uses a premium coffee-inspired visual style with warm cream backgrounds, charcoal elements, and coffee-brown accents.

Current Business Website: https://huancoffee.shop/

3. Pages and Routes

Route| Page| Description
"/"| Home| Introduces HUAN Coffee, displays the main banner, and features selected drinks.
"/menu"| Menu| Displays the available sample coffee products.
"/about"| About| Presents the brand introduction and story.
"/product/:id"| Product Details| Displays the selected product's image, name, description, price, and rating.

4. Features

- Responsive layout for desktop and mobile screens.
- Single-page application navigation using React Router.
- Homepage with a promotional hero section.
- Featured coffee products.
- Menu page displaying product information.
- Individual product detail pages.
- Reusable product card and rating components.
- Sample product data stored locally in JavaScript.
- Consistent coffee-inspired color palette and styling.

5. Technologies Used

- React – Builds the user interface using reusable components.
- Vite – Provides the development server and production build tools.
- JavaScript – Handles application logic and sample product data.
- Bootstrap – Provides responsive layout and utility classes.
- Bootswatch – Provides a Bootstrap theme foundation.
- React Router DOM – Handles navigation between pages.
- CSS – Applies custom styling and visual design.

6. Project Requirements

- Frontend-only implementation.
- No backend or database connection.
- Sample product information is used for demonstration.
- The website is designed to be responsive and accessible across common screen sizes.

7. Installation and Setup

Prerequisites

Install the following before running the project:

- Node.js
- npm
- Git

Clone the Repository

Open a terminal and run:

git clone YOUR_REPOSITORY_URL

Navigate to the project directory:

cd startup-rehaul-app/quiz

Install Dependencies

npm install

Run the Development Server

npm run dev

Open the local URL shown in the terminal, usually:

http://localhost:5173

Build for Production

npm run build

Run the Linter

npm run lint

8. Notes

This project is an academic website rehaul exercise. Product ratings and product information displayed on the redesigned website are sample data for demonstration purposes and should not be interpreted as verified customer reviews or current business offers.