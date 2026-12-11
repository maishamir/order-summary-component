import Button from "./components/Button";
import Plan from "./components/Plan";
import bg from "./assets/pattern-background-mobile.svg";
import bgDesktop from "./assets/pattern-background-desktop.svg";
import heroImg from "./assets/illustration-hero.svg";

function App() {
  return (
    <main className="bg-blue-100 min-h-screen relative flex flex-col items-center py-18 px-6 justify-center md:py-20 md:px-40 overflow-y-clip">
      <picture className="w-full absolute top-0">
        <source media="(min-width: 1024px)" srcSet={bgDesktop} />
        <img src={bg} alt="" className="w-full" />
      </picture>

      <div className="bg-white rounded-[1.25rem] relative w-full max-w-81.75 md:max-w-md">
        <img src={heroImg} alt="" className="rounded-t-[inherit] w-full" />
        <div className="px-4 py-8 flex flex-col gap-6 md:p-12 md:gap-8">
          <div className="flex flex-col gap-6 lg:gap-4">
            <h1 className="text-center tp2 text-blue-950 lg:tp1">
              Order Summary
            </h1>
            <p className="text-center tp4-med text-gray-600 lg:tp3-med">
              You can now listen to millions of songs, audiobooks, and podcasts
              on any device anywhere you like!
            </p>
            <Plan />
          </div>
          <div>
            <Button />
          </div>
        </div>
      </div>
    </main>
  );
}

export default App;
