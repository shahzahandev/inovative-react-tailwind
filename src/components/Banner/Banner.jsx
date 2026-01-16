import Choose from '../Choose/Choose'
import Impact from '../Impact/Impact'
import Container from '../Layout/Container'
import Plan from '../Plan/Plan'
import Success from '../Success/Success'
import Slider from '../Slider/Slider'
import Do from '../Do/Do'
import Also from '../Also/Also'
import Footer from '../Footer/Footer'

const Banner = () => {
  return (
    <div>
        <div className='relative z-[1] bg-[url(./assets/banner.jpg)] bg-no-repeat bg-cover bg-center pt-[180px] md:pt-[146px] pb-[100px] md:pb-[120px] overflow-x-hidden'>
            <div className='z-[-1] absolute top-0 left-0 w-full h-full bg-[#6B62C5]/90'></div>
            <Container>
                <div className='text-center'>
                    <h1 className='text-[32px] md:text-[84px] text-[#FAFAFE] font-bold font-open w-[360px] md:w-[962px] md:mx-auto capitalize'>you’re Uniqie.Your Website Should Be Too</h1>
                    <p className='font-normal text-[12px] md:text-[24px] font-paprika text-[#E6E5F3] w-[350px] md:w-[715px] md:mx-auto mt-[15px] md:mt-[20px]'>A beautiful website passionately crafted for your small business.  Our Digital Agency development has changed the way brands and businesses use technology for growing business. </p>
                    <div className='md:mt-[16px] mt-10 md:flex space-x-[14px] md:space-x-[28px] md:justify-center text-left ml-[50px]'>
                        <button className='font-open font-bold text-[12px] md:text-[20px] text-[#ffffff] capitalize py-[10px] md:py-[20px] px-[20px] md:px-[40px] bg-[#1BBF00] rounded-[40px] border-2 border-[#1BBF00] transition-all duration-300 hover:bg-transparent'>get free quoto</button>
                        <button className='font-open font-bold text-[12px] md:text-[20px] text-[#ffffff] capitalize py-[10px] md:py-[20px] px-[20px] md:px-[40px] bg-transparent rounded-[40px] border-2 border-[#1BBF00] transition-all duration-300 hover:bg-[#1BBF00]'>Learn More</button>
                    </div>
                </div>
            </Container>
        </div>
          <Success></Success>
          <Choose></Choose>
          <Plan></Plan>
          <Impact></Impact>
          <Slider></Slider>
          <Do></Do>
          <Also></Also>
          <Footer></Footer>
          
    </div>
  )
}

export default Banner