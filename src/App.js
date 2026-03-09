import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/Pages/Home";
import Contato from "./components/Pages/Contato";
import Empresa from "./components/Pages/Empresa";
import NovoProjeto from "./components/Pages/NovoProjeto";
import Container from "./components/Layout/Container";
import NavBar from './components/Layout/NavBar'
import Footer from "./components/Layout/Footer";
import Projetos from "./components/Pages/Projetos";
import Projeto from "./components/Pages/Projeto";

function App() {
  return (
    <Router>
      <NavBar />

      <Container customClass='min-height' >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projetos" element={<Projetos />} />
          <Route path="/contato" element={<Contato />} />
          <Route path="/empresa" element={<Empresa />} />
          <Route path="/novoprojeto" element={<NovoProjeto />} />
          <Route path="/projeto/:id" element={<Projeto />} />
        </Routes>
      </Container>
      <Footer />
    </Router>
  );
}

export default App;
