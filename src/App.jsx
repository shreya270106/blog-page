import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About"
import RecentArticles from "./components/RecentArticles/RecentArticles";
import Blogs from "./components/Blogs/Blogs";
import FAQ from "./components/FAQ/FAQ";
import CTA from "./components/CTA/CTA"
import Footer from "./components/Footer/Footer";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About/>
      <RecentArticles/>
      <Blogs/>
      <FAQ/>
      <CTA/>
      <Footer/>
    </>
  );
}

export default App;