import logo from "../img/pizzashop.svg";

const Footer = () => {
  return (
    <footer className="bg-[#1A0500] pt-[90px] pb-[40px]">
      <div className="container mx-auto px-[20px] md:px-[40px] lg:px-[80px]">

        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-[60px]">

          <div className="flex justify-center lg:justify-start">
            <img
              src={logo}
              alt="logo"
              className="w-[150px] md:w-[170px]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-[40px] md:gap-[80px]">

            <div className="flex flex-col gap-[12px]">

              <a
                href="#home"
                className="text-white text-[16px] md:text-[18px] hover:text-[#FF8A2A] transition"
              >
                Home
              </a>

              <a
                href="#order"
                className="text-[#7B7B7B] text-[15px] md:text-[18px] hover:text-[#FF8A2A] transition"
              >
                To Order
              </a>

              <a
                href="#about"
                className="text-[#7B7B7B] text-[15px] md:text-[18px] hover:text-[#FF8A2A] transition"
              >
                About us
              </a>

              <a
                href="#events"
                className="text-[#7B7B7B] text-[15px] md:text-[18px] hover:text-[#FF8A2A] transition"
              >
                Events
              </a>

              <a
                href="#menu"
                className="text-[#7B7B7B] text-[15px] md:text-[18px] hover:text-[#FF8A2A] transition"
              >
                Menu
              </a>

            </div>

            <div className="flex flex-col gap-[12px]">

              <a
                href="#events"
                className="text-white text-[16px] md:text-[18px] hover:text-[#FF8A2A] transition"
              >
                Events
              </a>

              <a
                href="#events"
                className="text-[#7B7B7B] text-[15px] md:text-[18px] hover:text-[#FF8A2A] transition"
              >
                3 Pizza 1 Free Coffee
              </a>

              <a
                href="#events"
                className="text-[#7B7B7B] text-[15px] md:text-[18px] hover:text-[#FF8A2A] transition"
              >
                2 Pizza for 1 Price
              </a>

              <a
                href="#events"
                className="text-[#7B7B7B] text-[15px] md:text-[18px] hover:text-[#FF8A2A] transition"
              >
                Kitchen Tour
              </a>

            </div>

            <div className="flex flex-col gap-[12px]">

              <a
                href="#menu"
                className="text-white text-[16px] md:text-[18px] hover:text-[#FF8A2A] transition"
              >
                Menu
              </a>

              <a
                href="#menu"
                className="text-[#7B7B7B] text-[15px] md:text-[18px] hover:text-[#FF8A2A] transition"
              >
                Show All
              </a>

              <a
                href="#menu"
                className="text-[#7B7B7B] text-[15px] md:text-[18px] hover:text-[#FF8A2A] transition"
              >
                Seaproducts
              </a>

              <a
                href="#menu"
                className="text-[#7B7B7B] text-[15px] md:text-[18px] hover:text-[#FF8A2A] transition"
              >
                Vegan
              </a>

              <a
                href="#menu"
                className="text-[#7B7B7B] text-[15px] md:text-[18px] hover:text-[#FF8A2A] transition"
              >
                Meat
              </a>

            </div>

            <div className="flex flex-col gap-[12px]">

              <a
                href="#about"
                className="text-white text-[16px] md:text-[18px] hover:text-[#FF8A2A] transition"
              >
                About Us
              </a>

              <a
                href="#about"
                className="text-[#7B7B7B] text-[15px] md:text-[18px] hover:text-[#FF8A2A] transition"
              >
                Our History
              </a>

              <a
                href="#about"
                className="text-[#7B7B7B] text-[15px] md:text-[18px] hover:text-[#FF8A2A] transition"
              >
                Why We?
              </a>

            </div>

          </div>

        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-[25px] mt-[90px]">

          <a
            href="tel:+79373335533"
            className="text-[#FF8A2A] text-[20px] md:text-[24px] hover:opacity-80 transition"
          >
            +7 (937) 333-55-33
          </a>

          <div className="flex items-center gap-[18px] text-[#FF8A2A] text-[22px] md:text-[24px]">

            <a href="https://instagram.com">
              <i className="fa-brands fa-instagram hover:scale-110 transition"></i>
            </a>

            <a href="https://twitter.com">
              <i className="fa-brands fa-x-twitter hover:scale-110 transition"></i>
            </a>

            <a href="https://facebook.com">
              <i className="fa-brands fa-facebook hover:scale-110 transition"></i>
            </a>

          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;