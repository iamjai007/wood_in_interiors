import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Calculator } from "@/components/Calculator";
import { QualityPromise } from "@/components/QualityPromise";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Calculator />
        <QualityPromise />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
