import React from "react";

const countries = [
  {
    name: "Philippines",
    capital: "Manila",
    region: "Asia",
    population: "113 million",
    flag: "https://flagcdn.com/w320/ph.png",
  },
  {
    name: "Japan",
    capital: "Tokyo",
    region: "Asia",
    population: "125 million",
    flag: "https://flagcdn.com/w320/jp.png",
  },
  {
    name: "South Korea",
    capital: "Seoul",
    region: "Asia",
    population: "52 million",
    flag: "https://flagcdn.com/w320/kr.png",
  },
  {
    name: "China",
    capital: "Beijing",
    region: "Asia",
    population: "1.4 billion",
    flag: "https://flagcdn.com/w320/cn.png",
  },
  {
    name: "India",
    capital: "New Delhi",
    region: "Asia",
    population: "1.4 billion",
    flag: "https://flagcdn.com/w320/in.png",
  },
  {
    name: "United States",
    capital: "Washington, D.C.",
    region: "North America",
    population: "331 million",
    flag: "https://flagcdn.com/w320/us.png",
  },
  {
    name: "Canada",
    capital: "Ottawa",
    region: "North America",
    population: "38 million",
    flag: "https://flagcdn.com/w320/ca.png",
  },
  {
    name: "Brazil",
    capital: "Brasília",
    region: "South America",
    population: "214 million",
    flag: "https://flagcdn.com/w320/br.png",
  },
  {
    name: "Argentina",
    capital: "Buenos Aires",
    region: "South America",
    population: "45 million",
    flag: "https://flagcdn.com/w320/ar.png",
  },
  {
    name: "United Kingdom",
    capital: "London",
    region: "Europe",
    population: "67 million",
    flag: "https://flagcdn.com/w320/gb.png",
  },
  {
    name: "France",
    capital: "Paris",
    region: "Europe",
    population: "65 million",
    flag: "https://flagcdn.com/w320/fr.png",
  },
  {
    name: "Germany",
    capital: "Berlin",
    region: "Europe",
    population: "83 million",
    flag: "https://flagcdn.com/w320/de.png",
  },
  {
    name: "Italy",
    capital: "Rome",
    region: "Europe",
    population: "59 million",
    flag: "https://flagcdn.com/w320/it.png",
  },
  {
    name: "Spain",
    capital: "Madrid",
    region: "Europe",
    population: "47 million",
    flag: "https://flagcdn.com/w320/es.png",
  },
  {
    name: "Australia",
    capital: "Canberra",
    region: "Oceania",
    population: "26 million",
    flag: "https://flagcdn.com/w320/au.png",
  },
  {
    name: "New Zealand",
    capital: "Wellington",
    region: "Oceania",
    population: "5 million",
    flag: "https://flagcdn.com/w320/nz.png",
  },
  {
    name: "South Africa",
    capital: "Pretoria",
    region: "Africa",
    population: "60 million",
    flag: "https://flagcdn.com/w320/za.png",
  },
  {
    name: "Egypt",
    capital: "Cairo",
    region: "Africa",
    population: "110 million",
    flag: "https://flagcdn.com/w320/eg.png",
  },
  {
    name: "Nigeria",
    capital: "Abuja",
    region: "Africa",
    population: "220 million",
    flag: "https://flagcdn.com/w320/ng.png",
  },
  {
    name: "Saudi Arabia",
    capital: "Riyadh",
    region: "Middle East",
    population: "35 million",
    flag: "https://flagcdn.com/w320/sa.png",
  },
];

function App() {
  return (
    <div>
      <h1>🌍 Countries of the World</h1>
      <div className="container">
        {countries.map((country, index) => (
          <div className="card" key={index}>
            <img src={country.flag} alt={country.name} />
            <h2>{country.name}</h2>
            <p><strong>Capital:</strong> {country.capital}</p>
            <p><strong>Region:</strong> {country.region}</p>
            <p><strong>Population:</strong> {country.population}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;