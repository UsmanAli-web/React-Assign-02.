import { NavLink } from "react-router";
import "./Home.css";
import image1 from "../../assets/todo.png";
import image2 from '../../assets/Form.png'
import image3 from '../../assets/simpleQuiz.png'
type Project = {
  id: number;
  title: string;
  img: string;
  github: string;
  live: string;
  path: string;
};

function Home() {
  const projects: Project[] = [
    {
      id: 1,
      title: "Todo App",
      img: image1,
      github: "https://github.com/UsmanAli-web/TodoByReact.git",
      live: "https://todo-by-react-fs47.vercel.app/",
      path: "/todo",
    },
    {
      id: 2,
      title: "Quiz App",
      img: image3,
      github: "https://github.com/UsmanAli-web/QuizByReact.git",
      live: "https://quiz-by-react.vercel.app/",
      path: "/quiz",
    },
    {
      id: 3,
      title: "Multi-step form",
      img: image2,
      github: "https://github.com/UsmanAli-web/StepForm.git",
      live: "https://step-form-puce.vercel.app/",
      path: "/form",
    },
  ];

  return (
    <div className="home">
      <h1 className="title">My React Toy Projects</h1>
      <div className="card-grid">
        {projects.map((project) => (
          <div key={project.id} className="card">
            <h2 className="card-title">{project.title}</h2>
            <img src={project.img} alt={project.title} className="card-img" />
            <div className="links">
              <a href={project.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href={project.live} target="_blank" rel="noreferrer">
                Live
              </a>
              <NavLink to={project.path}>Open</NavLink>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
