import { useNavigate } from "react-router-dom";
import './Entrance.css'

export default function Entrance() {
  const navigate = useNavigate();

  return (

    <div className="App">
      <div className='top'>
        <img src={`${import.meta.env.BASE_URL}Title.png`} alt="" />
        <h3><i>(7.5 jaar special)</i></h3>
      </div>
      <div className='center'>
        <img
          id='door'
          src={`${import.meta.env.BASE_URL}Door.png`}
          alt="example"
          onClick={() => navigate("museum")}
        />      
      </div>
      <hr />
      <div className='bottom'>
        <div className="box">
          <h1>Universiteit Utrecht</h1>
          <p>⭐⭐⭐⭐⭐</p>
          <p>
            <i>
              "Na veel onderzoek gedaan te hebben, zijn onze hoogleraren tot de conclusie gekomen dat
              Emma en Robin het beste koppel ooit zijn. We zijn ervan overtuigd dat ze voor altijd samen zullen blijven."
            </i>
          </p>
        </div>
        <div className="box">
          <h1>Elk koppel OOIT</h1>
          <p>⭐⭐⭐⭐⭐</p>
          <p>
            <i>
              "We willen hebben wat hun hebben. Onze relatie is helemaal niets in vergelijking met die van Emma en Robin."
            </i>
          </p>
        </div>
        <div className="box">
          <h1>Sensai Hwo</h1>
          <p>⭐⭐⭐⭐⭐</p>
          <p>
            <i>
              "Eens in de 3000 jaar is er een relatie zo sterk dat het de wereld verandert. 
              Emma en Robin zijn dat koppel. Ze zijn een inspiratie voor ons allemaal."
            </i>
          </p>
        </div>
      </div>
    </div>
    );
}