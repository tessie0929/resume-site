import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import ExperienceDetail from "./pages/ExperienceDetail.jsx";
import ProjectDetail from "./pages/ProjectDetail.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/experience/:id" element={<ExperienceDetail />} />
      <Route path="/projects/:id" element={<ProjectDetail />} />
    </Routes>
  );
}
