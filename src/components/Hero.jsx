import { CiPlay1 } from 'react-icons/ci'
import img from '../img/heroleft.png'
import pizza from "../img/pizza.png";
import fries from '../img/fries.png'
import left from '../img/heroimg.jpg'
import { PiLightningFill } from 'react-icons/pi'

const Hero = () => {
  return (
    <div className="container px-4 md:px-0">
      <div className="flex flex-col lg:flex-row items-center justify-between min-h-[600px] lg:min-h-[850px] gap-y-8 lg:gap-x-12">

        <div className="flex flex-col max-w-full lg:max-w-[538px] gap-4 md:gap-5 text-center lg:text-left">

          <h1 className="font-extrabold text-[40px] md:text-[55px] lg:text-[69px] leading-[109.5%] text-white">
            The Fastest <br className="hidden md:block" />
            Pizza{' '}
            <PiLightningFill className="inline-block text-[#FF6432] text-[32px] md:text-[45px] lg:text-[56px] -rotate-[10deg]" />
            <br className="hidden md:block" />
            Delivery
          </h1>

          <p className="text-[#A3A3A3] text-[16px] md:text-[19.5px] leading-[26px] md:leading-[30px] max-w-full lg:max-w-[411px] mx-auto lg:mx-0">
            We will deliver juicy pizza for your family in 30 minutes,
            if the courier is late –{' '}
            <span className="text-white font-bold">
              pizza is free
            </span>
            !
          </p>

          <div className="flex flex-col gap-2 items-center lg:items-start">
            <p className="text-[#A3A3A3] text-[16px] md:text-[19.5px]">
              Cooking process:
            </p>

            <div className="relative w-[180px] md:w-[212px] h-[130px] md:h-[160px]">
              <img
                src={img}
                alt="recipe"
                className="w-full h-full object-cover rounded-[18px] md:rounded-[23px] drop-shadow-[0_4px_29px_rgba(255,78,21,0.1)]"
              />

              <button className="absolute inset-0 m-auto w-[50px] md:w-[60px] h-[50px] md:h-[60px] rounded-full bg-[#1D0800] flex items-center justify-center shadow-[0_4px_24px_rgba(255,61,0,0.67),0_4px_33px_#000] hover:scale-105 transition-transform">
                <CiPlay1 className="text-[#FF6432] text-[22px] md:text-[26px] translate-x-0.5" />
              </button>
            </div>
          </div>

          <div className="flex items-center mt-2 w-fit rounded-full border border-[#FF6432] overflow-hidden mx-auto lg:mx-0">
            <a href="#menu">
              <button className="w-[130px] md:w-[180px] h-[46px] md:h-[56px] text-white font-medium text-[16px] md:text-[20px] bg-gradient-to-r from-[#FF5E2A] to-[#FE9C1C] hover:opacity-90 transition-opacity">
                To order
              </button>
            </a>
            <a href="#menu">
              <button className="w-[130px] md:w-[180px] h-[46px] md:h-[56px] font-medium text-[16px] md:text-[20px] bg-[#1D0800] text-[#FF8A2A] hover:bg-[#2b1006] transition-all">
                Pizza-Menu
              </button>
            </a>
          </div>
        </div>

        <div className="relative w-full max-w-[350px] md:max-w-[456px] h-[300px] md:h-[500px] lg:h-[684px] flex-shrink-0 mt-8 lg:mt-0">
          <img
            src={left}
            alt="hero"
            className="w-full h-full object-cover rounded-[30px] md:rounded-[46px] drop-shadow-[0_4px_33px_rgba(255,78,21,0.29)]"
          />

          <img
            src={pizza}
            alt="pizza"
            className="hidden md:block absolute -top-[80px] lg:-top-[130px] -right-[40px] lg:-right-[75px] w-[150px] lg:w-[251px] drop-shadow-[0_4px_20px_rgba(255,78,21,0.4)]"
          />

          <img
            src={fries}
            alt="fries"
            className="hidden md:block absolute -bottom-[50px] lg:-bottom-[80px] -left-[70px] lg:-left-[120px] w-[140px] lg:w-[226px] drop-shadow-[0_4px_20px_rgba(255,78,21,0.3)]"
          />
        </div>

      </div>
    </div>
  )
}

export default Hero