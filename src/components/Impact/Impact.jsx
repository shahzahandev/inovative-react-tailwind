import icon1 from "../../assets/icon1.png"
import icon2 from "../../assets/icon2.svg"
import element3 from "../../assets/element3.png"
import impact from "../../assets/impact.png"
import Container from '../Layout/Container'
 
const Impact = () => {
    return (
        <div className="z-[1] relative pt-[91px] pb-[100px] bg-[#ffffff]">
            <div className="absolute bottom-0 right-0 z-[-1]">
                <img src={element3} alt="" />
            </div>
            <div className="text-center">
                <h2 className="font-open font-bold md:text-[48px] text-3xl text-black-color">We create real impact</h2>
                <p className="font-paprika font-normal md:text-[18px] text-para-color md:w-[558px] w-[330px] mx-auto md:mt-[23px] mt-2">We design, build and support websites and apps for clients worldwide. Create beautiful, eye-catching on-page messages without the need for a developer.
                </p>
            </div>
            <Container>
                <div className="flex md:flex-row flex-col justify-between">
                    <div className="space-x-[145px]">
                        <div className=" flex md:mt-[75px] mt-6 gap-x-[35px]">
                            <img src={icon1} alt="" className="w-[63px] h-[63px]" />
                            <div>
                                <h2 className="font-bold font-open md:text-[30px] text-[18px] text-black-color leading-[36px] capitalize">Competitive analysis</h2>
                                <p className="font-normal font-paprika md:text-[18px] text-[14px] text-para-color leading-[25px] md:w-[343px] w-[250px] md:mt-[20px]">With an all-new look and powerful features, Ekko is the best way to ensure success for your business.</p>
                            </div>
                        </div>
                        <div className=" flex md:mt-[75px] mt-5 space-x-[35px]">
                            <img src={icon2} alt="" className="w-[63px] h-[63px]" />
                            <div>
                                <h2 className="font-bold font-open md:text-[30px] text-[18px] text-black-color leading-[36px] capitalize">Strategy And research</h2>
                                <p className="font-normal font-paprika md:text-[18px] text-[14px] text-para-color leading-[25px] md:w-[343px] w-[250px] md:mt-[20px]">Save money and start building your website using the best tools available on the market today.</p>
                            </div>
                        </div>
                    </div>
                    <div className="mt-[40px]">
                        <img src={impact} alt=""/>
                    </div>
                </div>
            </Container>
        </div>
    )
}

export default Impact