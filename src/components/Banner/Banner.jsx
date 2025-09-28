import React from 'react'
import Container from '../Layout/Container'

const Banner = () => {
  return (
    <div>
        <div className='relative z-[1] bg-[url(./assets/banner.jpg)] bg-no-repeat bg-cover bg-center pt-[246px] pb-[256px]'>
            <div className='z-[-1] absolute top-0 left-0 w-full h-full bg-[#6B62C5]/90'></div>
            <Container>
                <div className='text-center'>
                    <h1 className='text-[84px] text-[#FAFAFE] font-bold font-open w-[962px] mx-auto capitalize'>you’re Uniqie.Your Website Should Be Too</h1>
                    <p className='font-normal text-[24px] font-paprika text-[#E6E5F3] w-[715px] mx-auto mt-[20px]'>A beautiful website passionately crafted for your small business.  Our Digital Agency development has changed the way brands and businesses use technology for growing business. </p>
                    <div className='mt-[16px] flex space-x-[28px] justify-center'>
                        <button className='font-open font-bold text-[20px] text-[#ffffff] capitalize py-[20px] px-[40px] bg-[#1BBF00] rounded-[40px] border-2 border-[#1BBF00] transition-all duration-300 hover:bg-transparent'>get free quoto</button>
                        <button className='font-open font-bold text-[20px] text-[#ffffff] capitalize py-[20px] px-[40px] bg-transparent rounded-[40px] border-2 border-[#1BBF00] transition-all duration-300 hover:bg-[#1BBF00]'>Learn More</button>
                    </div>
                </div>
            </Container>
        </div>
    </div>
  )
}

export default Banner