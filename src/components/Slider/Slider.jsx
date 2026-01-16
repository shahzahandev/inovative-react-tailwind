import { FaStar } from "react-icons/fa";
// import slider1 from "../../assets/slider1.png"
// import slider2 from "../../assets/slider2.png"
import slider3 from "../../assets/about-logo.png"
import Container from '../Layout/Container'

const Slider = () => {
    return (
        <div className='md:py-[100px] py-[120px] bg-[#F8F8FF]'>
            <h2 className='text-center font-open font-bold md:text-[48px] text-3xl md:w-auto w-[320px] mx-auto text-black-color'>What The People Thinks About Us </h2>
            <Container>
                <div className="relative flex flex-col items-center md:pt-[156px] md:pb-[56px] py-20 bg-[#ffffff] md:mt-[152px] mt-30 shadow-[-15px_30px_50px_0] shadow-[#ABAFC7]/50 rounded-[20px]">
                    <img src={slider3} alt="" className="rounded-[50%] md:w-[30%] absolute top-[-100px] md:left-95 left-8" />
                    <div className="flex space-x-[7px]">
                        <FaStar className="text-[#FF7628]" />
                        <FaStar className="text-[#FF7628]" />
                        <FaStar className="text-[#FF7628]" />
                        <FaStar className="text-[#FF7628]" />
                        <FaStar className="text-[#FF7628]" />
                    </div>
                    <p className="font-paprika font-normal md:text-[24px] text-[14px] text-[#726E9E] md:leading-[40px] md:w-[800px] w-[80%] mx-auto text-center md:mt-[34px] mt-3">Lesser Replenish bearing they’re him cattle kind dominion. You which fill place. Land she’d subdue divided gathering blessed seasons it. Without, wherein days.
                    </p>
                    <h3 className="font-open font-bold md:text-[25px] text-[18px] text-[#221A2C] md:mt-[48px] mt-4">Lukan Depina</h3>
                    <p className="font-paprika font-normal md:text-[16px] text-[12px] text-[#726E9E] leading-[25px] md:mt-[4px]">Ceo And Head Of Idea</p>
                </div>
            </Container>
        </div>
    )
}

export default Slider