import logo from '../../assets/nav-logo.png'
import Container from '../Layout/Container'

const Footer = () => {
    return (
        <div className='pt-[146px] pb-[57px] bg-[#48409C]'>
            <Container>
                <div className='flex space-x-[93px]'>
                    <div className='w-[40%]'>
                        <img src={logo} alt="" />
                        <p className='font-for-footer font-normal text-[18px] text-bgWhite/70 leading-[180%] w-[449px] mx-auto mt-[44px]'>Install any demo or template with a single click. You can mix and match all the demos & templates. Every demo can be turned into one or multi-page.</p>
                    </div>
                    <div className='W-[60%] flex space-x-[100px]'>
                        <div>
                            <h4 className='font-open font-semibold text-[24px] leading-[140%] text-[#FEFEFE]'>Features</h4>
                            <ul className='mt-[48px] flex flex-col space-y-[30px] '>
                                <li className='font-for-footer font-semibold text-[20px] leading-[120%] text-[#FEFEFE]/60 transition-all duration-300 hover:text-[#FEFEFE]'><a href="">Home</a></li>
                                <li className='font-for-footer font-semibold text-[20px] leading-[120%] text-[#FEFEFE]/60 transition-all duration-300 hover:text-[#FEFEFE]'><a href="">About</a></li>
                                <li className='font-for-footer font-semibold text-[20px] leading-[120%] text-[#FEFEFE]/60 transition-all duration-300 hover:text-[#FEFEFE]'><a href="">Benifit</a></li>
                                <li className='font-for-footer font-semibold text-[20px] leading-[120%] text-[#FEFEFE]/60 transition-all duration-300 hover:text-[#FEFEFE]'><a href="">Pricing</a></li>
                                <li className='font-for-footer font-semibold text-[20px] leading-[120%] text-[#FEFEFE]/60 transition-all duration-300 hover:text-[#FEFEFE]'><a href="">Blog</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className='font-open font-semibold text-[24px] leading-[140%] text-[#FEFEFE]'>Products</h4>
                            <ul className='mt-[48px] flex flex-col space-y-[30px] '>
                                <li className='font-for-footer font-semibold text-[20px] leading-[120%] text-[#FEFEFE]/60 w-[167px] transition-all duration-300 hover:text-[#FEFEFE]'><a href="">Task Management</a></li>
                                <li className='font-for-footer font-semibold text-[20px] leading-[120%] text-[#FEFEFE]/60 transition-all duration-300 hover:text-[#FEFEFE]'><a href="">Company growth</a></li>
                                <li className='font-for-footer font-semibold text-[20px] leading-[120%] text-[#FEFEFE]/60 transition-all duration-300 hover:text-[#FEFEFE]'><a href="">Time tracking</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className='font-open font-semibold text-[24px] leading-[140%] text-[#FEFEFE]'>Support</h4>
                            <ul className='mt-[48px] flex flex-col space-y-[30px] '>
                                <li className='font-for-footer font-semibold text-[20px] leading-[120%] text-[#FEFEFE]/60 w-[160px] transition-all duration-300 hover:text-[#FEFEFE]'><a href="">Customer service</a></li>
                                <li className='font-for-footer font-semibold text-[20px] leading-[120%] text-[#FEFEFE]/60 transition-all duration-300 hover:text-[#FEFEFE]'><a href="">Accessibility</a></li>
                                <li className='font-for-footer font-semibold text-[20px] leading-[120%] text-[#FEFEFE]/60 transition-all duration-300 hover:text-[#FEFEFE]'><a href="">Contact us</a></li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className='flex justify-between pt-[80px]'>
                    <h3 className='font-for-footer font-normal text-[18px] leading-[180%] text-[#FEFEFE]/70'>@20201 Innovate.All rights reserved.</h3>
                    <div className='flex space-x-[60px]'>
                        <a href="" className='font-for-footer font-normal text-[18px] leading-[180%] text-[#FEFEFE]/70 transition-all duration-300 hover:text-[#FEFEFE]'>Privacy policy</a>
                        <a href="" className='font-for-footer font-normal text-[18px] leading-[180%] text-[#FEFEFE]/70 transition-all duration-300 hover:text-[#FEFEFE]'>Terms & condition</a>
                    </div>
                </div>
            </Container>
        </div>
    )
}

export default Footer