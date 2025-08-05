import "./App.css";
import Header from "./components/Shared/Header/Header";
import Home from "./components/Home/Home";
import About from "./components/About/About";
import Services from "./components/Services/Services"
import Experience from "./components/Experience/Experience"
import Contact from "./components/Contact/Contact";
import bgImage from "./assets/images/download.jpeg";
import Footer from "./components/Shared/Footer/Footer";
import Review from "./components/Review/Review";

function App() {
  return (
    <>
      <Header />
      <main className="pt-14">
        <div
          className="min-120 bg-fixed bg-cover bg-center"
          style={{ backgroundImage: `url(${bgImage})`,
         
         } }

        >
          <section id="home" className="min-h-screen backdrop-blur-sm">
            <Home/>
          </section>
          <section id="about" className="min-h-screen backdrop-blur-sm">
            <About />
          </section>
          <section id="services" className="min-h-screen backdrop-blur-sm">
            <Services/>
          </section>
          <section id="experiences" className="min-h-screen">
            <Experience></Experience>
          </section>
           <section id="review" className="min-h-screen">
            <Review/>
          </section>
          <section id="contact" className="min-h-screen">
            <Contact />
          </section>
          
        </div>
      </main>
      <Footer></Footer>
    </>
  );
}
export default App;
