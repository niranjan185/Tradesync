import Hero from "./Hero";
import LeftSection from "./LeftSection";
import RightSection from "./RightSection";
import Universe from "./Universe";

function ProductPage() {
  return (
    <>
      <Hero />

      <LeftSection
        image="/media/images/kite.png"
        title="Kite"
        description="Our ultra-fast flagship trading platform with streaming market data, advanced charts, and a modern interface."
        link1="Try Demo"
        link2="Learn More"
      />

      <RightSection
        image="/media/images/console.png"
        title="Console"
        description="Powerful portfolio analytics, tax reports, and detailed investment insights in one place."
        link1="Explore"
        link2="Documentation"
      />

      <Universe />
    </>
  );
}

export default ProductPage;