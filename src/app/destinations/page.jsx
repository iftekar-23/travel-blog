import Link from "next/link";

export default async function DestinationsPage() {
  const res = await fetch("http://localhost:3000/api/destinations", {
    cache: "no-store",
  });

  const destinations = await res.json();

  return (
    <div className="py-12">
      <h1 className="text-4xl font-bold text-center mb-6 text-blue-700">
        Explore Top Destinations
      </h1>

      <p className="text-center text-gray-600 max-w-2xl mx-auto mb-10">
        Discover beautiful places around Bangladesh.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {destinations.map((item) => (
          <div
            key={item._id}
            className="bg-white rounded-lg shadow hover:shadow-xl transition-all duration-300"
          >
            <img
              src={item.image}
              className="w-full h-56 object-cover rounded-t-lg"
            />

            <div className="p-5">
              <h2 className="text-xl font-semibold text-blue-700 mb-2">
                {item.title}
              </h2>

              <p className="text-gray-600 text-sm line-clamp-2 mb-4">
                {item.shortDesc}
              </p>

              <div className="flex justify-between items-center">
                <span className="font-semibold text-blue-600">
                  ৳ {item.price}
                </span>

                <Link
                  href={`/destinations/${item._id}`}
                  className="text-blue-500 hover:underline"
                >
                  Details →
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
