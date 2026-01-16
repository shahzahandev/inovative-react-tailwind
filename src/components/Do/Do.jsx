import do1 from "../../assets/do-01.png"
import do2 from "../../assets/do-02.png"
import do3 from "../../assets/do-03.png"
import do4 from "../../assets/do-04.png"
import do5 from "../../assets/do-05.png"
import Container from '../Layout/Container'

const Do = () => {
    return (
        <div className='py-[20px] md:py-[100px] bg-[#F6F5FF]'>
            <Container>
                <div className="space-y-[10px] md:space-y-[30px]">
                    <div className='md:flex md:justify-between space-y-[10px] md:space-y-0'>
                        <div>
                            <h2 className='font-open font-bold text-[28px] md:text-[48px] text-black-color'>What We Do</h2>
                            <p className='font-normal font-open text-[14px] md:text-[18px] text-para-color md:leading-[30px] leading-[25px] tracking-[0.5px] mt-[5px] md:mt-[20px] w-[330px] md:w-[350px]'>We are now a team of strategists, engineers, designers, and marketers who both use and develop technology </p>
                            <button className='font-bold font-open text-[12px] md:text-[20px] text-btn-color py-[10px] md:py-[20px] px-[20px] md:px-[40px] rounded-[40px] bg-primary mt-[10px] md:mt-[56px] border-2 border-primary transition-all duration-300 hover:bg-transparent hover:text-primary'>Contact Us</button>
                        </div>
                        <div className=" z-[1] flex text-center flex-col items-center py-[20px] md:py-[49px] px-[100px] md:px-[46px] bg-[#ffffff] rounded-[15px] leading-[36px] transition-all duration-400 shadow-[0px_30px_60px_0] shadow-[#A2A9C0]/30 hover:bg-[#6B62C5] group md:mt-0 mt-10">
                            <img src={do1} alt="" className="" />
                            <h2 className="font-open font-bold md:text-[30px] text-[24px] text-black-color w-[270px] mt-[32px] capitalize transition-all duration-300 group-hover:text-[#FAFAFE]">web Design & Dev </h2>
                            <p className="font-paprika md:text-[18px] text-[14px] md:leading-[30px] leading-[25px] text-para-color mt-[16px] w-[257px] transition-all duration-300 group-hover:text-[#E6E5F3]">Social Media has changed the way we interact & do business while creating</p>
                            <div className="relative mt-[20px] transition-all duration-300">
                                <a href="" className=" font-open text-[18px] leading-[24px] text-black-color font-bold group-hover:text-[#E6E5F3]">Read more</a>
                                <div className=" z-[-1] absolute top-[-2px] right-[-10px] w-[27px] h-[40px] bg-[#1BBF00]/30 rounded-tr-[20px] rounded-br-[20px] transition-all duration-500 group-hover:bg-[#ffffff]/30 group-hover:w-[117px] group-hover:rounded-tl-[20px] group-hover:rounded-bl-[20px]"></div>
                            </div>
                        </div>
                        <div className=" z-[1] flex flex-col items-center py-[49px] px-[46px] bg-[#ffffff] rounded-[15px] leading-[36px] text-center transition-all duration-400 shadow-[0px_30px_60px_0] shadow-[#A2A9C0]/30 hover:bg-[#6B62C5] group">
                            <img src={do2} alt="" className="" />
                            <h2 className="font-open font-bold md:text-[30px] text-[24px] text-black-color w-[270px] mt-[32px] capitalize transition-all duration-300 group-hover:text-[#FAFAFE]">Software Dev</h2>
                            <p className="font-paprika md:text-[18px] text-[14px] leading-[25px] text-para-color mt-[6px] w-[257px] transition-all duration-300 group-hover:text-[#E6E5F3]">Content Marketing is the other fold of online advertisement. If you are looking to build</p>
                            <div className="relative mt-[20px] transition-all duration-300">
                                <a href="" className=" font-open text-[18px] leading-[24px] text-black-color font-bold group-hover:text-[#E6E5F3]">Read more</a>
                                <div className=" z-[-1] absolute top-[-2px] right-[-10px] w-[27px] h-[40px] bg-[#1BBF00]/30 rounded-tr-[20px] rounded-br-[20px] transition-all duration-500 group-hover:bg-[#ffffff]/30 group-hover:w-[117px] group-hover:rounded-tl-[20px] group-hover:rounded-bl-[20px]"></div>
                            </div>
                        </div>
                    </div>
                    {/* lowwer part */}
                    <div className='md:flex justify-between space-y-[10px] md:space-y-[30px]'>
                        <div className=" z-[1] flex flex-col items-center py-[49px] px-[46px] bg-[#ffffff] rounded-[15px] leading-[36px] shadow-[0px_30px_60px_0] shadow-[#A2A9C0]/30 transition-all duration-300 hover:bg-[#6B62C5] group text-center">
                            <img src={do3} alt="" className="" />
                            <h2 className="font-open font-bold md:text-[30px] text-[24px] text-black-color md:w-[270px] mx-auto mt-[32px] capitalize transition-all duration-300 group-hover:text-[#FAFAFE]">Content Writing</h2>
                            <p className="font-paprika md:text-[18px] text-[14px] md:leading-[30px] leading-[25px] text-para-color mt-[16px] md:w-[257px] w-[220px] mx-auto transition-all duration-300 group-hover:text-[#E6E5F3]">Social Media has changed the way we interact & do business while creating</p>
                            <div className="relative mt-[20px] transition-all duration-300">
                                <a href="" className=" font-open text-[18px] leading-[24px] text-black-color font-bold group-hover:text-[#E6E5F3]">Read more</a>
                                <div className=" z-[-1] absolute top-[-2px] right-[-10px] w-[27px] h-[40px] bg-[#1BBF00]/30 rounded-tr-[20px] rounded-br-[20px] transition-all duration-500 group-hover:bg-[#ffffff]/30 group-hover:w-[117px] group-hover:rounded-tl-[20px] group-hover:rounded-bl-[20px]"></div>
                            </div>
                        </div>
                        <div className=" z-[1] flex flex-col items-center py-[49px] px-[46px] bg-[#ffffff] rounded-[15px] leading-[36px] shadow-[0px_30px_60px_0] shadow-[#A2A9C0]/30 transition-all duration-300 hover:bg-[#6B62C5] group text-center">
                            <img src={do4} alt="" className="" />
                            <h2 className="font-open font-bold md:text-[30px] text-[24px] text-black-color md:w-[270px] mx-auto mt-[32px] capitalize transition-all duration-300 group-hover:text-[#FAFAFE]">Digital Marketing </h2>
                            <p className="font-paprika md:text-[18px] text-[14px] md:leading-[30px] leading-[25px] text-para-color mt-[16px] md:w-[257px] w-[240px] mx-auto transition-all duration-300 group-hover:text-[#E6E5F3]">Social Media has changed the way we interact & do business while creating</p>
                            <div className="relative mt-[20px] transition-all duration-300">
                                <a href="" className=" font-open text-[18px] leading-[24px] text-black-color font-bold group-hover:text-[#E6E5F3]">Read more</a>
                                <div className=" z-[-1] absolute top-[-2px] right-[-10px] w-[27px] h-[40px] bg-[#1BBF00]/30 rounded-tr-[20px] rounded-br-[20px] transition-all duration-500 group-hover:bg-[#ffffff]/30 group-hover:w-[117px] group-hover:rounded-tl-[20px] group-hover:rounded-bl-[20px]"></div>
                            </div>
                        </div>
                        <div className=" z-[1] flex flex-col items-center py-[49px] px-[46px] bg-[#ffffff] rounded-[15px] leading-[36px] shadow-[0px_30px_60px_0] shadow-[#A2A9C0]/30 transition-all duration-300 hover:bg-[#6B62C5] group text-center">
                            <img src={do5} alt="" className="" />
                            <h2 className="font-open font-bold md:text-[28px] text-[24px] text-black-color md:w-[300px] mx-auto mt-[32px] capitalize transition-all duration-300 group-hover:text-[#FAFAFE]">Support & Training </h2>
                            <p className="font-paprika md:text-[18px] text-[14px] md:leading-[30px] leading-[25px] text-para-color mt-[16px] md:w-[257px] w-[220px] mx-auto  transition-all duration-300 group-hover:text-[#E6E5F3]">Social Media has changed the way we interact & do business while creating</p>
                            <div className="relative mt-[20px] transition-all duration-300 ">
                                <a href="" className=" font-open text-[18px] leading-[24px] text-black-color font-bold group-hover:text-[#E6E5F3]">Read more</a>
                                <div className=" z-[-1] absolute top-[-2px] right-[-10px] w-[27px] h-[40px] bg-[#1BBF00]/30 rounded-tr-[20px] rounded-br-[20px] transition-all duration-500 group-hover:bg-[#ffffff]/30 group-hover:w-[117px] group-hover:rounded-tl-[20px] group-hover:rounded-bl-[20px]"></div>
                            </div>
                        </div>
                    </div>
                </div>

            </Container>
        </div>
    )
}

export default Do