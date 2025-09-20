import "./About.css"
import Card from "./Card"
import img1 from "./assets/python.png"
import img2 from "./assets/p2.png"
function About() {
  return (
     <>
  <div id="about">
    <div className="leftabout">
    <div className="point">
      <div className="circle"></div>
      <div className="line"></div>
      <div className="circle"></div>
      <div className="line"></div>
      <div className="circle"></div>
    </div>
    <div className="aboutdetail">
      <div className="personalinfo">
        <h1>Persnol Info</h1>
        <ul>
          <li>
            <span>NAME</span> : Adityaraj Rathore
          </li>
          <li>
            <span>AGE</span> : 20 YEARS
          </li>
          <li>
            <span>GENDER</span> : MALE
          </li>
           <li>
            <span>LANGUAGE KNOWN</span> : HINDI ENGLISH
          </li>
          </ul>
      </div>
      <div className="education">
        <h1>EDUCATION</h1>
        <ul>
          <li>
            <span>DEGREE</span> : B-TECH
          </li>
          <li>
            <span>BRANCH</span> : COMPUTER SCIENCE & ENGINEERING
          </li>
          <li>
            <span>CGPA</span> : 
          </li>
           <li>
            <span>LANGUAGE KNOWN</span> : HINDI ENGLISH
          </li>
          </ul>
      </div>
      <div className="skills">
        <h1> <span> SKILLS</span> </h1>
        <ul>
          <li>
           <span> PYTHON FULL STACK</span> 
          </li>
          <li>
           <span> DSA</span>
          </li>
          <li>
            <span>PYTHON</span>
          </li>
          
          </ul>
      </div>

    </div>
    </div>

    <div className="rightabout"> 
      <Card title="PYTHON FULL STACK" img ={img1}/>
       <Card title ='PYTHON' img={img2}/>
        <Card title ='DSA'/>
    </div>
    
  </div>
  </>
  )
}
export default About