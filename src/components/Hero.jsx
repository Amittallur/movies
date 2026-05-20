import img1 from '../assets/hero-img.png'
const Hero = () => {
    return (
        <div className="relative">
            <img className="h-[40vh] object-cover object-top" src={img1} alt="movie banner" />
        </div>
    )
}

export default Hero