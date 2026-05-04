import React, { useState } from "react";
import "./App.css";

const propertiesData = [
  {
    id: 1,
    title: "Modern Villa",
    price: "₹1.2 Cr",
    location: "Jaipur",
    description: "3 BHK luxury villa with garden, parking and modern interior.",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 2,
    title: "Luxury Apartment",
    price: "₹80 Lakh",
    location: "Delhi",
    description: "2 BHK apartment in prime city location with lift & security.",
    image: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 3,
    title: "Beach House",
    price: "₹2 Cr",
    location: "Goa",
    description: "Sea-facing house with beautiful sunset view.",
    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 4,
    title: "Farm House",
    price: "₹60 Lakh",
    location: "Udaipur",
    description: "Peaceful farmhouse surrounded by greenery.",
    image: "https://images.unsplash.com/photo-1572120360610-d971b9d7767c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 5,
    title: "City Flat",
    price: "₹50 Lakh",
    location: "Mumbai",
    description: "1 BHK compact flat in busy city area.",
    image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=80",
  },
];

export default function RealEstateApp() {
  const [page, setPage] = useState("home");
  const [search, setSearch] = useState("");

  const filteredProperties = propertiesData.filter((property) =>
    property.title.toLowerCase().includes(search.toLowerCase()) ||
    property.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app-container">
      <header className="nav-bar">
        <div>
          <h1 className="app-title">A Happy Family</h1>
        </div>
        <div className="nav-buttons">
          <button
            onClick={() => setPage("home")}
            className={`nav-button ${page === "home" ? "active" : ""}`}>
            Home
          </button>
          <button
            onClick={() => setPage("search")}
            className={`nav-button ${page === "search" ? "active" : ""}`}>
            Search
          </button>
          <button
            onClick={() => setPage("about")}
            className={`nav-button ${page === "about" ? "active" : ""}`}>
            About
          </button>
        </div>
      </header>

      {page === "home" && (
        <main>
          <h2 className="page-title">Featured Homes</h2>
          <div className="card-grid">
            {propertiesData.map((property) => (
              <article key={property.id} className="property-card">
                <div className="image-card">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="property-image"
                  />
                </div>
                <div className="property-details">
                  <h3 className="property-title">{property.title}</h3>
                  <p className="property-location">{property.location}</p>
                  <p className="property-price">{property.price}</p>
                  <p className="property-description">{property.description}</p>
                </div>
              </article>
            ))}
          </div>
        </main>
      )}

      {page === "search" && (
        <main>
          <h2 className="page-title">Search Properties</h2>
          <input
            type="text"
            placeholder="Search by title or location..."
            className="search-input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="card-grid">
            {filteredProperties.map((property) => (
              <article key={property.id} className="property-card">
                <div className="image-card">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="property-image"
                  />
                </div>
                <div className="property-details">
                  <h3 className="property-title">{property.title}</h3>
                  <p className="property-location">{property.location}</p>
                  <p className="property-description">{property.description}</p>
                  <p className="property-price">{property.price}</p>
                </div>
              </article>
            ))}
          </div>
        </main>
      )}

      {page === "about" && (
        <section className="about-card">
          <h2 className="page-title">About This Project</h2>
          <p className="about-text">
            Welcome to A Happy Family — a friendly property finder made for families looking for their next home.
          </p>
          <p className="about-text">
            Contact us at <strong>+91 98765 43210</strong> or <strong>happyfamily@realhome.com</strong>.
          </p>
          <p className="about-text">
            Important: we focus on trusted listings, easy search features, and safe family-friendly homes.
          </p>
        </section>
      )}
    </div>
  );
}
