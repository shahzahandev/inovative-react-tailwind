import Container from "../Layout/Container"
import logo from "../../assets/nav-logo.png"

const Navbar = () => {
    return (
        <div className="absolute top-0 left-0 z-[99999] w-[100%] bg-[#160C6D]/20 py-[20px]">
            <Container>
                <div className="flex justify-between items-center">
                    <div>
                        <img src={logo} alt="" />
                    </div>
                    <div className="flex items-center">
                        <ul className="flex mr-[126px] space-x-[68px]">
                            <li className="font-open font-semibold text-[18px] text-[#EFF4FA] capitalize transition-all duration-300 hover:text-[#1BBF00]"><a href="">home</a></li>
                            <li className="font-open font-semibold text-[18px] text-[#EFF4FA] capitalize transition-all duration-300 hover:text-[#1BBF00]"><a href="">about</a></li>
                            <li className="font-open font-semibold text-[18px] text-[#EFF4FA] capitalize transition-all duration-300 hover:text-[#1BBF00]"><a href="">service</a></li>
                            <li className="font-open font-semibold text-[18px] text-[#EFF4FA] capitalize transition-all duration-300 hover:text-[#1BBF00]"><a href="">Portfolio</a></li>
                            <li className="font-open font-semibold text-[18px] text-[#EFF4FA] capitalize transition-all duration-300 hover:text-[#1BBF00]"><a href="">blog</a></li>
                        </ul>
                         <div>
                        <button className="font-open font-semibold text-[18px] text-[#EFF4FA] capitalize py-[14px] px-[28px] bg-[#1BBF00] border-2 border-[#1BBF00] rounded-[40px] transition-all duration-300 hover:text-[#1BBF00] hover:bg-transparent hover:border-2">contact us</button>
                    </div>
                    </div>
                </div>
            </Container>
        </div>
    )
}

export default Navbar