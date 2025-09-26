'use client'
import Image from 'next/image'
import { Autoplay, Navigation, Scrollbar } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react'

import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/autoplay'

export default function Hero() {
  return (
    <div className='relative w-full min-h-[70vh] md:min-h-[90vh] max-h-[100vh] overflow-hidden mb-0.5'>
      <div className='absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center text-white z-10'>
        <h1>Juntos por el campo, unidos por el sabor</h1>
        <h4>Sostenibilidad - Transparencia - Bienestar</h4>
        <button className='mt-4 px-6 py-3 bg-brand-green text-white rounded hover:bg-brand-green-700 transition-colors'>
          Ver Productos
        </button>
      </div>
      <Swiper 
      modules={[Navigation, Scrollbar, Autoplay]}
      autoplay={{ delay: 5000 }} 
      loop={true} 
      navigation
      className='h-full'>
        <SwiperSlide className='h-full'>
          <Image
            src='/hero-front-image.webp'
            alt='Hero Image'
            width={1920}
            height={600}
            className='w-full h-full object-cover'
          />
        </SwiperSlide>
        <SwiperSlide  className='h-full'>
          <Image
            src='/hero-second-slide.png'
            alt='Hero Image'
            width={1920}
            height={600}
            className='w-full h-full object-cover'
          />
        </SwiperSlide>
        <SwiperSlide  className='h-full'>
          <Image
            src='/hero-third-slide.jpeg'
            alt='Hero Image'
            width={1920}
            height={600}
            className='w-full h-full object-cover'
          />
        </SwiperSlide>
      </Swiper>
    </div>
  )
}
