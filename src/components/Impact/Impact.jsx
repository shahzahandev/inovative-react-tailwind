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
                <h2 className="font-open font-bold text-[48px] text-black-color">We create real impact</h2>
                <p className="font-paprika font-normal text-[18px] text-para-color w-[558px] mx-auto mt-[23px]">We design, build and support websites and apps for clients worldwide. Create beautiful, eye-catching on-page messages without the need for a developer.
                </p>
            </div>
            <Container>
                <div className="flex justify-between">
                    <div className="space-x-[145px]">
                        <div className=" flex mt-[75px] space-x-[35px]">
                            <img src={icon1} alt="" className="w-[63px] h-[63px]" />
                            <div>
                                <h2 className="font-bold font-open text-[30px] text-black-color leading-[36px] capitalize">Competitive analysis</h2>
                                <p className="font-normal font-paprika text-[18px] text-para-color leading-[30px] w-[343px] mt-[20px]">With an all-new look and powerful features, Ekko is the best way to ensure success for your business.</p>
                            </div>
                        </div>
                        <div className=" flex mt-[75px] space-x-[35px]">
                            <img src={icon2} alt="" className="w-[63px] h-[63px]" />
                            <div>
                                <h2 className="font-bold font-open text-[30px] text-black-color leading-[36px] capitalize">Strategy And research</h2>
                                <p className="font-normal font-paprika text-[18px] text-para-color leading-[30px] w-[343px] mt-[20px]">Save money and start building your website using the best tools available on the market today.</p>
                            </div>
                        </div>
                    </div>
                    <div className="mt-[40px]">
                        <img src={impact} alt="" />
                    </div>
                </div>
            </Container>
        </div>
    )
}

export default Impact