// About.tsx - Product info table
const About = () => {
  return (
    <section className=" max-w-[1200px] mx-auto py-16 bg-white">
      <div className="container mx-auto px-5">
        <h2 className="text-3xl font-bold mb-8 pb-4 border-b border-nintendo-border">
          About this item
        </h2>
        <div>
          {/* Game file size */}
          <div className="flex items-center py-6 border-b border-nintendo-border2">
            <div className="flex items-center gap-3 w-80 font-semibold text-nintendo-textDark">
              <img src="/assets/img/database.png" alt="" className="w-12" />
              Game file size
            </div>
            <div className="flex-1 text-nintendo-text">
              Nintendo Switch: 1.5 GB &nbsp;&nbsp; Nintendo Switch 2: 2.2 GB
            </div>
          </div>

          {/* Play modes */}
          <div className="flex items-center py-6 border-b border-nintendo-border2">
            <div className="flex items-center gap-3 w-80 font-semibold text-nintendo-textDark">
              <img
                src="/assets/img/handheld-alt-2.png"
                alt=""
                className="w-12"
              />
              Supported play modes
            </div>
            <div className="flex-1">
              <div className="flex gap-12 mb-4">
                <div className="flex flex-col items-center text-sm text-nintendo-text">
                  <img
                    src="/assets/img/TV.png"
                    alt="TV"
                    className="h-12 mb-2"
                  />
                  TV mode
                </div>
                <div className="flex flex-col items-center text-sm text-nintendo-text">
                  <img
                    src="/assets/img/Desktop-mode.png"
                    alt="Tabletop"
                    className="h-12 mb-2"
                  />
                  Tabletop mode
                </div>
                <div className="flex flex-col items-center text-sm text-nintendo-text">
                  <img
                    src="/assets/img/Switch.png"
                    alt="Handheld"
                    className="h-12 mb-2"
                  />
                  Handheld mode
                </div>
              </div>
              <p className="text-xs text-nintendo-textMuted max-w-[500px] leading-relaxed">
                Software compatibility and play experience may differ on
                Nintendo Switch Lite. Additional accessories may be required
                (sold separately). See support for details.
              </p>
            </div>
          </div>

          {/* Other rows */}
          <div className="flex items-center py-6 border-b border-nintendo-border2">
            <div className="flex items-center gap-3 w-80 font-semibold text-nintendo-textDark">
              <img
                src="/assets/img/happy-beaming.png"
                alt=""
                className="w-12"
              />
              Nintendo account family-group lending
            </div>
            <div className="flex-1 text-nintendo-text">Supported</div>
          </div>

          <div className="flex items-center py-6 border-b border-nintendo-border2">
            <div className="flex items-center gap-3 w-80 font-semibold text-nintendo-textDark">
              <img src="/assets/img/joystick-alt.png" alt="" className="w-12" />
              System
            </div>
            <div className="flex-1 text-nintendo-text">Nintendo Switch</div>
          </div>

          <div className="flex items-start py-6 border-b border-nintendo-border2">
            <div className="flex items-center gap-3 w-80 font-semibold text-nintendo-textDark">
              <img src="/assets/img/globe-alt-2.png" alt="" className="w-12" />
              Supported languages
            </div>
            <div className="flex-1 text-nintendo-text leading-relaxed">
              Japanese, French, German, Italian, Spanish, Korean, Portuguese,
              Russian, Simplified Chinese, Latin American Spanish, Traditional
              Chinese, American English
            </div>
          </div>

          {/* ESRB */}
          <div className="flex items-start py-6 border-b border-nintendo-border2">
            <div className="flex items-center mt-2 gap-3  w-80 font-semibold text-[#333]">
              <img src="/assets/img/gear.png" alt="" className="w-12" />
              ESRB rating
            </div>
            {/* ESRB */}
            <div className="mr-48">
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
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
