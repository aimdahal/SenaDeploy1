import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { Hero } from "./components/sections/Hero";
import { About } from "./components/sections/About";
import { Statistics } from "./components/sections/Statistics";
import { Services } from "./components/sections/Services";
import { Team } from "./components/sections/Team";
import { Activities } from "./components/sections/Activities";
import { Gallery } from "./components/sections/Gallery";
import { Testimonials } from "./components/sections/Testimonials";
import { FAQ } from "./components/sections/FAQ";
import { Contact } from "./components/sections/Contact";

export default function App() {
    return (
        <div className="min-h-screen bg-background text-foreground">
            <Navbar />
            <main>
                <Hero />
                <About />
                <Statistics />
                <Services />
                <Team />
                <Activities />
                <Gallery />
                <Testimonials />
                <FAQ />
                <Contact />
            </main>
            <Footer />
        </div>
    );
}
