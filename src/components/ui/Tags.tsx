// Tags.tsx - Related tags section
const Tags = () => {
  const tags = [
    "Action",
    "Simulation",
    "Character customization",
    "Pixel art",
    "Romance",
    "Farming",
    "RPG",
    "Indie",
    "Co-op",
    "Multiplayer",
    "Crafting",
    "Open-ended",
  ];

  return (
    <section className="max-w-[1200px] mx-auto  py-10 lg:py-16 px-5 max">
      <div className="container mx-auto">
        <h2 className="text-2xl lg:text-3xl font-bold mb-5 lg:mb-8">
          Related tags
        </h2>
        <div className="flex flex-wrap gap-2.5">
          {tags.map((tag, i) => (
            <span
              key={i}
              className="bg-[#eee] px-7 py-2 rounded-xl text-base font-bold hover:animate-jellyX hover:cursor-pointer hover:text-nintendo-red"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Tags;
