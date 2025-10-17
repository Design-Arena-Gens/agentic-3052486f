export default function Hero() {
  return (
    <section
      className="relative h-screen flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: "url('https://source.unsplash.com/random/1600x900?hair,salon')" }}
    >
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <div className="relative z-10 text-center">
        <h1 className="text-4xl md:text-6xl font-bold font-serif">
          Experience the Art of Hair Design
        </h1>
        <p className="mt-4 text-lg md:text-xl">
          Your hair is our canvas.
        </p>
        <a
          href="#contact"
          className="mt-8 inline-block bg-white text-gray-900 font-bold py-3 px-8 rounded-full hover:bg-gray-200 transition duration-300"
        >
          Book an Appointment
        </a>
      </div>
    </section>
  );
}
