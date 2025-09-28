import { FaStar } from "react-icons/fa";
import slider1 from "../../assets/slider1.png"
// import slider2 from "../../assets/slider2.png"
// import slider3 from "../../assets/slider3.jpg"
import Container from '../Layout/Container'

const Slider = () => {
    return (
        <div className='py-[100px] bg-[#F8F8FF]'>
            <h2 className='text-center font-open font-bold text-[48px] text-black-color'>What The People Thinks About Us </h2>
            <Container>
                <div className="relative flex flex-col items-center pt-[156px] py-[56px] bg-[#ffffff] mt-[152px] shadow-[-15px_30px_50px_0] shadow-[#ABAFC7]/50 rounded-[20px]">
                    <img src={slider1} alt="" className="rounded-[50%] w-[20%] absolute top-[-100px]" />
                    <div className="flex space-x-[7px]">
                        <FaStar className="text-[#FF7628]" />
                        <FaStar className="text-[#FF7628]" />
                        <FaStar className="text-[#FF7628]" />
                        <FaStar className="text-[#FF7628]" />
                        <FaStar className="text-[#FF7628]" />
                    </div>
                    <p className="font-paprika font-normal text-[24px] text-[#726E9E] leading-[40px] w-[800px] mx-auto text-center mt-[34px]">Lesser Replenish bearing they’re him cattle kind dominion. You which fill place. Land she’d subdue divided gathering blessed seasons it. Without, wherein days.
                    </p>
                    <h3 className="font-open font-bold text-[25px] text-[#221A2C] mt-[48px]">Lukan Depina</h3>
                    <p className="font-paprika font-normal text-[16px] text-[#726E9E] leading-[25px] mt-[4px]">Ceo And Head Of Idea</p>
                </div>
            </Container>
        </div>
    )
}

export default Slider