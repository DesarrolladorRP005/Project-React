// Description.tsx - Product description section
const Description = () => {
  return (
    <section className=" max-w-[1200px] mx-auto py-20 bg-white">
      <div className="container mx-auto px-5">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-20 mt-10">
          {/* Left text */}
          <div className="lg:flex-1 max-w-[520px]">
            <h2 className="text-2xl font-bold mb-5">
              You&apos;re moving to the valley...
            </h2>
            <p className="text-lg text-[#444] leading-relaxed mb-4">
              You&apos;ve inherited your grandfather&apos;s old farm plot in
              Stardew Valley. Armed with hand-me-down tools and a few coins, you
              set out to begin your new life. Can you learn to live off the land
              and turn these overgrown fields into a thriving home?
            </p>
            <div className="my-4">...</div>
            <div className="flex items-center gap-2 text-nintendo-red text text-lg font-bold cursor-pointer mb-2">
              <span className="text-3xl font-bold mb-2">+</span>
              Read more
            </div>
            <p className="text-xs text-[#777] mb-6">
              Software description provided by the publisher.
            </p>
            <button className="bg-nintendo-red text-white px-6 py-3.5 rounded-xl font-black text-base hover:bg-nintendo-actionHover hover:animate-jelly">
              Explore this game&apos;s official website
            </button>
          </div>

          {/* Right image */}
          <div className="lg:flex-1 flex justify-end">
            <img
              src="/assets/img/Stardew-Valley.png"
              alt="Stardew Valley"
              className="w-full max-w-[650px] rounded-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Description;
