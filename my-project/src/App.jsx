import "./App.css";
import Hero from "./components/Hero";
import Navabr from "./components/Navabr";
import { Section1 } from "./components/Section1";

function App() {
  let imgURL = `https://images.unsplash.com/photo-1795246369071-a9b29a320c25?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D`;

  return (
    <>
      <Navabr />
      <Hero heading="Heading-1" image={imgURL} />
      <Hero heading="heroSection-1" />
      <Section1 name="Web-1" details="123454321" />
    </>
  );
}

export default App;
