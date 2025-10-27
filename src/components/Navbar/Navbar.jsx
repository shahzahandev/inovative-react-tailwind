import Container from "../Layout/Container"
import logo from "../../assets/nav-logo.png"
import { NavLink } from "react-router"
import { useState } from "react"
import { ImCross } from "react-icons/im";
import { FaBarsProgress } from "react-icons/fa6";



const Navbar = () => {
    const [show, setShow] = useState(false)
    return (
        <div className="fixed z-999999 w-full mx-auto bg-[#160C6D] py-[20px]">
            <Container>
                <div className="md:flex justify-between items-center">
                    <div className="hidden md:block">
                        <img src={logo} alt="" />
                    </div>
                    <div className="hidden md:flex items-center">
                        <ul className="flex mr-[126px] space-x-[68px]">
                            <li className="font-open font-semibold text-[18px] text-[#EFF4FA] capitalize transition-all duration-300 hover:text-[#1BBF00]">  <NavLink to="/" className={(e) => { return e.isActive ? "naviteam" : "" }}> home</NavLink></li>
                            <li className="font-open font-semibold text-[18px] text-[#EFF4FA] capitalize transition-all duration-300 hover:text-[#1BBF00]"><NavLink to="/success" className={(e) => { return e.isActive ? "naviteam" : "" }}>about</NavLink></li>
                            <li className="font-open font-semibold text-[18px] text-[#EFF4FA] capitalize transition-all duration-300 hover:text-[#1BBF00]"><NavLink to="/choose" className={(e) => { return e.isActive ? "naviteam" : "" }}>service</NavLink></li>
                            <li className="font-open font-semibold text-[18px] text-[#EFF4FA] capitalize transition-all duration-300 hover:text-[#1BBF00]"><NavLink to="/plan" className={(e) => { return e.isActive ? "naviteam" : "" }}>Portfolio</NavLink></li>
                            <li className="font-open font-semibold text-[18px] text-[#EFF4FA] capitalize transition-all duration-300 hover:text-[#1BBF00]"><NavLink to="/also" className={(e) => { return e.isActive ? "naviteam" : "" }}>blog</NavLink></li>
                        </ul>
                        <div>
                            <button className="font-open font-semibold text-[18px] text-[#EFF4FA] capitalize py-[14px] px-[28px] bg-[#1BBF00] border-2 border-[#1BBF00] rounded-[40px] transition-all duration-300 hover:text-[#1BBF00] hover:bg-transparent hover:border-2">contact us</button>
                        </div>
                    </div>
                    {
                        show ?
                            (<div className=" z-99999 absolute w-[100px] h-auto top-[100px] right-0 text-center bg-[#160C6D]/80 rounded-bl-[20px]">
                                <ul className="flex flex-col py-5 ">
                                    <li className="font-open font-semibold text-[18px] text-[#EFF4FA] capitalize transition-all duration-300 hover:text-[#1BBF00]/50 py-4">  <NavLink to="/" className={(e) => { return e.isActive ? "naviteam" : "" }}> home</NavLink></li>
                                    <li className="font-open font-semibold text-[18px] text-[#EFF4FA] capitalize transition-all duration-300 hover:text-[#1BBF00]/50 py-4"><NavLink to="/success" className={(e) => { return e.isActive ? "naviteam" : "" }}>about</NavLink></li>
                                    <li className="font-open font-semibold text-[18px] text-[#EFF4FA] capitalize transition-all duration-300 hover:text-[#1BBF00]/50 py-4"><NavLink to="/choose" className={(e) => { return e.isActive ? "naviteam" : "" }}>service</NavLink></li>
                                    <li className="font-open font-semibold text-[18px] text-[#EFF4FA] capitalize transition-all duration-300 hover:text-[#1BBF00]/50 py-4"><NavLink to="/plan" className={(e) => { return e.isActive ? "naviteam" : "" }}>Portfolio</NavLink></li>
                                    <li className="font-open font-semibold text-[18px] text-[#EFF4FA] capitalize transition-all duration-300 hover:text-[#1BBF00]/50 py-4"><NavLink to="/also" className={(e) => { return e.isActive ? "naviteam" : "" }}>blog</NavLink></li>
                                </ul>
                            </div>) :
                            ("")
                    }
                    <div className=" flex justify-between items-center md:hidden">
                        <div>
                            <img src={logo} alt="" />
                        </div>
                        <div>
                            {
                                show ?
                                    <ImCross onClick={() => setShow(!show)} className="text-2xl text-white" /> :
                                    <FaBarsProgress onClick={() => setShow(!show)} className="text-2xl text-white" />
                            }
                        </div>
                    </div>
                </div>
            </Container>
        </div>
    )
}

export default Navbar