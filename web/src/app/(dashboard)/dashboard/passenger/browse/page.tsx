"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  BusFront,
  CalendarDays,
  Clock,
  Loader2,
  RefreshCw,
  Ticket,
} from "lucide-react";

import { getAvailableTrips, getBusById } from "@/lib/action";

interface Bus {
  _id?: string;
  busName: string;
  busType: string;
}

interface Trip {
  _id: string;
  busId?: string | { _id?: string };
  busName?: string;
  busType?: string;
  bus?: Bus;
  from: string;
  to: string;
  departureDate: string;
  departureTime: string;
  arrivalDate: string;
  arrivalTime: string;
  ticketPrice: number | string;
  status?: string;
}

function getBusId(trip: Trip) {
  if (typeof trip.busId === "string") {
    return trip.busId;
  }

  return trip.busId?._id ?? "";
}

function formatDate(value?: string) {
  if (!value) {
    return "—";
  }

  const date = new Date(`${value.split("T")[0]}T00:00:00`);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatTime(value?: string) {
  if (!value) {
    return "—";
  }

  const match = /^(\d{1,2}):(\d{2})/.exec(value);

  if (!match) {
    return value;
  }

  const hour = Number(match[1]);
  const suffix = hour >= 12 ? "PM" : "AM";
  const hourIn12HourFormat = hour % 12 || 12;

  return `${hourIn12HourFormat}:${match[2]} ${suffix}`;
}

async function fetchTripsWithBusDetails(): Promise<Trip[]> {
  const data = (await getAvailableTrips()) as Trip[];
  const tripList = Array.isArray(data) ? data : [];

  const busIds = [
    ...new Set(
      tripList
        .filter((trip) => !trip.bus && (!trip.busName || !trip.busType))
        .map(getBusId)
        .filter(Boolean)
    ),
  ];

  const buses = await Promise.all(
    busIds.map((busId) => getBusById(busId).catch(() => null))
  );

  const busesById = new Map(
    busIds.map((busId, index) => [busId, buses[index] as Bus | null])
  );

  return tripList.map((trip) => {
    if (trip.busName && trip.busType) {
      return trip;
    }

    const bus = trip.bus ?? busesById.get(getBusId(trip));

    if (!bus) {
      return trip;
    }

    return {
      ...trip,
      busName: trip.busName || bus.busName,
      busType: trip.busType || bus.busType,
    };
  });
}

export default function BrowseTripsPage() {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadTrips = useCallback(async () => {
    try {
      const tripsWithBusDetails = await fetchTripsWithBusDetails();
      setTrips(tripsWithBusDetails);
      setError("");
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Something went wrong while loading trips"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    fetchTripsWithBusDetails()
      .then((tripsWithBusDetails) => {
        if (cancelled) {
          return;
        }

        setTrips(tripsWithBusDetails);
        setError("");
      })
      .catch((loadError: unknown) => {
        if (cancelled) {
          return;
        }

        setError(
          loadError instanceof Error
            ? loadError.message
            : "Something went wrong while loading trips"
        );
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const handleRetry = () => {
    setLoading(true);
    setError("");
    loadTrips();
  };

  return (
    <div className="min-h-screen bg-[#061712] p-5 text-white md:p-8">
      <div className="mb-8">
        <p className="mb-2 text-sm font-medium text-emerald-400">
          PASSENGER DASHBOARD
        </p>
        <h1 className="text-3xl font-bold">Browse Trips</h1>
        <p className="mt-2 text-sm text-gray-400">
          Find available buses and choose your next journey.
        </p>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center gap-3 py-24 text-gray-400">
          <Loader2 className="animate-spin text-emerald-400" size={34} />
          <p className="text-sm">Loading available trips...</p>
        </div>
      ) : error ? (
        <div className="rounded-2xl border border-red-500/30 bg-red-500/10 px-6 py-12 text-center">
          <AlertCircle className="mx-auto text-red-400" size={42} />
          <h2 className="mt-4 text-xl font-semibold text-red-300">
            Unable to load trips
          </h2>
          <p className="mt-2 text-sm text-red-200/80">{error}</p>
          <button
            type="button"
            onClick={handleRetry}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-400"
          >
            <RefreshCw size={18} />
            Try Again
          </button>
        </div>
      ) : trips.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-emerald-900 bg-[#0b211a] px-5 py-16 text-center">
          <BusFront className="mx-auto text-emerald-500" size={48} />
          <h2 className="mt-4 text-xl font-semibold">No Trips Available</h2>
          <p className="mt-2 text-sm text-gray-400">
            There are no scheduled trips right now. Please check back later.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {trips.map((trip) => (
            <article
              key={trip._id}
              className="flex flex-col rounded-2xl border border-emerald-900/60 bg-[#0b211a] p-5 transition hover:border-emerald-500/50"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2">
                  <BusFront className="shrink-0 text-emerald-400" size={19} />
                  <p className="truncate text-sm font-medium text-gray-200">
                    {trip.busName || "Bus details unavailable"}
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
                  {trip.busType || trip.status || "Available"}
                </span>
              </div>

              <div className="mt-6 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                    From
                  </p>
                  <h2 className="mt-1 truncate text-xl font-bold">
                    {trip.from}
                  </h2>
                  <p className="mt-2 flex items-center gap-1.5 text-sm text-gray-400">
                    <CalendarDays className="shrink-0" size={14} />
                    {formatDate(trip.departureDate)}
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-emerald-400">
                    <Clock className="shrink-0" size={14} />
                    {formatTime(trip.departureTime)}
                  </p>
                </div>

                <ArrowRight
                  className="mt-7 shrink-0 text-emerald-500"
                  size={24}
                />

                <div className="min-w-0 text-right">
                  <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                    To
                  </p>
                  <h2 className="mt-1 truncate text-xl font-bold">{trip.to}</h2>
                  <p className="mt-2 flex items-center justify-end gap-1.5 text-sm text-gray-400">
                    <CalendarDays className="shrink-0" size={14} />
                    {formatDate(trip.arrivalDate)}
                  </p>
                  <p className="mt-1 flex items-center justify-end gap-1.5 text-sm text-emerald-400">
                    <Clock className="shrink-0" size={14} />
                    {formatTime(trip.arrivalTime)}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-end justify-between gap-4 border-t border-emerald-900/50 pt-4">
                <div>
                  <p className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-gray-500">
                    <Ticket size={14} />
                    Ticket Price
                  </p>
                  <p className="mt-1 text-2xl font-bold text-emerald-400">
                    ৳{Number(trip.ticketPrice).toLocaleString("en-BD")}
                  </p>
                </div>

                <Link
                  href={`/dashboard/passenger/browse/${trip._id}`}
                  className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"
                >
                  View Seats
                  <ArrowRight size={17} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
