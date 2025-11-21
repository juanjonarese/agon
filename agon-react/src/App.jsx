import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Carousel from './components/Carousel';
import Services from './components/Services';
import About from './components/About';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

function App() {
    return (
        <div className="landing-page">
            <Navbar />
            <Hero />
            <Carousel />
            <Services />
            <About />
            <ContactForm />
            <Footer />
        </div>
    );
}

export default App;
