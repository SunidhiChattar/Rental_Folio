import Reveal from "./Reveal";

function Projects({ onRent }) {
  const models = [
    {
      id: 1,
      name: "Aero GT White",
      type: "Luxury Sports",
      price: "$299 / day",
      imageLight: "/hero-car-light.png",
      imageDark: "/hero-car.png",
      specs: ["0-60 in 2.8s", "Electric Range 400m", "Carbon Fiber Body"],
    },
    {
      id: 2,
      name: "Aero Silver 1000",
      type: "Superbike",
      price: "$149 / day",
      imageLight: "/hero-bike-light.png",
      imageDark: "/hero-bike.png",
      specs: ["205 HP", "Top Speed 190mph", "Aerodynamic Chassis"],
    },
  ];

  return (
    <section id="models" className="py-24 bg-[#fbfbfd] dark:bg-black text-[#1d1d1f] dark:text-[#f5f5f7] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-semibold tracking-tighter mb-4 transition-colors">
              Our Fleet.
            </h2>
            <p className="text-[#86868b] dark:text-[#a1a1a6] text-lg md:text-xl font-normal transition-colors">
              Engineered for the thrill-seeker.
            </p>
          </div>
        </Reveal>

        <div className="flex flex-col gap-32">
          {models.map((model, index) => (
            <div
              key={model.id}
              className={`flex flex-col md:flex-row items-center gap-12 ${
                index % 2 === 1 ? "md:flex-row-reverse" : ""
              }`}
            >
              <div className="w-full md:w-1/2">
                <Reveal>
                  <img
                    src={model.imageLight}
                    alt={model.name}
                    className="w-full h-auto object-cover rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.06)] dark:hidden block"
                  />
                  <img
                    src={model.imageDark}
                    alt={model.name}
                    className="w-full h-auto object-cover rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.3)] dark:block hidden"
                  />
                </Reveal>
              </div>

              <div className="w-full md:w-1/2 flex flex-col justify-center">
                <Reveal>
                  <p className="text-xs font-bold tracking-[0.2em] text-[#86868b] dark:text-[#a1a1a6] uppercase mb-2 transition-colors">
                    {model.type}
                  </p>
                  <h3 className="text-4xl md:text-5xl font-semibold tracking-tight mb-4 transition-colors">
                    {model.name}
                  </h3>
                  <p className="text-2xl font-normal text-[#1d1d1f] dark:text-[#f5f5f7] mb-8 transition-colors">
                    {model.price}
                  </p>
                  
                  <ul className="space-y-4 mb-10">
                    {model.specs.map((spec, i) => (
                      <li key={i} className="flex items-center text-[#555557] dark:text-[#a1a1a6] font-normal transition-colors">
                        <span className="w-1.5 h-1.5 bg-[#1d1d1f] dark:bg-[#f5f5f7] rounded-full mr-4 transition-colors"></span>
                        {spec}
                      </li>
                    ))}
                  </ul>

                  <button 
                    onClick={() => onRent(model)}
                    className="self-start px-8 py-3 bg-[#1d1d1f] dark:bg-[#f5f5f7] text-white dark:text-black text-sm font-semibold rounded-full hover:bg-[#333336] dark:hover:bg-white transition-colors shadow-md hover:shadow-lg"
                  >
                    Rent Now
                  </button>
                </Reveal>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;