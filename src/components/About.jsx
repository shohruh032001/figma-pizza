import React from 'react';
import pizaass from '../img/pizaass.png'
import bigpizza from '../img/bigpizza.png'
import cheese from '../img/cheese2.png'

const AboutUs = () => {
    return (
        <section id="about" className="bg-[#1e0b07] text-white min-h-screen py-12 px-4 md:px-16 flex items-center justify-center font-sans overflow-hidden relative">

            <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center relative z-10">

                <div className="lg:col-span-6 flex flex-col justify-center space-y-6 md:space-y-8 text-center lg:text-left">
                    <div>
                        <h2 className="text-3xl md:text-4xl lg:text-6xl font-black mb-4 md:mb-6 tracking-wide">
                            About us
                        </h2>
                        <p className="text-gray-300 text-sm md:text-base leading-relaxed max-w-xl mx-auto lg:mx-0">
                            In just a couple of years, we have opened 6 outlets
                            in different cities: Kazan, Chelyabinsk, Ufa, Samara,
                            Izhevsk, and in the future we plan to develop the
                            network in other major cities of Russia.
                        </p>
                        <img src={pizaass} alt="pizaass" className='hidden md:block -ml-[35px] -mt-[22px]' />
                    </div>

                    <div>
                        <p className="text-gray-400 text-xs md:text-sm leading-relaxed max-w-xl mx-auto lg:mx-0">
                            The kitchen of each point is at least: 400-500
                            sq. m. meters, hundreds of employees, smoothly
                            performing work in order to receive / prepare /
                            form / deliver customer orders on time.
                        </p>
                    </div>
                </div>

                <div className="lg:col-span-6 flex justify-center items-center relative">
                    <div className="w-full max-w-[350px] md:max-w-full">
                        <img
                            src={bigpizza}
                            alt="Main Pizza"
                            className="w-full h-auto object-contain"
                        />
                    </div>
                </div>

            </div>
        </section>
    );
};

export default AboutUs;