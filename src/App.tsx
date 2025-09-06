import "./App.css";
import {
  Blog,
  ContactForm,
  Convert,
  Crypto,
  Footer,
  Hero,
  Navigation,
  Savings,
  Solutions,
  Visa,
} from "./components/organisms";
import Reveal from "./components/Wrapper/AnimatedWrapper";

function App() {
  return (
    <>
      <Navigation />
      <Reveal>
        <Hero />
      </Reveal>
      <Reveal delay={0.1}>
        <Solutions />
      </Reveal>
      <Reveal delay={0.2}>
        <Convert />
      </Reveal>
      <Reveal delay={0.3}>
        <Savings />
      </Reveal>
      <Reveal delay={0.4}>
        <Visa />
      </Reveal>
      <Reveal delay={0.5}>
        <Crypto />
      </Reveal>
      <Reveal delay={0.6}>
        <Blog />
      </Reveal>
      <Reveal delay={0.7}>
        <ContactForm />
      </Reveal>
      <Footer />
    </>
  );
}

export default App;
