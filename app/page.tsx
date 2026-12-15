// Suspense lets React show a placeholder while data loads
import { Suspense } from "react";
import { io } from "next/cache";
import { prisma } from "@/lib/prisma";

// A separate component that does the database work.
// "async" lets us "await" the query. It runs on the server only.
async function VehicleList() {

// Wait here during the build. This runs only for real visitors.
  await io();

  // Like SELECT * FROM "Vehicle" ORDER BY "id"
  const vehicles = await prisma.vehicle.findMany({ orderBy: { id: "asc" } });

  return (
    <ul className="mt-6 space-y-3">
      {/* One list item per database row */}
      {vehicles.map((v) => (
        <li key={v.id} className="rounded border p-4">
          {v.year} {v.make} {v.model}
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="text-3xl font-bold">Test Drive Booking</h1>
      <p className="mt-4">Choose a car and book a time that suits you.</p>
      {/* Shows the fallback until VehicleList has its data */}
      <Suspense fallback={<p className="mt-6">Loading cars...</p>}>
        <VehicleList />
      </Suspense>
    </main>
  );
}