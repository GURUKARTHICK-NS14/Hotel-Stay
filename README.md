# StayList – Hotel Listing Management

A responsive single page application to manage hotel listings, built as part of the Namlatech assignment. It works on the frontend with dummy data, so no backend is needed.

## Features

- Add, edit and delete hotels (one reusable form for add and edit)
- Image upload with preview
- Form validation for image, title, description, latitude, longitude and price
- Hotel cards with image, title, price and short description
- Search by title and filter by price range (both work together)
- Pagination (4 hotels per page)
- Delete success popup
- Detail page with full information and a map using latitude and longitude
- Dynamic page title and meta description using React Helmet
- Alt text on all images
- Responsive on desktop, tablet and mobile

## Tech Stack

- React (Vite)
- Redux (plain Redux, no Redux Toolkit)
- React Router
- React Helmet
- HTML, CSS, JavaScript

## Getting Started

```bash
git clone https://github.com/GURUKARTHICK-NS14/Hotel-Stay.git
cd Hotel-Stay
npm install
npm run dev
```

Open `http://localhost:5173` in the browser.

## Project Structure

```
src/
├── components/   Navbar, HotelCard, HotelForm, Pagination, Footer
├── pages/        HotelList, HotelDetails, HotelFormPage
├── redux/        actions.js, reducers.js, store.js
├── data/         hotels.js (dummy data)
└── styles/       styles.css
```

## How Redux is used

- **actions.js** – describes what happened (add, update, delete a hotel)
- **reducers.js** – decides how the hotel list changes for each action
- **store.js** – holds the hotel state for the whole app

## Notes

- Data is stored in Redux only, so it resets on page refresh.
- Uploaded images are converted to base64 using `FileReader` for preview and display.
- The map is an embedded Google Maps view built from the hotel's latitude and longitude, so no map library is used.
