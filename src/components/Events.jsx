import eventspizza from "../img/eventspizza.png";
import desert from "../img/desert.png";
import people from "../img/people.png";
import kitchen from "../img/kitchen.png";
import peperoni from "../img/peperoni.png";
import mean from "../img/mean.png";
import cheese from "../img/cheese.png";

export default function Events() {
  return (
    <div id="events" className="min-h-screen px-4 md:px-8 py-10 text-white md:ml-[100px]">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="relative h-[200px] md:h-[240px] rounded-[20px] md:rounded-[30px] overflow-hidden">
          <img
            src={eventspizza}
            alt="events"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="absolute inset-0 p-4 md:p-6 flex flex-col justify-between">
            <h1 className="font-medium text-[20px] md:text-[25px] leading-[109%] mt-[20px] md:mt-[30px]">
              HOW WE <br /> COOKING
            </h1>
            <button className="w-[140px] md:w-[180px] h-[44px] md:h-[52px] rounded-full bg-gradient-to-r from-orange-400 to-orange-600 text-[16px] md:text-lg">
              More
            </button>
          </div>
        </div>

        <div className="relative h-[200px] md:h-[240px] rounded-[20px] md:rounded-[30px] overflow-hidden">
          <img
            src={desert}
            alt="desert"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="absolute inset-0 p-4 md:p-6 flex flex-col justify-between">
            <h1 className="font-medium text-[20px] md:text-[25px] leading-[109%] mt-[30px] md:mt-[40px]">
              OUR BLOG
            </h1>
            <button className="w-[140px] md:w-[180px] h-[44px] md:h-[52px] rounded-full bg-gradient-to-r from-orange-400 to-orange-600 text-[16px] md:text-lg">
              More
            </button>
          </div>
        </div>

        <div className="flex flex-col justify-center px-4 sm:col-span-2 lg:col-span-1">
          <h1 className="font-extrabold text-[35px] md:text-[50px] leading-[110%] tracking-[0%] text-center lg:text-left">
            Events
          </h1>
          <p className="font-normal text-[16px] md:text-[19px] leading-[136%] tracking-[0%] text-gray-400 mt-[6px] text-center lg:text-right">
            There are regular events in our pizzeria that will allow you to eat
            delicious food for a lower price!
          </p>
        </div>

        <div className="relative h-[200px] md:h-[240px] rounded-[20px] md:rounded-[30px] overflow-hidden">
          <img
            src={people}
            alt="people"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="absolute inset-0 p-4 md:p-6 flex flex-col justify-between">
            <h1 className="font-medium text-[20px] md:text-[25px] leading-[109%] mt-[30px] md:mt-[40px] grow">
              TWO PIZZA <br /> FOR 1 PRICE
            </h1>
            <button className="w-[140px] md:w-[180px] h-[44px] md:h-[52px] rounded-full bg-gradient-to-r from-orange-400 to-orange-600 text-[16px] md:text-lg">
              More
            </button>
          </div>
        </div>

        <div className="relative h-[200px] md:h-[240px] rounded-[20px] md:rounded-[30px] overflow-hidden">
          <img
            src={kitchen}
            alt="kitchen"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="absolute inset-0 p-4 md:p-6 flex flex-col justify-between">
            <h1 className="font-medium text-[20px] md:text-[25px] leading-[109%] mt-[30px] md:mt-[40px]">
              KITCHEN <br /> TOUR
            </h1>
            <button className="w-[140px] md:w-[180px] h-[44px] md:h-[52px] rounded-full bg-gradient-to-r from-orange-400 to-orange-600 text-[16px] md:text-lg">
              More
            </button>
          </div>
        </div>

        <div className="hidden lg:block"></div>

        <div className="relative h-[200px] md:h-[240px] rounded-[20px] md:rounded-[30px] overflow-hidden">
          <img
            src={peperoni}
            alt="peperoni"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="absolute inset-0 p-4 md:p-6 flex flex-col justify-between">
            <h1 className="font-medium text-[20px] md:text-[25px] leading-[109%] mt-[30px] md:mt-[40px]">
              FREE COFFEE <br /> FOR 3 PIZZA
            </h1>
            <button className="w-[140px] md:w-[180px] h-[44px] md:h-[52px] rounded-full bg-gradient-to-r from-orange-400 to-orange-600 text-[16px] md:text-lg">
              More
            </button>
          </div>
        </div>

        <div className="relative h-[200px] md:h-[240px] rounded-[20px] md:rounded-[30px] overflow-hidden">
          <img
            src={mean}
            alt="mean"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="absolute inset-0 p-4 md:p-6 flex flex-col justify-between">
            <h1 className="font-medium text-[20px] md:text-[25px] leading-[109%] mt-[30px] md:mt-[40px]">
              OUR <br /> INSTAGRAM
            </h1>
            <button className="w-[140px] md:w-[180px] h-[44px] md:h-[52px] rounded-full bg-gradient-to-r from-orange-400 to-orange-600 text-[16px] md:text-lg">
              More
            </button>
          </div>
        </div>

        <div className="relative h-[200px] md:h-[240px] rounded-[20px] md:rounded-[30px] overflow-hidden">
          <img
            src={cheese}
            alt="cheese"
            className="w-full h-full object-cover rounded-[20px] md:rounded-[30px]"
          />
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="absolute inset-0 p-4 md:p-6 flex flex-col justify-between">
            <h1 className="font-medium text-[20px] md:text-[25px] leading-[109%] mt-[30px] md:mt-[40px]">
              WHERE ARE <br /> YOU CHOOSE <br /> US?
            </h1>
            <button className="w-[140px] md:w-[180px] h-[44px] md:h-[52px] rounded-full bg-gradient-to-r from-orange-400 to-orange-600 text-[16px] md:text-lg">
              More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
