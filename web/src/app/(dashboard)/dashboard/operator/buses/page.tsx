"use client";

import { useEffect, useState } from "react";
import {
  BusFront,
  Plus,
  Search,
  MapPin,
  Users,
  Loader2,
} from "lucide-react";
import Link from "next/link";
import { getMyBuses } from "@/lib/action";
import {
  BusCardActions,
  type Bus,
} from "@/components/dashboard/operator-bus-actions";

export default function MyBusesPage() {
  const [buses, setBuses] = useState<Bus[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const loadBuses = async () => {
      try {
        const data = await getMyBuses();
        setBuses(data);
      } catch (error) {
        setError(
          error instanceof Error ? error.message : "Something went wrong"
        );
      } finally {
        setLoading(false);
      }
    };

    loadBuses();
  }, []);

  const filteredBuses = buses.filter((bus) =>
    `${bus.busName} ${bus.busNumber}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const handleBusUpdated = (updatedBus: Bus) => {
    setBuses((prev) =>
      prev.map((bus) => (bus._id === updatedBus._id ? updatedBus : bus))
    );
  };

  const handleBusDeleted = (id: string) => {
    setBuses((prev) => prev.filter((bus) => bus._id !== id));
  };

  return (
    <div className="min-h-screen bg-[#061712] p-5 text-white md:p-8">
      <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-sm font-medium text-emerald-400">
            OPERATOR DASHBOARD
          </p>
          <h1 className="text-3xl font-bold">My Buses</h1>
          <p className="mt-2 text-sm text-gray-400">
            Manage all your registered buses.
          </p>
        </div>

        <Link
          href="/dashboard/operator/add-bus"
          className="flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 font-semibold hover:bg-emerald-400"
        >
          <Plus size={20} />
          Add New Bus
        </Link>
      </div>

      <div className="mb-7 rounded-2xl border border-emerald-900/60 bg-[#0b211a] p-6">
        <div className="flex items-center gap-4">
          <div className="rounded-xl bg-emerald-500/10 p-4 text-emerald-400">
            <BusFront size={28} />
          </div>
          <div>
            <p className="text-sm text-gray-400">Total Registered Buses</p>
            <h2 className="text-3xl font-bold">{buses.length}</h2>
          </div>
        </div>
      </div>

      <div className="mb-6 flex items-center gap-3 rounded-xl border border-emerald-900/60 bg-[#0b211a] px-4 py-3">
        <Search className="text-gray-400" size={20} />
        <input
          type="text"
          placeholder="Search by bus name or number..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
        />
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="animate-spin text-emerald-400" size={32} />
        </div>
      ) : error ? (
        <div className="rounded-xl bg-red-500/10 p-5 text-center text-red-400">
          {error}
        </div>
      ) : filteredBuses.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-emerald-900 bg-[#0b211a] px-5 py-16 text-center">
          <BusFront className="mx-auto mb-4 text-gray-500" size={45} />
          <h3 className="text-xl font-semibold">
            {search ? "No buses found" : "No buses added yet"}
          </h3>
          <p className="mt-2 text-sm text-gray-400">
            {search
              ? "Try another bus name or number."
              : "Add your first bus to manage your fleet."}
          </p>
          {!search && (
            <Link
              href="/dashboard/operator/add-bus"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 font-semibold hover:bg-emerald-400"
            >
              <Plus size={18} />
              Add Your First Bus
            </Link>
          )}
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredBuses.map((bus) => (
            <div
              key={bus._id}
              className="overflow-hidden rounded-2xl border border-emerald-900/60 bg-[#0b211a] transition hover:border-emerald-500/50"
            >
              <div className="flex h-40 items-center justify-center bg-gradient-to-br from-emerald-900/50 to-[#061712]">
                <BusFront size={65} className="text-emerald-400/70" />
              </div>

              <div className="p-5">
                <div className="mb-4 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-bold">{bus.busName}</h3>
                    <p className="mt-1 text-sm text-gray-400">
                      {bus.busNumber}
                    </p>
                  </div>
                  <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
                    {bus.busType}
                  </span>
                </div>

                <div className="flex flex-wrap gap-4 border-t border-emerald-900/50 pt-4 text-sm text-gray-400">
                  <div className="flex items-center gap-2">
                    <Users size={17} className="text-emerald-400" />
                    {bus.totalSeats} Seats
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={17} className="text-emerald-400" />
                    {bus.seatLayout}
                  </div>
                </div>

                {bus.description && (
                  <p className="mt-4 line-clamp-2 text-sm text-gray-400">
                    {bus.description}
                  </p>
                )}

                <BusCardActions
                  bus={bus}
                  onUpdated={handleBusUpdated}
                  onDeleted={handleBusDeleted}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}