const services = [
  {
    name: "Haircut & Style",
    description: "A customized haircut designed by your stylist to fit your individual style and preferences.",
    price: "$50+",
  },
  {
    name: "Coloring",
    description: "From a single process color to a full balayage, we have you covered.",
    price: "$100+",
  },
  {
    name: "Extensions",
    description: "Add length and volume to your hair with our high-quality extensions.",
    price: "By Consultation",
  },
  {
    name: "Bridal Services",
    description: "Let us help you look your best on your special day.",
    price: "By Consultation",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-serif">Our Services</h2>
          <p className="mt-4 text-lg">
            We offer a wide range of services to help you look and feel your best.
          </p>
        </div>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <div key={service.name} className="bg-gray-800 rounded-lg shadow-lg p-8">
              <h3 className="text-xl font-bold font-serif">{service.name}</h3>
              <p className="mt-4">{service.description}</p>
              <p className="mt-4 text-lg font-bold">{service.price}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
