import Container from '../Layout/Container'
import element1 from "../../assets/element1.png"
const Success = () => {
    return (
        <div className='z-[1] bg-bgWhite py-[150px] md:py-[283px] relative'>
            <div>
                <img src={element1} alt="" className='absolute top-0 right-0 z-[-1]' />
            </div>
            <Container>
                <div className='flex flex-col md:flex-row items-center text-center justify-center md:space-x-[58px] space-y-15 md:space-y-0'>
                    <div className='relative z-[1]'>
                        <div className='hidden md:absolute top-[10%] right-[-30px] w-[6px] h-[132px] bg-[#4F585F]/20 rounded-[10px]'></div>
                        <h2 className='font-open text-primary font-extrabold text-[32px] md:text-[64px]'>53k</h2>
                        <p className='text-[16px] md:text-[36px] font-bold font-open'>Happy Client</p>
                    </div>
                    <div className='relative z-[1]'>
                        <div className='hidden md:absolute top-[10%] right-[-30px] w-[6px] h-[132px] bg-[#4F585F]/20 rounded-[10px]'></div>
                        <h2 className='font-open text-primary font-extrabold text-[32px] md:text-[64px]'>10k</h2>
                        <p className='text-[16px] md:text-[36px] font-bold font-open'>Projects Done</p>
                    </div>
                    <div className='relative z-[1]'>
                        <div className='hidden md:absolute top-[10%] right-[-30px] w-[6px] h-[132px] bg-[#4F585F]/20 rounded-[10px]'></div>
                        <h2 className='font-open text-primary font-extrabold text-[32px] md:text-[64px]'>120</h2>
                        <p className='text-[16px] md:text-[36px] font-bold font-open'>Gets Award</p>
                    </div>
                    <div>
                        <h2 className='font-open text-primary font-extrabold text-[32px] md:text-[64px]'>10</h2>
                        <p className='text-[16px] md:text-[36px] font-bold font-open'>Operated Year</p>
                    </div>
                </div>
            </Container>
        </div>
    )
}

export default Success