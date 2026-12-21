import "./App.css";
import Card from "./components/Card";
import HeroSection from "./components/HeroSection";

function App() {
  // first  card
  let image =
    "https://images.unsplash.com/photo-1654277041042-8927699fcfd2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";
  let para = `Photo booth fam kinfolk cold-pressed sriracha leggings jianbing
              microdosing tousled waistcoat`;

  //  second  card
  let image2 =
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";
  let para2 = `Organized collections of standards or regulations—such as a penal code, building code, or dress code`;

  // third Card
  let image3 =
    "https://images.unsplash.com/photo-1518818608552-195ed130cdf4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";
  let para3 = `Computer programming: Source code, scripts, or compiled instructions written in languages like Python, JavaScript, HTML, or C++ to build apps, websites, and AI systems`;
  return (
    <>
      <HeroSection name="Animated " />
      {/* <HeroSection name="lorem" /> */}
      <div className="flex">
        <Card image={image} para={para} />
        <Card image={image2} para={para2} />
        <Card image={image3} para={para3} />
      </div>
    </>
  );
}

export default App;
