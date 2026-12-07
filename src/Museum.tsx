import { Link } from "react-router-dom";


const exhibits = [
  { title: "Jaar 1", img: `${import.meta.env.BASE_URL}Door2.jpg`, href: "/museum/page" },
  { title: "Jaar 2", img: `${import.meta.env.BASE_URL}Door2.jpg`, href: "/museum/page" },
  { title: "Jaar 3", img: `${import.meta.env.BASE_URL}Door2.jpg`, href: "/museum/page" },
  { title: "Jaar 4", img: `${import.meta.env.BASE_URL}Door2.jpg`, href: "/museum/page" },
  { title: "Jaar 5", img: `${import.meta.env.BASE_URL}Door2.jpg`, href: "/museum/page" },
  { title: "Jaar 6", img: `${import.meta.env.BASE_URL}Door2.jpg`, href: "/museum/page" },
  { title: "Jaar 7", img: `${import.meta.env.BASE_URL}Door2.jpg`, href: "/museum/page" },
];

export default function Museum() {
  
  return (
    <div style={{ padding: "2rem" }}>
      <h1>Welcome to the Museum</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "1.5rem",
          marginTop: "2rem",
        }}
      >
        {exhibits.map((item) => (
          <Link key={item.title} to={item.href} style={{ textDecoration: "none", color: "inherit" }}>
            <div
              style={{
                overflow: "hidden",
                cursor: "pointer",
                background: "#fff",
                transition: "transform 0.2s ease",
              }}
            >
              {/* Text above image */}
              <div style={{ padding: "0.75rem", fontWeight: "bold" }}>
                {item.title}
              </div>

              <img
                src={item.img}
                alt={item.title}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                }}
              />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}