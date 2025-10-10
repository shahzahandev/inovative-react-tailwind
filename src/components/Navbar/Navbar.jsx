import Container from "../Layout/Container"
import logo from "../../assets/nav-logo.png"
import { Link } from "react-router"

const Navbar = () => {
    return (
        <div className=" bg-[#160C6D] py-[20px]">
            <Container>
                <div className="flex justify-between items-center">
                    <div>
                        <img src={logo} alt="" />
                    </div>
                    <div className="hidden md:flex items-center">
                        <ul className="flex mr-[126px] space-x-[68px]">
                            <li className="font-open font-semibold text-[18px] text-[#EFF4FA] capitalize transition-all duration-300 hover:text-[#1BBF00]"><Link to="/banner">home</Link></li>
                            <li className="font-open font-semibold text-[18px] text-[#EFF4FA] capitalize transition-all duration-300 hover:text-[#1BBF00]"><Link to="/success">about</Link></li>
                            <li className="font-open font-semibold text-[18px] text-[#EFF4FA] capitalize transition-all duration-300 hover:text-[#1BBF00]"><Link to="/choose">service</Link></li>
                            <li className="font-open font-semibold text-[18px] text-[#EFF4FA] capitalize transition-all duration-300 hover:text-[#1BBF00]"><Link to="/plan">Portfolio</Link></li>
                            <li className="font-open font-semibold text-[18px] text-[#EFF4FA] capitalize transition-all duration-300 hover:text-[#1BBF00]"><Link to="/also">blog</Link></li>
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