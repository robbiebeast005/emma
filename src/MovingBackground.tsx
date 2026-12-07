import "./MovingBackground.css";

const images = [
  `${import.meta.env.BASE_URL}scroll1.jpg`,
  `${import.meta.env.BASE_URL}scroll2.jpg`,
  `${import.meta.env.BASE_URL}scroll3.jpg`,
  `${import.meta.env.BASE_URL}scroll5.jpg`,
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