import "./styles/global.css";

import NavBar from "./components/NavBar/NavBar";
import Filme from "./components/Filme/Filme";
import Footer from "./components/Footer/Footer";


import Estrelas from "./assets/poster1.jpg";
import Codigo from "./assets/poster2.jpg";
import Horizonte from "./assets/poster3.jpg";



export default function App() {
  return (
    <>
      <NavBar />
      <main className="container">
        <h2 className="section-title">Em Cartaz</h2>
        <section className="grid">
          <Filme
          titulo="Alem das Estrelas"
          sinopse="lala"
          nota={8.7}
          poster={Estrelas}
          lancamento={true} />
          <Filme
          titulo="Codigo Oculto"
          sinopse="lalal"
          nota={8.2}
          poster={Codigo}
          lancamento={false}/>
          <Filme
          titulo="Ultimo Horizonte"
          sinopse="lalalal"
          nota={9.0}
          poster={Horizonte}
          lancamento={true} />
        </section>
      </main>
      <Footer />
    </>
  );
}
