import logo from '../../assets/nav-logo.png'
import Container from '../Layout/Container'

const Footer = () => {
    return (
        <div className='md:pt-[170px] pt-[120px] md:pb-[120px] pb-[10px] bg-[#48409C]'>
            <Container>
                <div className='flex md:flex-row flex-col md:space-x-[93px] md:gap-y-0 gap-y-6'>
                    <div className='w-[40%]'>
                        <img src={logo} alt="" />
                        <p className='font-for-footer font-normal md:text-[18px] text-bgWhite/70 md:leading-[180%] md:w-[449px] w-[330px] mx-auto mt-[44px]'>Install any demo or template with a single click. You can mix and match all the demos & templates. Every demo can be turned into one or multi-page.</p>
                    </div>
                    <div className='W-[60%] flex md:flex-row flex-col space-x-[100px] md:gap-y-0 gap-y-10 md:mt-0 mt-5'>
                        <div>
                            <h4 className='font-open font-semibold md:text-[24px] text-[18px] leading-[140%] text-[#FEFEFE]'>Features</h4>
                            <ul className='md:mt-[48px] mt-5 flex flex-col md:space-y-[30px] space-y-[15px] '>
                                <li className='font-for-footer font-semibold md:text-[20px] leading-[120%] text-[#FEFEFE]/60 transition-all duration-300 hover:text-[#FEFEFE]'><a href="">Home</a></li>
                                <li className='font-for-footer font-semibold md:text-[20px] leading-[120%] text-[#FEFEFE]/60 transition-all duration-300 hover:text-[#FEFEFE]'><a href="">About</a></li>
                                <li className='font-for-footer font-semibold md:text-[20px] leading-[120%] text-[#FEFEFE]/60 transition-all duration-300 hover:text-[#FEFEFE]'><a href="">Benifit</a></li>
                                <li className='font-for-footer font-semibold md:text-[20px] leading-[120%] text-[#FEFEFE]/60 transition-all duration-300 hover:text-[#FEFEFE]'><a href="">Pricing</a></li>
                                <li className='font-for-footer font-semibold md:text-[20px] leading-[120%] text-[#FEFEFE]/60 transition-all duration-300 hover:text-[#FEFEFE]'><a href="">Blog</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className='font-open font-semibold  md:text-[24px] text-[18px] leading-[140%] text-[#FEFEFE]'>Products</h4>
                            <ul className='md:mt-[48px] mt-5 flex flex-col md:space-y-[30px] space-y-[15px]'>
                                <li className='font-for-footer font-semibold md:text-[20px] leading-[120%] text-[#FEFEFE]/60 w-[167px] transition-all duration-300 hover:text-[#FEFEFE]'><a href="">Task Management</a></li>
                                <li className='font-for-footer font-semibold md:text-[20px] leading-[120%] text-[#FEFEFE]/60 transition-all duration-300 hover:text-[#FEFEFE]'><a href="">Company growth</a></li>
                                <li className='font-for-footer font-semibold md:text-[20px] leading-[120%] text-[#FEFEFE]/60 transition-all duration-300 hover:text-[#FEFEFE]'><a href="">Time tracking</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className='font-open font-semibold md:text-[24px] text-[18px] leading-[140%] text-[#FEFEFE]'>Support</h4>
                            <ul className='md:mt-[48px] mt-5 flex flex-col md:space-y-[30px] space-y-[15px]'>
                                <li className='font-for-footer font-semibold md:text-[20px] leading-[120%] text-[#FEFEFE]/60 w-[160px] transition-all duration-300 hover:text-[#FEFEFE]'><a href="">Customer service</a></li>
                                <li className='font-for-footer font-semibold md:text-[20px] leading-[120%] text-[#FEFEFE]/60 transition-all duration-300 hover:text-[#FEFEFE]'><a href="">Accessibility</a></li>
                                <li className='font-for-footer font-semibold md:text-[20px] leading-[120%] text-[#FEFEFE]/60 transition-all duration-300 hover:text-[#FEFEFE]'><a href="">Contact us</a></li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className='flex md:flex-row flex-col justify-between md:pt-[80px] pt-6'>
                    <h3 className='md:block hidden font-for-footer font-normal text-[18px] leading-[180%] text-[#FEFEFE]/70'>@20201 Innovate.All rights reserved.</h3>
                    <div className='flex space-x-[60px]'>
                        <a href="" className='font-for-footer font-normal md:text-[18px] text-[12px] leading-[180%] text-[#FEFEFE]/70 transition-all duration-300 hover:text-[#FEFEFE]'>Privacy policy</a>
                        <a href="" className='font-for-footer font-normal md:text-[18px] text-[12px] leading-[180%] text-[#FEFEFE]/70 transition-all duration-300 hover:text-[#FEFEFE]'>Terms & condition</a>
                    </div>
                         <h3 className='md:hidden block font-for-footer font-normal md:text-[18px] text-[14px] leading-[180%] text-[#FEFEFE]/70'>@20201 Innovate.All rights reserved.</h3>
                </div>
            </Container>
        </div>
    )
}

export default Footer