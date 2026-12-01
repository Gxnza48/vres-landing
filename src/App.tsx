import { BuyPage } from "./components/BuyPage";
import { CrosshairsPage } from "./components/CrosshairsPage";
import { Faq } from "./components/Faq";
import { Features } from "./components/Features";
import { CreatorPartners } from "./components/CreatorPartners";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Nav } from "./components/Nav";
import { Partner } from "./components/Partner";
import { Potato } from "./components/Potato";
import { Pricing } from "./components/Pricing";
import { Trust } from "./components/Trust";
import { LangProvider } from "./lang";
import { SceneProvider } from "./scene-state";

/** La galería de miras vive en /miras (misma app, sin recargar la portada). */
const isCrosshairs = () => window.location.pathname.replace(/\/+$/, "") === "/miras";

/** La compra vive en /comprar (también /buy). */
const isBuy = () => ["/comprar", "/buy"].includes(window.location.pathname.replace(/\/+$/, ""));

export function App() {
  if (isBuy()) {
    return (
      <LangProvider>
        <Nav />
        <main>
          <BuyPage />
        </main>
        <Footer />
      </LangProvider>
    );
  }
  if (isCrosshairs()) {
    return (
      <LangProvider>
        <Nav />
        <main>
          <CrosshairsPage />
        </main>
        <Footer />
      </LangProvider>
    );
  }
  return (
    <LangProvider>
      <SceneProvider>
      <Nav />
      <main>
        <Hero />
        <Potato />
        <Features />
        <CreatorPartners />
        <Partner />
        <Trust />
        <Pricing />
        <Faq />
      </main>
      <Footer />
      </SceneProvider>
    </LangProvider>
  );
}
