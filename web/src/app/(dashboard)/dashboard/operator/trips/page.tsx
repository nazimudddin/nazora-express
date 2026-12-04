"use client";

import { useEffect, useState } from "react";
import {
  Plus,
  BusFront,
  MapPin,
  Clock,
  CalendarDays,
  Loader2,
  X,
  ArrowRight,
  Ticket,
} from "lucide-react";

import { getMyBuses, getMyTrips } from "@/lib/action";
import { createTrip } from "@/lib/mutations/bus";
import { Button } from "@base-ui/react";

interface Bus {
  _id: string;
  busName: string;
  busNumber: string;
  busType: string;
  totalSeats: string | number;
}

interface Trip {
  _id: string;
  busId: string;
  busName?: string;
  from: string;
  to: string;
  departureDate: string;
  departureTime: string;
  arrivalDate: string;
  arrivalTime: string;
  ticketPrice: number;
  status?: string;
}

const initialForm = {
  busId: "",
  from: "",
  to: "",
  departureDate: "",
  departureTime: "",
  arrivalDate: "",
  arrivalTime: "",
  ticketPrice: "",
};

export default function TripsPage() {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [buses, setBuses] = useState<Bus[]>([]);

  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");

useEffect(() => {
  const loadData = async () => {
    try {
      const busData = await getMyBuses();
      console.log("My Buses:", busData);
      setBuses(busData);
    } catch (error) {
      console.error("Bus loading error:", error);
    }

    try {
      const tripData = await getMyTrips();
      setTrips(tripData);
    } catch (error) {
      console.error("Trip loading error:", error);
    } finally {
      setLoading(false);
    }
  };

  loadData();
}, []);
  const selectedBus = buses.find(
    (bus) => bus._id === form.busId
  );

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement
    >
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleCreateTrip = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");

      const result = await createTrip({
        ...form,
        ticketPrice: Number(form.ticketPrice),
      });

      // নতুন Trip List-এ যোগ করা
      if (result.result) {
        setTrips((prev) => [
          result.result,
          ...prev,
        ]);
      } else {
        const updatedTrips = await getMyTrips();
        setTrips(updatedTrips);
      }

      setForm(initialForm);
      setModalOpen(false);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong"
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen space-y-8 text-white">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold md:text-3xl">
            Manage Trips
          </h1>
          <p className="mt-2 text-sm text-gray-400">
            Create and manage your bus trips.
          </p>
        </div>

        <button
          onClick={() => {
            setError("");
            setModalOpen(true);
          }}
          className="flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 font-semibold text-white transition hover:bg-emerald-400"
        >
          <Plus size={20} />
          Add Trip
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-2xl border border-emerald-900/50 bg-[#0b211a] p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-400">
              Total Trips
            </p>
            <BusFront className="text-emerald-400" />
          </div>
          <h2 className="mt-4 text-3xl font-bold">
            {trips.length}
          </h2>
        </div>

        <div className="rounded-2xl border border-emerald-900/50 bg-[#0b211a] p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-400">
              Upcoming Trips
            </p>
            <CalendarDays className="text-emerald-400" />
          </div>
          <h2 className="mt-4 text-3xl font-bold">
            {
              trips.filter(
                (trip) => trip.status === "scheduled"
              ).length
            }
          </h2>
        </div>

        <div className="rounded-2xl border border-emerald-900/50 bg-[#0b211a] p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-400">
              Available Buses
            </p>
            <Ticket className="text-emerald-400" />
          </div>
          <h2 className="mt-4 text-3xl font-bold">
            {buses.length}
          </h2>
        </div>
      </div>

      {/* Trips List */}
      <div>
        <h2 className="mb-5 text-xl font-semibold">
          Your Trips
        </h2>

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="animate-spin text-emerald-400" size={32} />
          </div>
        ) : trips.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-emerald-900 bg-[#0b211a] py-16 text-center">
            <BusFront
              size={45}
              className="mx-auto text-emerald-500"
            />
            <h3 className="mt-4 text-lg font-semibold">
              No Trips Yet
            </h3>
            <p className="mt-2 text-sm text-gray-400">
              Create your first trip to get started.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 lg:grid-cols-2">
            {trips.map((trip) => (
              <div
                key={trip._id}
                className="rounded-2xl border border-emerald-900/50 bg-[#0b211a] p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
                    {trip.status || "Scheduled"}
                  </span>

                  <span className="text-sm font-semibold text-emerald-400">
                    ৳{trip.ticketPrice}
                  </span>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-bold">
                      {trip.from}
                    </h3>
                    <p className="mt-1 text-sm text-gray-400">
                      {trip.departureTime}
                    </p>
                  </div>

                  <ArrowRight
                    className="text-emerald-400"
                    size={24}
                  />

                  <div className="text-right">
                    <h3 className="text-xl font-bold">
                      {trip.to}
                    </h3>
                    <p className="mt-1 text-sm text-gray-400">
                      {trip.arrivalTime}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-4 border-t border-emerald-900/50 pt-4 text-sm text-gray-400">
                  <span className="flex items-center gap-2">
                    <CalendarDays size={16} />
                    {trip.departureDate}
                  </span>

                  <span className="flex items-center gap-2">
                    <Clock size={16} />
                    {trip.arrivalDate}
                  </span>
                </div>

                {trip.busName && (
                  <div className="mt-4 flex items-center gap-2 text-sm text-gray-400">
                    <BusFront size={16} />
                    {trip.busName}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Trip Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-emerald-900/60 bg-[#0b211a] p-6 shadow-2xl">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold">
                  Create New Trip
                </h2>
                <p className="mt-1 text-sm text-gray-400">
                  Enter your journey details.
                </p>
              </div>

              <button
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-2 text-gray-400 hover:bg-emerald-900/40 hover:text-white"
              >
                <X size={22} />
              </button>
            </div>

            <form
              onSubmit={handleCreateTrip}
              className="space-y-5"
            >
              {/* Select Bus */}
              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Select Bus
                </label>

                <select
                  name="busId"
                  value={form.busId}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border border-emerald-900 bg-[#061712] px-4 py-3 text-white outline-none focus:border-emerald-500"
                >
                  <option value="">Choose your bus</option>

                  {buses.map((bus) => (
                    <option key={bus._id} value={bus._id}>
                      {bus.busName} - {bus.busNumber} ({bus.totalSeats} Seats)
                    </option>
                  ))}
                </select>

                {buses.length === 0 && (
                  <p className="mt-2 text-sm text-yellow-400">
                    You need to add a bus before creating a trip.
                  </p>
                )}
              </div>

              {/* Route */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm text-gray-300">
                    From
                  </label>
                  <input
                    name="from"
                    value={form.from}
                    onChange={handleChange}
                    placeholder="Dhaka"
                    required
                    className="w-full rounded-xl border border-emerald-900 bg-[#061712] px-4 py-3 outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-300">
                    To
                  </label>
                  <input
                    name="to"
                    value={form.to}
                    onChange={handleChange}
                    placeholder="Chittagong"
                    required
                    className="w-full rounded-xl border border-emerald-900 bg-[#061712] px-4 py-3 outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              {/* Dates */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm text-gray-300">
                    Departure Date
                  </label>
                  <input
                    type="date"
                    name="departureDate"
                    value={form.departureDate}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-emerald-900 bg-[#061712] px-4 py-3 text-white outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-300">
                    Departure Time
                  </label>
                  <input
                    type="time"
                    name="departureTime"
                    value={form.departureTime}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-emerald-900 bg-[#061712] px-4 py-3 text-white outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-300">
                    Arrival Date
                  </label>
                  <input
                    type="date"
                    name="arrivalDate"
                    value={form.arrivalDate}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-emerald-900 bg-[#061712] px-4 py-3 text-white outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-300">
                    Arrival Time
                  </label>
                  <input
                    type="time"
                    name="arrivalTime"
                    value={form.arrivalTime}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-emerald-900 bg-[#061712] px-4 py-3 text-white outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              {/* Ticket Price */}
              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Ticket Price (৳)
                </label>
                <input
                  type="number"
                  name="ticketPrice"
                  value={form.ticketPrice}
                  onChange={handleChange}
                  placeholder="800"
                  min="1"
                  required
                  className="w-full rounded-xl border border-emerald-900 bg-[#061712] px-4 py-3 outline-none focus:border-emerald-500"
                />
              </div>

              {/* Error */}
              {error && (
                <p className="rounded-lg bg-red-500/10 p-3 text-sm text-red-400">
                  {error}
                </p>
              )}

              {/* Actions */}
              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-emerald-900 px-5 py-3 text-sm text-gray-300 hover:bg-emerald-900/30"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving || !buses.length}
                  className="flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {saving && (
                    <Loader2 size={17} className="animate-spin" />
                  )}
                  {saving ? "Saving..." : "Create Trip"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}