import BrowserRouter as Router, Routes, Route from 'react-router-dom';
import Home from './pages/Home';
import Courses from './pages/Courses';
import Gallery from './pages/Gallery';
import Events from './pages/Events';
import Login from './pages/Login';
import Registro from './pages/Registro';
import AdminDashboard from './admin/Dashboard';
import Perfil from './pages/Perfil';
import { FirebaseProvider } from './context/FirebaseContext';

export default function App() {
  return (
    <FirebaseProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cursos" element={<Courses />} />
          <Route path="/galeria" element={<Gallery />} />
          <Route path="/eventos" element={<Events />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />
          <Route path="/admin/*" element={<AdminDashboard />} />
          <Route path="/perfil" element={<Perfil />} />
        </Routes>
      </Router>
    </FirebaseProvider>
  );
}