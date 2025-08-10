
import zoom1 from './assets/zoom1.webp';

const Hero = () => {
  return (
    <section className="flex flex-col-reverse md:flex-row items-center justify-between max-w-7xl mx-auto py-12 px-4 gap-8">
      
      {/* Texte */}
      <div className="flex-1 space-y-6 text-center md:text-left">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800">
          Limitless connection & collaboration with<br className="hidden lg:block" /> Zoom Workplace
        </h1>
        <p className="text-gray-600 max-w-md mx-auto md:mx-0">
          The Zoom Workplace platform provides a suite of productivity tools built to optimize and evolve the next phase of human connection.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-3xl text-sm font-medium transition-colors">
            Explore product
          </button>
          <a href="#" className="text-blue-500 hover:text-blue-600  px-6 py-3 text-sm font-medium transition-colors">
            Contact Sales
          </a>
        </div>
      </div>

      {/* Image */}
      <div className="flex-1 flex justify-center md:justify-end">
        <img src={zoom1} alt="Zoom Workplace illustration" className="w-full max-w-md object-cover rounded-lg shadow-lg" />
      </div>
    </section>
  );
};

export default Hero;
