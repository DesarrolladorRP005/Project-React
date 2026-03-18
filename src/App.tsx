import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import PromotionalBar from "./components/ui/PromotionalBar";
import Tags from "./components/ui/Tags";
import Description from "./components/ui/Description";
import About from "./components/ui/About";
import ProductCard from "./components/product/ProductCard";
import SimilarGames from "./components/product/SimilarGames";
import PlayersSection from "./components/product/PlayersSection";
import "./App.css";

function App() {
  return (
    <>
      <Header />
      <PromotionalBar />

      <div className="bg-sky-100 pt-16 pb-2">
        <div className="container mx-auto px-5 relative">
          <div className="relative -mb-16">
            <ProductCard />
          </div>
        </div>
      </div>

      <div className="mt-16">
        <Description />
      </div>
      <Tags />
      <About />
      <PlayersSection />
      <SimilarGames />
      <Footer />
    </>
  );
}

export default App;
