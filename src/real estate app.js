import React, { useState } from "react";

const propertiesData = [
  {
    id: 1,
    title: "Modern Villa",
    price: "₹1.2 Cr",
    location: "Jaipur",
    description: "3 BHK luxury villa with garden, parking and modern interior.",
    image: "https://unsplash.com/photos/3d-render-of-house-exterior-at-sunset-EFG3KLaDtEE",
  },
  {
    id: 2,
    title: "Luxury Apartment",
    price: "₹80 Lakh",
    location: "Delhi",
    description: "2 BHK apartment in prime city location with lift & security.",
    image: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae",
  },
  {
    id: 3,
    title: "Beach House",
    price: "₹2 Cr",
    location: "Goa",
    description: "Sea-facing house with beautiful sunset view.",
    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
  },
  {
    id: 4,
    title: "Farm House",
    price: "₹60 Lakh",
    location: "Udaipur",
    description: "Peaceful farmhouse surrounded by greenery.",
    image: "https://images.unsplash.com/photo-1572120360610-d971b9d7767c",
  },
  {
    id: 5,
    title: "City Flat",
    price: "₹50 Lakh",
    location: "Mumbai",
    description: "1 BHK compact flat in busy city area.",
    image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb",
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
    <div className="min-h-screen bg-gray-100 max-w-7xl mx-auto p-6">
      {/* NAVBAR */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
        <h1 className="text-4xl font-extrabold text-blue-700">🏠 Real Estate App</h1>
        <div className="space-x-2">
          <button onClick={() => setPage("home")} className="bg-blue-100 text-white px-5 py-2 text-xl rounded-lg">Home</button>
          <button onClick={() => setPage("search")} className="bg-green-100 text-white px-5 py-2 text-xl rounded-lg">Search</button>
          <button onClick={() => setPage("about")} className="bg-purple-100 text-white px-5 py-2 text-xl rounded-lg">About</button>
        </div>
      </div>

      {/* HOME */}
      {page === "home" && (
        <div>
          <h2 className="text-3xl font-bold mb-6">Featured Homes</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {propertiesData.map((property) => (
              <div key={property.id} className="bg-white rounded-2xl shadow-lg overflow-hidden border">
                <div className="p-3 bg-gray-200 rounded-2xl">
                  <div className="w-full h-40 overflow-hidden rounded-xl border-2 border-gray-300">
                    <img
                      src={property.image}
                      alt={property.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-3xl font-bold">{property.title}</h3>
                  <p className="text-gray-600 text-xl">{property.location}</p>
                  <p className="text-green-600 font-bold text-2xl mt-1">{property.price}</p>
                  <p className="text-gray-500 text-lg mt-2">{property.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SEARCH */}
      {page === "search" && (
        <div>
          <h2 className="text-3xl font-bold mb-6">Search Properties</h2>

          <input
            type="text"
            placeholder="Search by title or location..."
            className="w-full p-4 mb-6 rounded-xl border text-2xl"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {filteredProperties.map((property) => (
              <div key={property.id} className="bg-white rounded-2xl shadow-lg overflow-hidden border">
                <div className="p-3 bg-gray-200 rounded-2xl">
                  <div className="w-full h-40 overflow-hidden rounded-xl border-2 border-gray-300">
                    <img
                      src={property.image}
                      alt={property.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-3xl font-bold">{property.title}</h3>
                  <p className="text-gray-600 text-xl">{property.location}</p>
                  <p className="text-gray-500 text-lg mt-2">{property.description}</p>
                  <p className="text-green-600 font-bold text-2xl mt-2">{property.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ABOUT */}
      {page === "about" && (
        <div className="bg-white p-8 rounded-2xl shadow-lg border">
          <h2 className="text-3xl font-bold mb-4">About This Project</h2>
          <p className="text-2xl text-gray-700 mb-3">
            This is a Real Estate Web Application built using React.js.
          </p>
          <p className="text-2xl text-gray-700 mb-3">
            It allows users to explore properties, search homes, and view complete details.
          </p>
          <ul className="list-disc ml-6 text-gray-700 text-2xl">
            <li>Home page with property cards</li>
            <li>Search functionality</li>
            <li>Modern UI design</li>
            <li>Responsive layout</li>
          </ul>
        </div>
      )}
    </div>
  );
}
