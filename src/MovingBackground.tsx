import "./MovingBackground.css";

const images = [
  "public/scroll1.jpg",
  "public/scroll2.jpg",
  "public/scroll3.jpg",
  "public/scroll5.jpg",
];

export default function MovingBackground() {
  const loopImages = [...images, ...images]; // dubbel voor seamless loop

  return (
    <div className="bg-container">
      <div className="slider">
        <div className="track">
          {loopImages.map((img, i) => (
            <img key={i} src={img} alt="" />
          ))}
        </div>
      </div>
    </div>
  );
}