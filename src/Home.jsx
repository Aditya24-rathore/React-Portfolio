import img1 from "./assets/man.png";
import "./Home.css";

import { Typewriter } from 'react-simple-typewriter'


function Home() {
  return (
    <section id="home" className="home">
      <div className="lefthome">
        <div className="homed">
          <div className="line1">hii</div>
          <div className="line2">ADITYA RATHORE</div>
          <div className="line3">
            <Typewriter
        words={['ADITYA', 'a Developer', 'a React Learner']}
        loop={true}
        cursor
        cursorStyle='_'
        typeSpeed={100}
        deleteSpeed={50}
        delaySpeed={1500}/>
             
          </div>
        </div>
      </div>
      <div className="righthome">
        <img src={img1} alt="" />
      </div>
    </section>
  );
}

export default Home;