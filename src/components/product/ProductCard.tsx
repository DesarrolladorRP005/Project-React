// ProductCard.tsx - Main product section
import { Product } from "../../types";
import { FaChevronLeft, FaChevronRight, FaRegHeart } from "react-icons/fa";
import { useRef, useEffect, useState } from "react";

const product: Product = {
  name: "Stardew Valley",
  price: "$14.99",
  image: "/assets/img/Stardew-Valley.png",
  thumbs: [
    "/assets/img/Stardew-Valley.png",
    "/assets/img/stardew-valley-1-5-ps4.original.jpg",
    "/assets/img/Stardew-Valley-150582.jpg",
    "/assets/img/stardew-valley-1-5-ps4.original.jpg",
    "/assets/img/Stardew-Valley-–-Professions-and-Skills-Guide.jpg",
    "/assets/img/dcd6f1feda032d04e7220e97e24d93d1f9c963285c88bd8e81e06a20d193054c.jpg",
    "/assets/img/img1_njgsmx.jpg",
    "/assets/img/fruittrees.jpg",
  ],
  versions: [
    { name: "Nintendo Switch 2", active: false },
    { name: "Nintendo Switch", active: true },
    { name: "Upgrade pack", active: false },
  ],
};

const ProductCard = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeThumbIndex, setActiveThumbIndex] = useState(0);
  const [selectedVersion, setSelectedVersion] = useState<string>(
    product.versions.find((v) => v.active)?.name || product.versions[0].name,
  );

  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      .scrollbar-hide {
        -ms-overflow-style: none;
        scrollbar-width: none;
      }
      .scrollbar-hide::-webkit-scrollbar {
        display: none;
      }
    `;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 200;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };
  return (
    <div className="bg-white rounded-2xl p-6 max-w-[1200px] mx-auto shadow-2xl lg:flex lg:flex-wrap">
      {/* Breadcrumb */}
      <div className="text-sm text-nintendo-textMuted mt-4 mb-6 w-full">
        <p className="text-sm text-gray-500">
          Store {">"} Games {">"}{" "}
          <span className="font-medium">Stardew Valley</span>
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 w-full">
        {/* Left - Images */}
        <div className="lg:flex-[0.6] lg:min-w-[280px]">
          <div className="overflow-hidden relative rounded-xl">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${activeThumbIndex * 100}%)` }}
            >
              {product.thumbs.map((thumb) => (
                <img
                  key={thumb}
                  src={thumb}
                  alt={product.name}
                  className="w-full flex-shrink-0 rounded-xl"
                />
              ))}
            </div>

            {/* Botones nav */}
            <button
              onClick={() => setActiveThumbIndex((idx) => Math.max(0, idx - 1))}
              className="absolute left-3 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/70 rounded-xl h-8 w-8 flex items-center justify-center"
            >
              <FaChevronLeft className="text-white text-sm" />
            </button>
            <button
              onClick={() =>
                setActiveThumbIndex((idx) =>
                  Math.min(product.thumbs.length - 1, idx + 1),
                )
              }
              className="absolute right-3 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/70 rounded-xl h-8 w-8 flex items-center justify-center"
            >
              <FaChevronRight className="text-white text-sm" />
            </button>
          </div>
          {/* Thumbnails */}
          <div className="relative mt-1.5">
            {/* Botón izquierda */}
            <button
              onClick={() => scroll("left")}
              className="absolute left-0 top-0 bottom-0 z-10 bg-black/50 hover:bg-black/70 rounded-xl w-10              quisiera que eso fuera funcion con iconos o algo asi osea que realmente oresiones uno y se marque seleccionado y el otro se deseleccione siguiendo la misma logica que tiene ese codigo flex items-center justify-center"
              aria-label="Scroll left"
            >
              <FaChevronLeft className="text-white" />
            </button>

            {/* Contenedor scrollable */}
            <div
              ref={scrollRef}
              className="flex gap-2.5 overflow-x-auto scrollbar-hide"
            >
              {product.thumbs.map((thumb, i) => (
                <div
                  key={i}
                  className="relative flex-shrink-0 w-[clamp(60px,10vw,120px)] cursor-pointer"
                  onClick={() => {
                    setActiveThumbIndex(i);
                    const element = scrollRef.current?.children[i] as
                      | HTMLElement
                      | undefined;
                    element?.scrollIntoView({
                      behavior: "smooth",
                      inline: "center",
                      block: "nearest",
                    });
                  }}
                >
                  <img
                    src={thumb}
                    alt={`Thumbnail ${i + 1}`}
                    className="w-full rounded-xl hover:opacity-80 transition-opacity"
                  />
                  {/* Línea roja inferior */}
                  {i === activeThumbIndex && (
                    <span className="absolute bottom-0 left-0 right-0 h-1 bg-nintendo-red rounded-t-full" />
                  )}
                </div>
              ))}
            </div>

            {/* Botón derecha */}
            <button
              onClick={() => scroll("right")}
              className="absolute right-0 top-0 bottom-0 z-10 bg-black/50 hover:bg-black/70 rounded-xl w-10 flex items-center justify-center"
              aria-label="Scroll right"
            >
              <FaChevronRight className="text-white" />
            </button>
          </div>

          {/* ESRB */}
          <div className="mt-5 mr-48">
            <div className="flex items-center gap-4 ">
              <img
                src="/assets/img/ESRB_2013_Everyone_10.svg_.png"
                alt="ESRB Rating"
                className="w-14"
              />
              <div>
                <p className="text-xs leading-relaxed text-nintendo-textDark">
                  Fantasy Violence, Mild Blood, Mild Language, Simulated
                  Gambling, Use of Alcohol, Use of Tobacco
                </p>
                <div className="h-px bg-nintendo-divider my-2"></div>
                <span className="text-xs text-nintendo-textSecondary">
                  Users Interact
                </span>
              </div>
            </div>
          </div>

          {/* Compatibility */}
          <div className="mt-5 p-4 bg-nintendo-surface rounded-xl flex gap-8 items-start">
            <img
              src="/assets/img/check-circle.png"
              alt="Check"
              className="w-7 h-7 mt-0.5"
            />
            <div>
              <h3 className="text-sm font-semibold">
                Nintendo Switch 2 Compatibility Information
              </h3>
              <p className="text-xs text-[#555] mt-1">
                Supported - Game behavior is consistent with Nintendo Switch.
              </p>
            </div>
          </div>
        </div>

        {/* Right - Info */}
        <div className="lg:flex-[0.4] lg:min-w-[200px] py-5 lg:py-0">
          <h1 className="text-3xl font-bold mb-5">{product.name}</h1>

          {/* Version selector */}
          <div className="mb-5">
            <p className="text-1xl font-bold mb-2.5">Select a version</p>
            <div className="flex flex-wrap gap-3">
              {product.versions.map((version, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedVersion(version.name)}
                  className={`flex items-center gap-1.5 px-4 py-2  rounded-2xl font-medium border-2 ${
                    version.name === selectedVersion
                      ? "border-nintendo-red bg-white"
                      : "border-gray-400 bg-white"
                  } cursor-pointer hover:opacity-90`}
                >
                  <img
                    src={
                      version.name === selectedVersion
                        ? "/assets/img/check-circle-(1).png"
                        : "/assets/img/circle.png"
                    }
                    alt={
                      version.name === selectedVersion
                        ? "Selected"
                        : "Not selected"
                    }
                    className="h-[15px]"
                  />
                  {version.name}
                </button>
              ))}
            </div>

            {/* Upgrade info */}
            <div className="mt-2.5 ">
              <h1 className=" font-bold text-nintendo-red underline mb-2.5 hover:text-red-900 transition-colors cursor-pointer ">
                What's an upgrade version?
              </h1>
              <div className="flex items-center gap-4">
                <h2 className="text-sm font-semibold text-nintendo-textDark">
                  Edition
                </h2>
                <p className="text-sm text-nintendo-textMuted">Digital</p>
              </div>
            </div>
          </div>

          {/* Price */}
          <div className="flex justify-between items-center mb-5 text-3xl font-bold">
            <h2>{product.price}</h2>

            {/* Corazón con animación de chispas */}
            <div className="relative inline-block cursor-pointer group">
              <FaRegHeart className="text-nintendo-red w-9 h-9 transition-transform duration-200 group-hover:scale-110" />
            </div>
          </div>
          <button
            className="w-full bg-nintendo-red text-white py-4 px-4 rounded-xl flex items-center justify-center gap-2.5 font-bold mb-2.5 
  hover:animate-jelly hover:bg-nintendo-actionHover transition-all duration-200"
          >
            <img src="/assets/img/arrow-to-bottom.png" alt="" className="h-6" />
            Direct download
          </button>
          <p className="text-xs text-[#777]">
            This item will be sent to your system automatically after purchase.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
