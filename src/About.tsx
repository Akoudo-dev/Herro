
import zoom2 from "./assets/zoom2.png"
const About = () => {
  return (
    <div className="bg-blue-950 text-white">
    <div className="flex flex-col-reverse md:flex-row items-center justify-between max-w-7xl mx-auto py-12 px-4 gap-8">
      <div className="flex-1 flex justify-center md:justify-left">
        <img src={zoom2} className="w-full max-w-md object-cover rounded-lg shadow-lg"/>
      </div>
      <div className="flex-1 space-y-6 text-center md:text-left">
        <h1 className="  text-3xl sm:text-4xl lg:text-5xl font-bold">
            Zoom named a Leader in The  Forrester Wave™: UCaaS 2025
        </h1>
        <p className="max-w-md mx-auto md:mx-0 text-xl ">
            Use a lifelike AI version of yourself to simplify, scale and personalized video creation in multiple languages.
        </p>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-3xl text-sm font-medium transition-colors">
            Learn more
          </button>
      </div>
    </div>
    </div>
  )
}

export default About
