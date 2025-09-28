import element2 from "../../assets/element2.png"
import Container from '../Layout/Container'

const Choose = () => {
    return (
        <div className='z-[1] relative pt-[100px] pb-[91px] bg-bgWhite'>
            <img src={element2} alt="" className="absolute top-0 left-0 z-[-1]"/>
            <Container>
                <div className='flex justify-between'>
                    <div className='w-[50%]  space-y-[0px]'>
                        <div className='flex space-x-[37px] py-[30px] pl-[20px] pr-[146px] rounded-[15px] transition-all duration-300 hover:bg-[#ffffff] hover:shadow-[10px_30px_60px_0] hover:shadow-[#A2A9C0]/50'>
                            <div className='flex mt-[10px]'>
                                <div className='w-[25px] h-[25px] bg-primary rounded-[50%]'></div>
                                <div className='w-[25px] h-[25px] bg-[#CBC8F0] rounded-[50%] ml-[-15px]'></div>
                            </div>
                            <p className='font-normal font-paprika text-[18px] text-para-color leading-[30px] w-[319px]'>We solve real-world problems through people and the web.</p>
                        </div>
                        <div className='flex space-x-[37px] py-[30px] pl-[20px] pr-[146px] rounded-[15px] transition-all duration-300 hover:bg-[#ffffff] hover:shadow-[10px_30px_60px_0] hover:shadow-[#A2A9C0]/50'>
                            <div className='flex mt-[10px]'>
                                <div className='w-[25px] h-[25px] bg-primary rounded-[50%]'></div>
                                <div className='w-[25px] h-[25px] bg-[#CBC8F0] rounded-[50%] ml-[-15px]'></div>
                            </div>
                            <p className='font-normal font-paprika text-[18px] text-para-color leading-[30px] w-[366px]'>We make processes and technology work efficiently together.</p>
                        </div>
                        <div className='flex space-x-[37px] py-[30px] pl-[20px] pr-[146px] rounded-[15px] transition-all duration-300 hover:bg-[#ffffff] hover:shadow-[10px_30px_60px_0] hover:shadow-[#A2A9C0]/50'>
                            <div className='flex mt-[10px]'>
                                <div className='w-[25px] h-[25px] bg-primary rounded-[50%]'></div>
                                <div className='w-[25px] h-[25px] bg-[#CBC8F0] rounded-[50%] ml-[-15px]'></div>
                            </div>
                            <p className='font-normal font-paprika text-[18px] text-para-color leading-[30px] w-[319px]'>We advance improve existing technology through research and development.</p>
                        </div>
                        <div className='flex space-x-[37px] py-[30px] pl-[20px] pr-[146px] rounded-[15px] transition-all duration-300 hover:bg-[#ffffff] hover:shadow-[10px_30px_60px_0] hover:shadow-[#A2A9C0]/50'>
                            <div className='flex mt-[10px]'>
                                <div className='w-[25px] h-[25px] bg-primary rounded-[50%]'></div>
                                <div className='w-[25px] h-[25px] bg-[#CBC8F0] rounded-[50%] ml-[-15px]'></div>
                            </div>
                            <p className='font-normal font-paprika text-[18px] text-para-color leading-[30px] w-[319px]'>We develop long-lasting and scalable solutions, relationships partnerships.</p>
                        </div>
                    </div>
                    <div className='w-[50%] ml-[186px]'>
                        <div className=''>
                            <h2 className='font-open font-bold text-[48px] text-black-color'>Why Choose Us</h2>
                            <p className='font-normal font-paprika text-[18px] text-para-color leading-[30px] mt-[9px] w-[393px]'>We are now a team of strategists, engineers, designers, and marketers who both use and develop technology for a variety of client needs.</p>
                            <button className='font-bold font-open text-[20px] text-btn-color py-[20px] px-[40px] rounded-[40px] bg-primary mt-[41px] border-2 border-primary transition-all duration-300 hover:bg-transparent hover:text-primary'>Contact Us</button>
                        </div>
                    </div>
                    <div></div>
                </div>
            </Container>
        </div>
    )
}

export default Choose