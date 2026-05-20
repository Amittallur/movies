import Hero from "../../components/Hero"

const Home = () => {
    return (
        <div className="p-4 text-3xl text-white font-bold flex flex-col items-center justify-center">
            <span className="text-orange-500">Movies</span> You’ll Love Without the <span className="text-orange-500">Hassle!</span>

            <div>
                <Hero />
            </div>
        </div>
    )
}

export default Home