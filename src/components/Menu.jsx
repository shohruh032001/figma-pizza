import React, { useState } from "react";

import popularPizza from "../img/menupizza.jpg";

import pizza1 from "../img/pizza1.png";
import pizza2 from "../img/pizza2.png";
import pizza3 from "../img/pizza3.png";
import pizza4 from "../img/pizza4.png";
import pizza5 from "../img/pizza5.png";
import pizza6 from "../img/pizza6.png";
import pizza7 from "../img/pizza7.png";
import pizza8 from "../img/pizza8.png";

const pizzasData = [
  {
    id: 1,
    name: "Italian",
    category: "Meat",
    price: 8.35,
    image: pizza1,
  },
  {
    id: 2,
    name: "Venecia",
    category: "Vegetarian",
    price: 7.35,
    image: pizza2,
  },
  {
    id: 3,
    name: "Meat",
    category: "Sea products",
    price: 9.35,
    image: pizza3,
  },
  {
    id: 4,
    name: "Cheese",
    category: "Mushroom",
    price: 8.35,
    image: pizza4,
  },
  {
    id: 5,
    name: "Argentina",
    category: "Meat",
    price: 7.35,
    image: pizza5,
  },
  {
    id: 6,
    name: "Gribnaya",
    category: "Vegetarian",
    price: 6.35,
    image: pizza6,
  },
  {
    id: 7,
    name: "Tomato",
    category: "Sea products",
    price: 7.35,
    image: pizza7,
  },
  {
    id: 8,
    name: "Italian x2",
    category: "Mushroom",
    price: 8.35,
    image: pizza8,
  },
];

