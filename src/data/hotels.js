// Placeholder images drawn as inline SVG, so no image files are needed.

const d = (t) => `${t} Rooms include air conditioning, free Wi-Fi and a daily breakfast. The front desk is open around the clock and airport pickup can be arranged on request.`;

const hotels = [
  { id: 1, title: "Marina Bay Residency", price: 4500, latitude: 13.0475, longitude: 80.2824, image: "/images/marina-bay.jpg", description: d("A seafront stay a short walk from Marina Beach, Chennai.") },
  { id: 2, title: "Ooty Pine Retreat", price: 3200, latitude: 11.4102, longitude: 76.695, image: "/images/ooty-pine.jpg", description: d("A quiet hill-station cottage surrounded by pine forest.") },
  { id: 3, title: "Coimbatore Grand", price: 2800, latitude: 11.0168, longitude: 76.9558, image: "/images/coimbatore-grand.jpg", description: d("A business hotel close to Gandhipuram bus stand.") },
  { id: 4, title: "Madurai Temple View", price: 2100, latitude: 9.9195, longitude: 78.1193, image: "/images/madurai-temple-view.jpg", description: d("Rooftop rooms with a view of the Meenakshi Amman Temple.") },
  { id: 5, title: "Kodaikanal Lake Inn", price: 3900, latitude: 10.2381, longitude: 77.4892, image: "/images/kodaikanal-lake-inn.jpg", description: d("Lake-facing rooms and a fireplace lounge.") },
  { id: 6, title: "Pondicherry White Town Villa", price: 5600, latitude: 11.9339, longitude: 79.8306, image: "/images/pondicherry-villa.jpg", description: d("A restored French-colonial villa in the heritage quarter.") },
  { id: 7, title: "Mahabalipuram Shore Resort", price: 6200, latitude: 12.6208, longitude: 80.1928, image: "/images/mahabalipuram-resort.jpg", description: d("Beachfront cottages near the Shore Temple.") },
  { id: 8, title: "Yercaud Coffee Estate Stay", price: 1800, latitude: 11.7753, longitude: 78.2093, image: "/images/yercaud-coffee-estate.jpg", description: d("A homestay inside a working coffee plantation.") },
];

export default hotels;
