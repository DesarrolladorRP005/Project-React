// Footer.tsx - Complete footer
const Footer = () => {
  return (
    <>
      {/* Red footer */}
      <div className="bg-nintendo-darkred text-center py-4">
        <div className="container mx-auto">
          <img
            src="/assets/img/Nintendo-Logo.png"
            alt="Nintendo"
            className="h-24 mx-auto"
          />
        </div>
      </div>

      {/* Main footer */}
      <footer className="bg-white py-12 px-8 lg:px-32">
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-8 lg:gap-0">
          {/* Col 1 */}
          <div className="lg:border-r border-[#ddd] lg:pr-10">
            <h4 className="text-base font-semibold mb-4 text-[#333]">
              About Nintendo
            </h4>
            <a
              href="#"
              className="block text-nintendo-red text-sm mb-2 no-underline hover:underline"
            >
              Careers
            </a>
            <a
              href="#"
              className="block text-nintendo-red text-sm mb-2 no-underline hover:underline"
            >
              Corporate Social Responsibility
            </a>
          </div>

          {/* Col 2 */}
          <div className="lg:border-r border-[#ddd] lg:px-10">
            <h4 className="text-base font-semibold mb-4 text-[#333]">Shop</h4>
            <a
              href="#"
              className="block text-nintendo-red text-sm mb-2 no-underline hover:underline"
            >
              Games
            </a>
            <a
              href="#"
              className="block text-nintendo-red text-sm mb-2 no-underline hover:underline"
            >
              Hardware
            </a>
            <a
              href="#"
              className="block text-nintendo-red text-sm mb-2 no-underline hover:underline"
            >
              Merchandise
            </a>
            <a
              href="#"
              className="block text-nintendo-red text-sm mb-2 no-underline hover:underline"
            >
              Sales and deals
            </a>
            <a
              href="#"
              className="block text-nintendo-red text-sm mb-2 no-underline hover:underline"
            >
              Exclusives
            </a>
            <a
              href="#"
              className="block text-nintendo-red text-sm mb-2 no-underline hover:underline"
            >
              Nintendo Switch Online
            </a>
            <a
              href="#"
              className="block text-nintendo-red text-sm no-underline hover:underline"
            >
              Nintendo Store US
            </a>
          </div>

          {/* Col 3 */}
          <div className="lg:border-r border-[#ddd] lg:px-10">
            <h4 className="text-base font-semibold mb-4 text-[#333]">Orders</h4>
            <a
              href="#"
              className="block text-nintendo-red text-sm mb-2 no-underline hover:underline"
            >
              Order details
            </a>
            <a
              href="#"
              className="block text-nintendo-red text-sm mb-2 no-underline hover:underline"
            >
              Shipping info
            </a>
            <a
              href="#"
              className="block text-nintendo-red text-sm mb-2 no-underline hover:underline"
            >
              Refunds and returns
            </a>
            <a
              href="#"
              className="block text-nintendo-red text-sm no-underline hover:underline"
            >
              FAQ
            </a>
          </div>

          {/* Col 4 */}
          <div className="lg:border-r border-[#ddd] lg:px-10">
            <h4 className="text-base font-semibold mb-4 text-[#333]">
              Support
            </h4>
            <a
              href="#"
              className="block text-nintendo-red text-sm mb-2 no-underline hover:underline"
            >
              Nintendo Switch 2
            </a>
            <a
              href="#"
              className="block text-nintendo-red text-sm mb-2 no-underline hover:underline"
            >
              Nintendo Switch
            </a>
            <a
              href="#"
              className="block text-nintendo-red text-sm mb-2 no-underline hover:underline"
            >
              Nintendo Account
            </a>
            <a
              href="#"
              className="block text-nintendo-red text-sm mb-2 no-underline hover:underline"
            >
              Apps and other products
            </a>
            <a
              href="#"
              className="block text-nintendo-red text-sm mb-2 no-underline hover:underline"
            >
              Other systems
            </a>
            <a
              href="#"
              className="block text-nintendo-red text-sm mb-2 no-underline hover:underline"
            >
              Repairs
            </a>
            <a
              href="#"
              className="block text-nintendo-red text-sm mb-2 no-underline hover:underline"
            >
              Nintendo product recycling
            </a>
            <a
              href="#"
              className="block text-nintendo-red text-sm mb-2 no-underline hover:underline"
            >
              Warranty
            </a>
            <a
              href="#"
              className="block text-nintendo-red text-sm no-underline hover:underline"
            >
              Licensed product information
            </a>
          </div>

          {/* Col 5 */}
          <div className="lg:border-r border-[#ddd] lg:pl-10">
            <div className="mb-8">
              <h4 className="text-base font-semibold mb-4 text-[#333]">
                Parents
              </h4>
              <a
                href="#"
                className="block text-nintendo-red text-sm mb-2 no-underline hover:underline"
              >
                Info for parents
              </a>
              <a
                href="#"
                className="block text-nintendo-red text-sm no-underline hover:underline"
              >
                Parental controls
              </a>
            </div>
            <div>
              <h4 className="text-base font-semibold mb-4 text-[#333]">
                Community guidelines
              </h4>
              <a
                href="#"
                className="block text-nintendo-red text-sm mb-2 no-underline hover:underline"
              >
                Community guidelines
              </a>
              <a
                href="#"
                className="block text-nintendo-red text-sm no-underline hover:underline"
              >
                Online safety
              </a>
            </div>
          </div>

          {/* Col 6 */}
          <div className="lg:pl-10">
            <div className="mb-8">
              <h4 className="text-base font-semibold mb-4 text-[#333]">
                Privacy
              </h4>
              <a
                href="#"
                className="block text-nintendo-red text-sm mb-2 no-underline hover:underline"
              >
                Privacy policy
              </a>
              <a
                href="#"
                className="block text-nintendo-red text-sm no-underline hover:underline"
              >
                Cookies and interest-based ads
              </a>
            </div>
            <div>
              <h4 className="text-base font-semibold mb-4 text-[#333]">
                Documents and policies
              </h4>
              <a
                href="#"
                className="block text-nintendo-red text-sm mb-2 no-underline hover:underline"
              >
                Health and safety precautions
              </a>
              <a
                href="#"
                className="block text-nintendo-red text-sm mb-2 no-underline hover:underline"
              >
                Wireless regulatory info
              </a>
              <a
                href="#"
                className="block text-nintendo-red text-sm no-underline hover:underline"
              >
                Supply chain transparency
              </a>
            </div>
          </div>
        </div>

        {/* Social + ESRB */}
        <div className="flex flex-col lg:flex-row justify-between items-center mt-10 gap-5 pt-4 border-t border-[#ddd]">
          <img src="/assets/img/Redes-logo.png" alt="Social" className="w-80" />
          <img src="/assets/img/ESRB_Logo.png" alt="ESRB" className="w-15" />
        </div>
      </footer>
      {/* Bottom bar */}
      <div className="bg-nintendo-dark text-white text-xs">
        <div className="max-w-7xl mx-auto lg:px-14  py-8 flex flex-col lg:flex-row justify-between items-center gap-4">
          {/* Texto izquierda */}
          <div className="text-center lg:text-left leading-relaxed">
            © Nintendo. Games are property of their respective owners. Nintendo
            of America Inc. Headquarters are in Redmond, Washington, USA
          </div>

          {/* Links derecha */}
          <div className="flex items-center gap-4 flex-wrap justify-center lg:justify-end">
            <a href="#" className="hover:underline whitespace-nowrap">
              Contact us
            </a>
            <a href="#" className="hover:underline whitespace-nowrap">
              Website feedback
            </a>
            <a href="#" className="hover:underline whitespace-nowrap">
              Terms of Use
            </a>

            {/* Idioma */}
            <div className="flex items-center gap-2">
              <img
                src="/assets/img/pngimg.com-flags_PNG14592.png"
                alt="USA flag"
                className="w-5 h-auto"
              />
              <span className="whitespace-nowrap">English (United States)</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Footer;
