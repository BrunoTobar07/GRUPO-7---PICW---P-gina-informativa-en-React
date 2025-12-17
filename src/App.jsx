import { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import FeatureCard from "./components/FeatureCard";
import Stats from "./components/Stats";
import Footer from "./components/Footer";
import featuresData from "./data/features.json";
import "./index.css";

function App() {

  // Estado para el modo oscuro
  const [darkMode, setDarkMode] = useState(false);

  // Estados para los cursos y filtros
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Todos");

  // Carga inicial de datos desde JSON local
  useEffect(() => {
    setCourses(featuresData);
  }, []);

  // Categorías únicas para el filtro
  const categories = ["Todos", ...new Set(courses.map((c) => c.category))];
 
  // Cursos filtrados por texto y categoría
  const filtered = courses.filter((c) => {
    const matchText =
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.description.toLowerCase().includes(search.toLowerCase());

    const matchCategory = category === "Todos" || c.category === category;

    return matchText && matchCategory;
  });

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <div className="container">
        <Header
          darkMode={darkMode}
          onToggleTheme={() => setDarkMode(!darkMode)}
        />

        <Hero />

        <section className="toolbar">
          <input
            type="text"
            placeholder="Buscar cursos..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </section>

        <section className="features">
          {filtered.length === 0 ? (
            <p>No se encontraron cursos con esos criterios.</p>
          ) : (
            filtered.map((c) => (
              <FeatureCard
                key={c.id}
                title={c.title}
                description={c.description}
                category={c.category}
                level={c.level}
                duration={c.duration}
              />
            ))
          )}
        </section>

        <Stats total={filtered.length} />
        <Footer />
      </div>
    </div>
  );
}

export default App;
