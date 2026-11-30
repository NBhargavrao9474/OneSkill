import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import SkillSearchPage from './pages/SkillSearchPage';
import SkillSetupPage from './pages/SkillSetupPage';
import RoadmapPage from './pages/RoadmapPage';
import './css/App.css';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/explore" element={<SkillSearchPage />} />
            <Route path="/setup/:skillId" element={<SkillSetupPage />} />
            <Route path="/roadmap/:skillId" element={<RoadmapPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
