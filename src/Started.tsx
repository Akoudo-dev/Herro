
import { ArrowRight } from "lucide-react"
const Started = () => {
  return (
    <div className="py-16 px-4 max-w-7xl mx-auto">
      <div  className=" text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Get started building your plan
        </h1>
        <p  className="text-lg md:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Sign up for free or customize a plan that fits your unique business needs.
        </p>
        <div className="mt-8 flex justify-center space-x-4">
            <button className="mt-6 inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200 shadow-lg hover:shadow-xl">
                Get started
                <ArrowRight className="ml-2 h-4 w-4" />
            </button>
            <button className="mt-6 inline-flex items-center px-6 py-3   font-medium  hover:text-blue-700 transition-colors duration-200  hover:shadow-xl">
               Contact salls
                
            </button>
            
        </div>
        
      </div>
    </div>
  )
}

export default Started
