import group1 from "../../assets/group1.png"
import group2 from "../../assets/group2.png"
import group3 from "../../assets/group3.png"
import Container from '../Layout/Container'

const Plan = () => {
    return (
        <div className='py-[50px] bg-[#F9F9FB]'>
            <Container>
                <div className="pt-[100px]"> 
                    <div className='text-center'>
                        <h2 className='font-open font-bold text-3xl md:text-[48px] text-black-color'> Choose The Right Plan</h2>
                    </div>
                 <div className="flex flex-col md:flex-row md:space-x-[30px]">
                    <div>
                        <div className=' flex flex-col py-[60px] bg-[#FFFFFF] rounded-[20px] text-center md:w-[370px] shadow-[0px_30px_60px_0] shadow-[#A2A9C0]/30 mt-[64px] transition-all duration-300 hover:bg-[#6B62C5] group'>
                            <h3 className='font-open font-bold text-2xl md:text-[30px] leading-[36px] text-black-color transition-all duration-300 group-hover:text-[#FAFAFE]'>Basic</h3>
                            <img src={group1} alt="" className="mt-[26px]"/>
                            <div className="mt-[20px] flex items-start mx-auto space-x-[3px]">
                                <span className="font-medium font-open text-[24px] leading-[25px] text-primary mt-[5px]">$</span>
                                <h2 className="font-extrabold font-open text-[36px] md:text-[48px] leading-[50px] text-primary">160</h2>
                            </div>
                            <p className="mt-[12px] md:w-[252px] w-[280px] font-paprika font-normal md:text-[18px] text-[14px] leading-[26px] text-para-color mx-auto transition-all duration-300 group-hover:text-[#E6E5F3]"> Responsive Design
                                Dynamic Elements Service Pages Custom Design & Features
                            </p>
                        </div>
                    </div>
                      <div>
                        <div className=' flex flex-col py-[60px] bg-[#FFFFFF] rounded-[20px] text-center md:w-[370px] shadow-[0px_30px_60px_0] shadow-[#A2A9C0]/30 mt-[64px] transition-all duration-300 hover:bg-[#6B62C5] group'>
                            <h3 className='font-open font-bold text-2xl md:text-[30px] leading-[36px] text-black-color transition-all duration-300 group-hover:text-[#FAFAFE]'>Professional</h3>
                            <img src={group2} alt="" className="mt-[26px]"/>
                            <div className="mt-[20px] flex items-start mx-auto space-x-[3px]">
                                <span className="font-medium font-open text-[24px] leading-[25px] text-primary mt-[5px]">$</span>
                                <h2 className="font-extrabold font-open text-[36px] md:text-[48px] leading-[50px] text-primary">240</h2>
                            </div>
                            <p className="mt-[12px]  md:w-[252px] w-[280px] font-paprika font-normal md:text-[18px] text-[14px] leading-[26px] text-para-color mx-auto transition-all duration-300 group-hover:text-[#E6E5F3]"> Responsive Design
                                Dynamic Elements Service Pages Custom Design & Features
                            </p>
                        </div>
                    </div>
                      <div>
                        <div className=' flex flex-col py-[60px] bg-[#FFFFFF] rounded-[20px] text-center md:w-[370px] shadow-[0px_30px_60px_0] shadow-[#A2A9C0]/30 mt-[64px] transition-all duration-300 hover:bg-[#6B62C5] group'>
                            <h3 className='font-open font-bold text-2xl md:text-[30px] leading-[36px] text-black-color transition-all duration-300 group-hover:text-[#FAFAFE]'>Exclusive</h3>
                            <img src={group3} alt="" className="mt-[26px]"/>
                            <div className="mt-[20px] flex items-start mx-auto space-x-[3px]">
                                <span className="font-medium font-open text-[24px] leading-[25px] text-primary mt-[5px]">$</span>
                                <h2 className="font-extrabold font-open text-[36px] md:text-[48px] leading-[50px] text-primary">325</h2>
                            </div>
                            <p className="mt-[12px]  md:w-[252px] w-[280px] font-paprika font-normal md:text-[18px] text-[14px]leading-[32px] text-para-color mx-auto transition-all duration-300 group-hover:text-[#E6E5F3]"> Responsive Design
                                Dynamic Elements Service Pages Custom Design & Features
                            </p>
                        </div>
                    </div>
                </div>
                </div>
            </Container>
        </div>
    )
}

export default Plan