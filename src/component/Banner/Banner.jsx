import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { CiCloudOn } from 'react-icons/ci';
import { FaApple, FaCheckCircle, FaGooglePlay } from 'react-icons/fa';

const Banner = () => {
    return (
        <div className='w-full bg-gradient-to-br from-gray-50 to-gray-100/50'>
            <div className='max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-12 sm:py-16 md:py-20 lg:py-28'>
                <div className='flex flex-col lg:flex-row gap-8 md:gap-12 lg:gap-16 items-center'>
                    {/* Left Content */}
                    <div className='w-full lg:w-1/2 text-center lg:text-left'>
                        {/* Trust Badge */}
                        <div className='inline-flex items-center gap-2 bg-white/60 backdrop-blur-sm rounded-full px-4 py-1.5 shadow-sm mb-4 lg:mb-5'>
                            <div className='w-2 h-2 rounded-full bg-green-500 animate-pulse'></div>
                            <p className='text-xs sm:text-sm font-medium text-gray-700'>Trusted by 10,000+ users</p>
                        </div>

                        {/* Heading */}
                        <h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight'>
                            We Build <span className='bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent'>Productive</span> Apps
                        </h1>

                        {/* Description */}
                        <p className='my-4 sm:my-5 text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed max-w-xl mx-auto lg:mx-0'>
                            At HERO.IO, we craft innovative apps designed to make everyday life simpler, smarter, and more exciting. 
                            Our goal is to turn your ideas into digital experiences that truly make an impact.
                        </p>

                        {/* Feature Chips */}
                        <div className='flex flex-wrap justify-center lg:justify-start gap-4 sm:gap-6 my-5 sm:my-6'>
                            <div className='flex items-center gap-1.5 bg-white/50 rounded-full px-3 py-1.5 shadow-sm'>
                                <CiCloudOn className='text-blue-500 text-base sm:text-lg font-bold' />
                                <span className='text-xs sm:text-sm font-medium text-gray-700'>Cloud Based</span>
                            </div>
                            <div className='flex items-center gap-1.5 bg-white/50 rounded-full px-3 py-1.5 shadow-sm'>
                                <CiCloudOn className='text-blue-500 text-base sm:text-lg font-bold' />
                                <span className='text-xs sm:text-sm font-medium text-gray-700'>Secure Data</span>
                            </div>
                            <div className='flex items-center gap-1.5 bg-white/50 rounded-full px-3 py-1.5 shadow-sm'>
                                <CiCloudOn className='text-blue-500 text-base sm:text-lg font-bold' />
                                <span className='text-xs sm:text-sm font-medium text-gray-700'>Lightning Fast</span>
                            </div>
                        </div>

                        {/* Download Buttons */}
                        <div className='flex flex-col sm:flex-row justify-center lg:justify-start gap-3 sm:gap-4 my-6 sm:my-8'>
                            <Link 
                                href='/' 
                                className='group bg-blue-600 hover:bg-blue-700 text-white rounded-2xl px-5 sm:px-6 py-3 sm:py-4 flex items-center gap-3 transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-0.5'
                            >
                                <FaGooglePlay className='text-xl sm:text-2xl' />
                                <div className='text-left'>
                                    <p className='text-[10px] sm:text-xs font-medium opacity-80'>GET IT ON</p>
                                    <p className='text-sm sm:text-base font-bold'>Google Play</p>
                                </div>
                            </Link>
                            <Link 
                                href='/' 
                                className='group bg-gray-800 hover:bg-gray-900 text-white rounded-2xl px-5 sm:px-6 py-3 sm:py-4 flex items-center gap-3 transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-0.5'
                            >
                                <FaApple className='text-xl sm:text-2xl' />
                                <div className='text-left'>
                                    <p className='text-[10px] sm:text-xs font-medium opacity-80'>Download on the</p>
                                    <p className='text-sm sm:text-base font-bold'>App Store</p>
                                </div>
                            </Link>
                        </div>

                        {/* Feature List */}
                        <div className='flex flex-wrap justify-center lg:justify-start gap-4 sm:gap-6 mt-4 sm:mt-5 pt-2 sm:pt-3 border-t border-gray-200/50'>
                            <div className='flex items-center gap-2'>
                                <FaCheckCircle className='text-green-500 text-sm sm:text-base' />
                                <span className='text-xs sm:text-sm text-gray-600'>30-day free trial</span>
                            </div>
                            <div className='flex items-center gap-2'>
                                <FaCheckCircle className='text-green-500 text-sm sm:text-base' />
                                <span className='text-xs sm:text-sm text-gray-600'>No credit card required</span>
                            </div>
                            <div className='flex items-center gap-2'>
                                <FaCheckCircle className='text-green-500 text-sm sm:text-base' />
                                <span className='text-xs sm:text-sm text-gray-600'>24/7 Support</span>
                            </div>
                        </div>
                    </div>

                    {/* Right Image */}
                    <div className='w-full lg:w-1/2 flex justify-center mt-6 lg:mt-0'>
                        <div className='relative'>
                            {/* Decorative blur behind image */}
                            <div className='absolute inset-0 bg-blue-500/20 rounded-full blur-3xl scale-75'></div>
                            <div className='relative transform hover:scale-105 transition-transform duration-500'>
                                <Image
                                    src='/hero.png'
                                    alt='Hero illustration showing productive apps'
                                    width={450}
                                    height={450}
                                    className='w-auto h-auto max-w-[280px] sm:max-w-[320px] md:max-w-[380px] lg:max-w-[450px]'
                                    priority
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Banner;