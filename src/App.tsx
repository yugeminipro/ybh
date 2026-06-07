import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import Home from "@/pages/Home";
import Roadmap from "@/pages/Roadmap";
import CourseDetail from "@/pages/CourseDetail";
import Lab from "@/pages/Lab";
import Resources from "@/pages/Resources";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/roadmap" element={<Roadmap />} />
          <Route path="/course/:id" element={<CourseDetail />} />
          <Route path="/lab" element={<Lab />} />
          <Route path="/resources" element={<Resources />} />
        </Route>
      </Routes>
    </Router>
  );
}
