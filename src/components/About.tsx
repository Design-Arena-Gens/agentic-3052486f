export default function About() {
  return (
    <section id="about" className="py-20 bg-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <img
              src="https://source.unsplash.com/random/800x600?salon,interior"
              alt="Salon Interior"
              className="rounded-lg shadow-lg"
            />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold font-serif">About Us</h2>
            <p className="mt-4 text-lg">
              Salon Gor is a premier hair salon located in the heart of the city. Our team of talented stylists are passionate about their craft and dedicated to providing our clients with the highest quality services.
            </p>
            <p className="mt-4 text-lg">
              We believe that your hair is a form of self-expression, and we are here to help you create a look that is uniquely you.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
