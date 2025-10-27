import element2 from "../../assets/element2.png"
import Container from '../Layout/Container'

const Choose = () => {
    return (
        <div className='z-[1] relative pt-[150px] md:pt-[130px] pb-[40px] md:pb-[81px] bg-bgWhite'>
            <img src={element2} alt="" className="absolute top-0 left-0 z-[-1]"/>
            <Container>
                <div className='md:flex md:justify-between space-y-5 md:space-y-0'>
                    <div className='md:w-[50%]  space-y-[5px]'>
                        <div className='flex space-x-[10px] md:space-x-[37px] py-[10px] md:py-[30px] pl-[20px] pr-[40px] md:pr-[146px] rounded-[15px] transition-all duration-300 hover:bg-[#ffffff] hover:shadow-[10px_30px_60px_0] hover:shadow-[#A2A9C0]/50'>
                            <div className='flex mt-[10px]'>
                                <div className='w-[25px] h-[25px] bg-primary rounded-[50%]'></div>
                                <div className='w-[25px] h-[25px] bg-[#CBC8F0] rounded-[50%] ml-[-15px]'></div>
                            </div>
                            <p className='font-normal font-paprika text-[12px] md:text-[18px] text-para-color leading-[30px] w-[400px] md:w-[319px]'>We solve real-world problems through people and the web.</p>
                        </div>
                        <div className='flex space-x-[10px] md:space-x-[37px] py-[10px] md:py-[30px] pl-[20px] pr-[40px] md:pr-[146px] rounded-[15px] transition-all duration-300 hover:bg-[#ffffff] hover:shadow-[10px_30px_60px_0] hover:shadow-[#A2A9C0]/50'>
                            <div className='flex mt-[10px]'>
                                <div className='w-[25px] h-[25px] bg-primary rounded-[50%]'></div>
                                <div className='w-[25px] h-[25px] bg-[#CBC8F0] rounded-[50%] ml-[-15px]'></div>
                            </div>
                            <p className='font-normal font-paprika text-[12px] md:text-[18px] text-para-color leading-[30px] w-[260px] w-md:[366px]'>We make processes and technology work efficiently together.</p>
                        </div>
                        <div className='flex space-x-[10px] md:space-x-[37px] py-[10px] md:py-[30px] pl-[20px] pr-[40px] md:pr-[146px] rounded-[15px] transition-all duration-300 hover:bg-[#ffffff] hover:shadow-[10px_30px_60px_0] hover:shadow-[#A2A9C0]/50'>
                            <div className='flex mt-[10px]'>
                                <div className='w-[25px] h-[25px] bg-primary rounded-[50%]'></div>
                                <div className='w-[25px] h-[25px] bg-[#CBC8F0] rounded-[50%] ml-[-15px]'></div>
                            </div>
                            <p className='font-normal font-paprika text-[12px] md:text-[18px] text-para-color leading-[30px] w-[260px] w-md:[319px]'>We advance improve existing technology through research and development.</p>
                        </div>
                        <div className='flex space-x-[10px] md:space-x-[37px] py-[10px] md:py-[30px] pl-[20px] pr-[40px] md:pr-[146px] rounded-[15px] transition-all duration-300 hover:bg-[#ffffff] hover:shadow-[10px_30px_60px_0] hover:shadow-[#A2A9C0]/50'>
                            <div className='flex mt-[10px]'>
                                <div className='w-[25px] h-[25px] bg-primary rounded-[50%]'></div>
                                <div className='w-[25px] h-[25px] bg-[#CBC8F0] rounded-[50%] ml-[-15px]'></div>
                            </div>
                            <p className='font-normal font-paprika text-[12px] md:text-[18px] text-para-color leading-[30px] w-[260px] w-md:[319px]'>We develop long-lasting and scalable solutions, relationships partnerships.</p>
                        </div>
                    </div>
                    <div className='w-[50%] ml-[20px] md:ml-[186px] mt-[10px] md:mt-0'>
                        <div className=''>
                            <h2 className='font-open font-bold text-[28px] md:text-[48px] text-black-color w-[300px] md:w-auto'>Why Choose Us</h2>
                            <p className='font-normal font-paprika text-[12px] md:text-[18px] text-para-color leading-[30px] mt-[5px] md:mt-[9px] w-[310px] md:w-[393px]'>We are now a team of strategists, engineers, designers, and marketers who both use and develop technology for a variety of client needs.</p>
                            <button className='font-bold font-open text-[12px] md:text-[20px] text-btn-color py-[10px] md:py-[20px] px-[20px] md:px-[40px] rounded-[40px] bg-primary mt-[10px] md:mt-[41px] border-2 border-primary transition-all duration-300 hover:bg-transparent hover:text-primary'>Contact Us</button>
                        </div>
                    </div>
                </div>
            </Container>
        </div>
    )
}

export default Choose