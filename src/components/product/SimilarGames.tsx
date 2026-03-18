// SimilarGames.tsx - "More like this" cards
import { FaRegHeart } from "react-icons/fa";
import { SimilarGame } from "../../types";
import { GiConsoleController } from "react-icons/gi";
import { useRef, useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const games: SimilarGame[] = [
  {
    image: "/assets/img/446529e8e582ab95757b60ef6be3f6f4d3e95455.jpg",
    name: "Potion Permit",
    date: "9/22/22",
    price: "$19.99",
  },
  {
    image: "/assets/img/My-Time-at-Portia-icon.jpg",
    name: "My Time at Portia",
    date: "4/16/19",
    price: "$29.99",
  },
  {
    image: "/assets/img/descarga.jpg",
    name: "Bear and Breakfast",
    date: "9/15/22",
    price: "$7.99",
    sale: true,
    discount: "60%",
  },
  {
    image: "/assets/img/7265029-ooblets-nintendo-switch-front-cover.jpg",
    name: "Ooblets",
    date: "9/1/22",
    price: "$29.99",
  },
  {
    image: "/assets/img/descarga.jpg",
    name: "Bear and Breakfast",
    date: "9/15/22",
    price: "$7.99",
    sale: true,
    discount: "60%",
  },
  {
    image: "/assets/img/descarga.jpg",
    name: "Bear and Breakfast",
    date: "9/15/22",
    price: "$7.99",
    sale: true,
    discount: "60%",
  },
  {
    image: "/assets/img/descarga.jpg",
    name: "Bear and Breakfast",
    date: "9/15/22",
    price: "$7.99",
    sale: true,
    discount: "60%",
  },
];

const SimilarGames = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeCardIndex, setActiveCardIndex] = useState<number | null>(null);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const scrollAmount = 260 + 32; // ancho card + gap
    scrollRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };
  return (
    <section className="max-w-[1150px] mx-auto py-16 bg-white">
      <div className="container mx-auto px-5 lg:px-0">
        <h2 className="text-3xl font-bold mb-8 px-5 lg:px-0">More like this</h2>

        {/* Contenedor scroll con botones */}
        <div className="relative">
          {/* Botón izquierda */}
          <button
            onClick={() => scroll("left")}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/70 rounded-xl w-16 h-full flex items-center justify-center"
          >
            <FaChevronLeft className="text-white" />
          </button>

          {/* Botón derecha */}
          <button
            onClick={() => scroll("right")}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/70 rounded-xl w-16 h-full flex items-center justify-center"
          >
            <FaChevronRight className="text-white" />
          </button>

          {/* Contenedor scrollable */}
          <div
            ref={scrollRef}
            className="flex gap-8 px-5 lg:px-0 overflow-x-auto scrollbar-hide"
          >
            {games.map((game, i) => (
              <div
                key={i}
                ref={(el) => {
                  if (i === activeCardIndex && el) {
                    el.scrollIntoView({
                      behavior: "smooth",
                      inline: "center",
                      block: "nearest",
                    });
                  }
                }}
                className={`group w-[260px] flex-shrink-0 bg-white rounded-2xl overflow-hidden shadow-lg border border-nintendo-border flex flex-col cursor-pointer`}
                onClick={() => setActiveCardIndex(i)}
              >
                <div className="overflow-hidden rounded-t-2xl">
                  <img
                    src={game.image}
                    alt={game.name}
                    className="w-full h-[270px] object-cover transform transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <div className="mb-4">
                    <h3 className="font-semibold text-lg mb-1 group-hover:text-nintendo-red transition-colors duration-300">
                      {game.name}
                    </h3>
                    <span className="text-sm text-nintendo-textMuted">
                      {game.date}
                    </span>
                  </div>

                  <div className="flex-1 mb-4" />

                  <div className="mb-4">
                    {game.sale && (
                      <div className="bg-nintendo-red text-white text-xs px-2.5 py-1.5 rounded-2xl w-max mb-2">
                        Sale ends: 5 days
                      </div>
                    )}
                    <div className="flex items-center gap-2">
                      <span className="text-xl font-bold">{game.price}</span>
                      {game.sale && (
                        <>
                          <span className="text-sm line-through text-nintendo-muted">
                            $19.99
                          </span>
                          <img
                            src="/assets/img/Discount-60.png"
                            alt=""
                            className="w-14 h-auto"
                          />
                        </>
                      )}
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-1.5 text-sm text-nintendo-textSecondary">
                      <GiConsoleController className="w-6 h-6 text-nintendo-textSecondary" />
                      Games
                    </div>
                    <div className="relative inline-block cursor-pointer group">
                      <FaRegHeart className="text-nintendo-red w-8 h-8 transition-transform duration-200 group-hover:scale-110" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Warning Section */}
        <div className="mt-8 bg-gray-50 text-gray-600 text-xs px-5 lg:px-0 py-6 rounded-xl">
          <div className="py-2">
            WARNING: If you have epilepsy or have had seizures or other unusual
            reactions to flashing lights or patterns, consult a doctor before
            playing video games. All users should read the Health and Safety
            Information available in the system settings before using this
            software.
          </div>

          <div className="py-2">
            Nintendo Switch Online membership (sold separately) and Nintendo
            Account required for online play. Not available in all countries.
            Internet access required for online features. Terms apply.
            <a
              href="https://www.nintendo.com/online"
              className="underline hover:text-nintendo-red ml-1"
            >
              nintendo.com/online
            </a>
          </div>

          <div className="py-2">
            Stardew Valley © ConcernedApe LLC 2016-2020. All rights reserved.
          </div>
        </div>
      </div>
    </section>
  );
};

export default SimilarGames;