const sizes = [22, 28, 33];

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState("Show All");

  const [pizzaState, setPizzaState] = useState(
    pizzasData.map((pizza) => ({
      ...pizza,
      selectedSize: 28,
      quantity: 1,
    })),
  );

  const filteredPizzas =
    activeCategory === "Show All"
      ? pizzaState
      : pizzaState.filter((pizza) => pizza.category === activeCategory);

  const changeSize = (id, size) => {
    setPizzaState((prev) =>
      prev.map((pizza) =>
        pizza.id === id
          ? {
              ...pizza,
              selectedSize: size,
            }
          : pizza,
      ),
    );
  };

  const increaseQuantity = (id) => {
    setPizzaState((prev) =>
      prev.map((pizza) =>
        pizza.id === id
          ? {
              ...pizza,
              quantity: pizza.quantity + 1,
            }
          : pizza,
      ),
    );
  };

  const decreaseQuantity = (id) => {
    setPizzaState((prev) =>
      prev.map((pizza) =>
        pizza.id === id
          ? {
              ...pizza,
              quantity: pizza.quantity > 1 ? pizza.quantity - 1 : 1,
            }
          : pizza,
      ),
    );
  };

  return (
    <div id="menu" className="min-h-screen bg-[#1b0803] text-white px-4 md:px-10 py-10">
      <h1 className="text-3xl md:text-5xl font-bold text-center mb-8 md:mb-12">Menu</h1>

      <div className="flex justify-center flex-wrap gap-3 md:gap-5 mb-10 md:mb-16">
        {["Show All", "Meat", "Vegetarian", "Sea products", "Mushroom"].map(
          (category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 md:px-8 py-2 md:py-3 rounded-full text-sm md:text-base transition-all duration-300 ${
                activeCategory === category
                  ? "bg-orange-500 shadow-lg shadow-orange-500/40"
                  : "bg-[#2a120b]"
              }`}
            >
              {category}
            </button>
          ),
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10">
        {filteredPizzas.slice(0, 4).map((pizza) => {
          const sizePrice =
            pizza.selectedSize === 22 ? 0 : pizza.selectedSize === 28 ? 3 : 6;

          const totalPrice = (
            (pizza.price + sizePrice) *
            pizza.quantity
          ).toFixed(2);
          return (
            <div
              key={pizza.id}
              className="bg-[#220c06] rounded-[20px] md:rounded-[30px] p-4 md:p-6 text-center shadow-lg"
            >
              <img
                src={pizza.image}
                alt={pizza.name}
                className="w-28 h-28 md:w-36 md:h-36 object-contain mx-auto mb-3 md:mb-4 hover:scale-110 transition duration-300"
              />

              <h2 className="text-xl md:text-2xl font-semibold mb-2">{pizza.name}</h2>

              <p className="text-gray-400 text-xs md:text-sm leading-5 md:leading-6 mb-4 md:mb-5">
                Filling: onion, potato, tomato, mushrooms, cheese, olives,
                meat...
              </p>

              <div className="flex justify-center gap-2 md:gap-3 mb-4 md:mb-5">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => changeSize(pizza.id, size)}
                    className={`w-9 h-9 md:w-11 md:h-11 rounded-full border text-sm md:text-base transition-all duration-300 ${
                      pizza.selectedSize === size
                        ? "bg-orange-500 border-orange-500"
                        : "border-gray-500"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>

              <button className="border border-orange-500 text-orange-400 px-4 md:px-6 py-1.5 md:py-2 rounded-full text-sm md:text-base mb-4 md:mb-6 hover:bg-orange-500 hover:text-white transition">
                + Ingredients
              </button>

              <div className="flex items-center justify-between mb-4 md:mb-6">
                <h3 className="text-2xl md:text-3xl font-bold">${totalPrice}</h3>

                <div className="flex items-center gap-2 md:gap-3">
                  <button
                    onClick={() => decreaseQuantity(pizza.id)}
                    className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-[#34140b] text-sm md:text-base"
                  >
                    -
                  </button>

                  <span className="text-lg md:text-xl">{pizza.quantity}</span>

                  <button
                    onClick={() => increaseQuantity(pizza.id)}
                    className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-orange-500 text-sm md:text-base"
                  >
                    +
                  </button>
                </div>
              </div>

              <button className="w-full bg-orange-500 py-2.5 md:py-3 rounded-full text-sm md:text-base hover:scale-105 transition-all duration-300">
                Order Now
              </button>
            </div>
          );
        })}
      </div>

      <div className="relative w-full h-[200px] md:h-[320px] rounded-[25px] md:rounded-[40px] overflow-hidden my-10 md:my-20">
        <img src={popularPizza} alt="" className="w-full h-full object-cover" />

        <div className="absolute inset-0 bg-black/45"></div>

        <h1 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-2xl md:text-5xl font-bold text-white text-center px-4">
          MOST POPULAR PIZZA
        </h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10">
        {filteredPizzas.slice(4, 8).map((pizza) => {
          const totalPrice = (pizza.price * pizza.quantity).toFixed(2);

          return (
            <div
              key={pizza.id}
              className="bg-[#220c06] rounded-[20px] md:rounded-[30px] p-4 md:p-6 text-center shadow-lg"
            >
              <img
                src={pizza.image}
                alt={pizza.name}
                className="w-28 h-28 md:w-36 md:h-36 object-contain mx-auto mb-3 md:mb-4 hover:scale-110 transition duration-300"
              />

              <h2 className="text-xl md:text-2xl font-semibold mb-2">{pizza.name}</h2>

              <p className="text-gray-400 text-xs md:text-sm leading-5 md:leading-6 mb-4 md:mb-5">
                Filling: onion, potato, tomato, mushrooms, cheese, olives,
                meat...
              </p>

              <div className="flex justify-center gap-2 md:gap-3 mb-4 md:mb-5">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => changeSize(pizza.id, size)}
                    className={`w-9 h-9 md:w-11 md:h-11 rounded-full border text-sm md:text-base transition-all duration-300 ${
                      pizza.selectedSize === size
                        ? "bg-orange-500 border-orange-500"
                        : "border-gray-500"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>

              <button className="border border-orange-500 text-orange-400 px-4 md:px-6 py-1.5 md:py-2 rounded-full text-sm md:text-base mb-4 md:mb-6 hover:bg-orange-500 hover:text-white transition">
                + Ingredients
              </button>

              <div className="flex items-center justify-between mb-4 md:mb-6">
                <h3 className="text-2xl md:text-3xl font-bold">${totalPrice}</h3>

                <div className="flex items-center gap-2 md:gap-3">
                  <button
                    onClick={() => decreaseQuantity(pizza.id)}
                    className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-[#34140b] text-sm md:text-base"
                  >
                    -
                  </button>

                  <span className="text-lg md:text-xl">{pizza.quantity}</span>

                  <button
                    onClick={() => increaseQuantity(pizza.id)}
                    className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-orange-500 text-sm md:text-base"
                  >
                    +
                  </button>
                </div>
              </div>

              <button className="w-full bg-orange-500 py-2.5 md:py-3 rounded-full text-sm md:text-base hover:scale-105 transition-all duration-300">
                Order Now
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Menu;
