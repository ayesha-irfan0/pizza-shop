import Image from "next/image";

export default function HomePage() {
  return (
    <div className="container py-16">
      <h1 className="text-4xl font-bold text-center mb-12">
        Hot, Fresh & Delivered Fast 🚴
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        <div className="border rounded-lg p-4 shadow hover:shadow-lg transition">
          <Image
            src="/images/burger.jpg"
            alt="Burger"
            width={400}
            height={300}
            className="rounded mb-4"
          />
          <h3 className="font-bold text-xl">Cheese Burger</h3>
          <p className="text-gray-600">Juicy beef patty with melted cheese.</p>
        </div>

        <div className="border rounded-lg p-4 shadow hover:shadow-lg transition">
          <Image
            src="/images/pizza.jpg"
            alt="Pizza"
            width={400}
            height={300}
            className="rounded mb-4"
          />
          <h3 className="font-bold text-xl">Italian Pizza</h3>
          <p className="text-gray-600">Classic margherita with fresh toppings.</p>
        </div>

        <div className="border rounded-lg p-4 shadow hover:shadow-lg transition">
          <Image
            src="/images/pasta.jpg"
            alt="Pasta"
            width={400}
            height={300}
            className="rounded mb-4"
          />
          <h3 className="font-bold text-xl">Creamy Pasta</h3>
          <p className="text-gray-600">Rich Alfredo sauce with parmesan.</p>
        </div>
      </div>
    </div>
  );
}
