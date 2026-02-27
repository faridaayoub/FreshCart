'use client';
import sliderImg from '../../../assets/home-slider-1.d79601a8.png';
import {Swiper, SwiperSlide} from 'swiper/react';
import 'swiper/css';
import Link from "next/link";
import {Navigation, Pagination, Autoplay} from 'swiper/modules';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons';


export default function Slider() {
  return (
    <>
    <section className='relative'>
        
        <Swiper modules={[Navigation, Pagination, Autoplay]} navigation={{prevEl: '.custom-prev', nextEl: '.custom-next'}} pagination={{clickable: true}} autoplay={{delay: 5000}} loop={true}>
            <SwiperSlide>
                <div
                style={{
                    backgroundImage: `url(${sliderImg.src})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
                className={`h-100 flex items-center justify-center`}
                >
                    <div className='overlay py-20 text-white p-4 w-full h-full bg-linear-to-r from-green-500/90 to-green-400/50'>
                        <div className="container h-full content-center">
                            <h2 className="text-3xl font-bold text-white mb-4 max-w-96">Fresh Products Delivered to your Door</h2>
                            <p>Get 20% off on your first order!</p>

                            <div className="mt-4">
                                <Link href= {`/products`} className=" btn bg-white border-2 border-white/50 text-green-500"> Shop Now</Link>
                                <Link href={`/deals`} className='btn bg-transparent border-2 border-white/50 text-white ml-2'>View Deals</Link>
                            </div>

                        </div>
                    </div>
                    
                </div>
            </SwiperSlide>
            <SwiperSlide>
                <div
                style={{
                    backgroundImage: `url(${sliderImg.src})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
                className={`h-100 flex items-center justify-center`}
                >
                    <div className='overlay py-20 text-white p-4 w-full h-full bg-linear-to-r from-green-500/90 to-green-400/50'>
                        <div className="container h-full content-center">
                            <h2 className="text-3xl font-bold text-white mb-4 max-w-96">Premium Quality Guaranteed</h2>
                            <p>Fresh From Farm To your Table</p>

                            <div className="mt-4">
                                <Link href= {`/products`} className=" btn bg-white border-2 border-white/50 text-green-500"> Shop Now</Link>
                                <Link href={`/deals`} className='btn bg-transparent border-2 border-white/50 text-white ml-2'>Learn More</Link>
                            </div>

                        </div>
                    </div>
                    
                </div>
            </SwiperSlide>
            <SwiperSlide>
                <div
                style={{
                    backgroundImage: `url(${sliderImg.src})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
                className={`h-100 flex items-center justify-center`}
                >
                    <div className='overlay py-20 text-white p-4 w-full h-full bg-linear-to-r from-green-500/90 to-green-400/50'>
                        <div className="container h-full content-center">
                            <h2 className="text-3xl font-bold text-white mb-4 max-w-96">Fast & Free Delivery </h2>
                            <p>Same Day Delivery Available</p>

                            <div className="mt-4">
                                <Link href= {`/products`} className=" btn bg-white border-2 border-white/50 text-green-500"> Order Now</Link>
                                <Link href={`/deals`} className='btn bg-transparent border-2 border-white/50 text-white ml-2'>Delivery Info</Link>
                            </div>

                        </div>
                    </div>
                    
                </div>
            </SwiperSlide>
        </Swiper>
<button className="z-20 custom-prev absolute left-4 top-1/2 -translate-y-1/2 cursor-pointer bg-white hover:bg-white text-green-500 w-14 h-14 rounded-full
  flex items-center justify-center">
            <FontAwesomeIcon icon={faChevronLeft} className='text-green-500 text-lg' />
        </button>
        <button className="z-20 custom-next absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer bg-white hover:bg-white text-green-500 w-14 h-14 rounded-full
  flex items-center justify-center">
            <FontAwesomeIcon icon={faChevronRight} className='text-green-500 text-lg' />
        </button>
        
    </section>
    </>
  )
}
