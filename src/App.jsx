
import Cards from "./components/Cards_Images"

import ite from './assets/ITE.webp'
import dma from './assets/DMA.webp'
import gda from './assets/GDA.webp'
import wma from './assets/WMA.webp'
import gd from './assets/GD.webp'
import elc from './assets/ELC.webp'
import ai from './assets/AI.webp'
import agi from './assets/AGI.webp'

const coursesData = [
  {
    title: "IT Support Engineer",
    description:
      "Learn troubleshooting, networking basics, hardware management and professional IT support skills.",
    duration: "3 months",
    img: ite
  },
  {
    title: "Digital Marketing With AI",
    description:
      "Master social media marketing, SEO, paid ads and AI tools to grow businesses online.",
    duration: "5 months",
    img: dma
  },
  {
    title: "Graphic Designing With AI",
    description:
      "Learn Photoshop, Illustrator and AI design tools to create professional graphics.",
    duration: "4 months",
    img: gda
  },
  {
    title: "Modern Web Application Development",
    description:
      "Build responsive and dynamic web applications using modern frontend and backend technologies.",
    duration: "12 months",
    img: wma
  },
  {
    title: "Game Development",
    description:
      "Create interactive 2D and 3D games using modern tools and game engines.",
    duration: "3 months",
    img: gd
  },
  {
    title: "English Language Course",
    description:
      "Improve speaking, writing, listening, and communication skills with practical exercises.",
    duration: "3 months",
    img: elc
  },
  {
    title: "Agentic AI",
    description:
      "Learn to build intelligent AI agents for automation and smart decision-making.",
    duration: "12 months",
    img: agi
  },
  {
    title: "Artificial Intelligence and Data Science",
    description:
      "Develop machine learning models and analyze data to solve real-world problems.",
    duration: "10 months",
    img: ai
  },
  {
    title: "Game Development",
    description:
      "Create interactive 2D and 3D games using modern tools and game engines.",
    duration: "3 months",
    img: gd
  },

];

function App() {
  return (
    <>
    <div className="container text-center my-4">
  <h1>Courses Cards Section</h1>  
</div>

    <div className="d-flex gap-4 p-4 flex-wrap justify-content-center">
  {coursesData.map((course, index) => (
    <Cards
      key={index}
      title={course.title}
      description={course.description}
      duration={course.duration}
      img={course.img}
    />
  ))}
</div>
</>
  );
}



export default App



