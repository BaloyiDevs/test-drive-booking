const vehicles = [
  {id: 1, make: "Toyota", model: "Starlet", year: 2026},
  {id: 1, make: "VW", model: "Polo", year: 2026},
  {id: 1, make: "Hyundai", model: "i20", year: 2026}
];

export default function Home() {
  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="text-3xl font-bold">Test Drive Booking</h1>
      <p className="mt-4">Choose a car and book a time that suits you.</p>
      <ul className="mt-6 space-y-3">
        {vehicles.map((v) => (
          <li key={v.id} className="rounded border p-4">
            {v.year} {v.make} {v.model}
          </li>
        ))}
      </ul>
    </main>
  );
}