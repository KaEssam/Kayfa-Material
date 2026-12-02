import navLogo from '../assets/images.png';

export default function Hero({ storeName, bio }) {
  // const storeName = 'Kayfa store';
  // const bio = 'All things Here';
  return (
    <section className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-6 py-12 md:flex-row md:justify-between">
        <div className="text-center md:text-left">
          <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
            White Friday
          </p>
          <h1 className="mt-2 text-4xl font-bold text-gray-900">{bio}</h1>
          <p className="mt-2 text-gray-600">Free shipping on orders over $50</p>
          <a
            href="#products"
            className="mt-6 inline-block rounded-lg bg-indigo-600 px-5 py-2.5 font-medium text-white hover:bg-indigo-700"
          >
            Shop now
          </a>
        </div>

        <img
          src={navLogo}
          alt={`${storeName} logo`}
          className="h-48 w-48 object-contain"
        />
      </div>
    </section>
  );
}
