"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  BusFront,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  Loader2,
  Ticket,
  Users,
} from "lucide-react";

import {
  getBookedSeats,
  getBusById,
  getTripById,
} from "@/lib/action";
import { createBooking } from "@/lib/mutations/booking";

interface Bus {
  _id?: string;
  busName: string;
  busType: string;
  totalSeats: number | string;
  seatLayout: string;
}

interface Trip {
  _id: string;
  busId?: string | { _id?: string };
  bus?: Bus;
  busName?: string;
  busType?: string;
  from: string;
  to: string;
  departureDate: string;
  departureTime: string;
  arrivalDate: string;
  arrivalTime: string;
  ticketPrice: number | string;
  status?: string;
}

interface Seat {
  id: string;
  row: number;
  segment: number;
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

function parseSeatLayout(seatLayout?: string) {
  const segments = String(seatLayout || "2+2")
    .split("+")
    .map((segment) => Number(segment))
    .filter((segment) => Number.isInteger(segment) && segment > 0);

  return segments.length > 0 ? segments : [2, 2];
}

function generateSeatRows(totalSeats: number, segments: number[]) {
  if (!Number.isInteger(totalSeats) || totalSeats <= 0) {
    return [];
  }

  const rows: Seat[][] = [];
  let row = 1;
  let seatsPlaced = 0;

  while (seatsPlaced < totalSeats) {
    const rowSeats: Seat[] = [];
    let seatIndexInRow = 0;

    for (let segment = 0; segment < segments.length; segment += 1) {
      for (let index = 0; index < segments[segment]; index += 1) {
        if (seatsPlaced >= totalSeats) {
          break;
        }

        rowSeats.push({
          id: `${row}${String.fromCharCode(65 + seatIndexInRow)}`,
          row,
          segment,
        });

        seatIndexInRow += 1;
        seatsPlaced += 1;
      }
    }

    rows.push(rowSeats);
    row += 1;
  }

  return rows;
}

export default function TripSeatsPage() {
  const params = useParams<{ tripId: string }>();
  const tripId = params.tripId;

  const [trip, setTrip] = useState<Trip | null>(null);
  const [bus, setBus] = useState<Bus | null>(null);
  const [mySeats, setMySeats] = useState<string[]>([]);
  const [otherBookedSeats, setOtherBookedSeats] = useState<string[]>(
    []
  );
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [confirming, setConfirming] = useState(false);
  const [bookingError, setBookingError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadTrip() {
      try {
        const tripData = (await getTripById(tripId)) as Trip;
        const busId = getBusId(tripData);

        const [busData, seatData] = await Promise.all([
          tripData.bus ?? (busId ? getBusById(busId) : Promise.resolve(null)),
          getBookedSeats(tripId),
        ]);

        if (cancelled) {
          return;
        }

        const seatStatus = seatData as {
          mySeats?: string[];
          otherBookedSeats?: string[];
        };

        setTrip(tripData);
        setBus((busData as Bus | null) ?? null);
        setMySeats(
          Array.isArray(seatStatus.mySeats)
            ? seatStatus.mySeats.map(String)
            : []
        );
        setOtherBookedSeats(
          Array.isArray(seatStatus.otherBookedSeats)
            ? seatStatus.otherBookedSeats.map(String)
            : []
        );
      } catch (loadError) {
        if (!cancelled) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Something went wrong while loading this trip"
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadTrip();

    return () => {
      cancelled = true;
    };
  }, [tripId]);

  const layoutSegments = useMemo(
    () => parseSeatLayout(bus?.seatLayout),
    [bus?.seatLayout]
  );

  const seatRows = useMemo(
    () =>
      generateSeatRows(
        Number(bus?.totalSeats) || 0,
        layoutSegments
      ),
    [bus?.totalSeats, layoutSegments]
  );

  const mySeatSet = useMemo(() => new Set(mySeats), [mySeats]);

  const otherBookedSeatSet = useMemo(
    () => new Set(otherBookedSeats),
    [otherBookedSeats]
  );

  const totalPrice =
    (Number(trip?.ticketPrice) || 0) * selectedSeats.length;

  const toggleSeat = (seatId: string) => {
    if (
      mySeatSet.has(seatId) ||
      otherBookedSeatSet.has(seatId)
    ) {
      return;
    }

    setBookingError("");
    setSuccessMessage("");

    setSelectedSeats((currentSeats) =>
      currentSeats.includes(seatId)
        ? currentSeats.filter((seat) => seat !== seatId)
        : [...currentSeats, seatId]
    );
  };

  const handleConfirmBooking = async () => {
    if (!trip || selectedSeats.length === 0 || confirming) {
      return;
    }

    const seatsToBook = [...selectedSeats];

    try {
      setConfirming(true);
      setBookingError("");
      setSuccessMessage("");

      const result = await createBooking({
        tripId,
        seats: seatsToBook,
      });

      const booking = result.data ?? result.result ?? result;
      const confirmedSeats = Array.isArray(booking?.seats)
        ? booking.seats
        : seatsToBook;

      const confirmedSeatIds = confirmedSeats.map(String);

      setMySeats((currentSeats) => [
        ...new Set([...currentSeats, ...confirmedSeatIds]),
      ]);
      setOtherBookedSeats((currentSeats) =>
        currentSeats.filter(
          (seat) => !confirmedSeatIds.includes(seat)
        )
      );
      setSelectedSeats([]);
      setSuccessMessage(
        `Booking confirmed for ${confirmedSeats.join(
          ", "
        )}. Payment is pending.`
      );
    } catch (bookingFailure) {
      setBookingError(
        bookingFailure instanceof Error
          ? bookingFailure.message
          : "Something went wrong while confirming your booking"
      );
    } finally {
      setConfirming(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-[#061712] text-gray-400">
        <Loader2 className="animate-spin text-emerald-400" size={34} />
        <p className="text-sm">Loading trip and seat availability...</p>
      </div>
    );
  }

  if (error || !trip) {
    return (
      <div className="min-h-screen bg-[#061712] p-5 text-white md:p-8">
        <div className="mx-auto max-w-3xl">
          <Link
            href="/dashboard/passenger/browse"
            className="inline-flex items-center gap-2 text-sm text-emerald-400 hover:text-emerald-300"
          >
            <ArrowLeft size={17} />
            Back to Browse Trips
          </Link>

          <div className="mt-8 rounded-2xl border border-red-500/30 bg-red-500/10 px-6 py-12 text-center">
            <AlertCircle className="mx-auto text-red-400" size={42} />
            <h1 className="mt-4 text-xl font-semibold text-red-300">
              Unable to load this trip
            </h1>
            <p className="mt-2 text-sm text-red-200/80">
              {error || "Trip not found"}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#061712] p-5 text-white md:p-8">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/dashboard/passenger/browse"
          className="inline-flex items-center gap-2 text-sm text-emerald-400 hover:text-emerald-300"
        >
          <ArrowLeft size={17} />
          Back to Browse Trips
        </Link>

        <div className="mt-5 rounded-2xl border border-emerald-900/60 bg-[#0b211a] p-5 md:p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-emerald-400">
                Selected Trip
              </p>
              <h1 className="mt-1 text-2xl font-bold md:text-3xl">
                {trip.from} → {trip.to}
              </h1>
              <p className="mt-2 flex flex-wrap items-center gap-2 text-sm text-gray-400">
                <BusFront size={16} className="text-emerald-400" />
                {bus?.busName || trip.busName || "Bus details unavailable"}
                <span className="text-gray-600">•</span>
                {bus?.busType || trip.busType || "Bus"}
              </p>
            </div>

            <div className="rounded-xl bg-emerald-500/10 px-4 py-3 text-right">
              <p className="flex items-center justify-end gap-1.5 text-xs uppercase tracking-wider text-gray-400">
                <Ticket size={14} />
                Ticket Price
              </p>
              <p className="mt-1 text-2xl font-bold text-emerald-400">
                ৳{Number(trip.ticketPrice).toLocaleString("en-BD")}
              </p>
            </div>
          </div>

          <div className="mt-5 grid gap-4 border-t border-emerald-900/50 pt-4 sm:grid-cols-2">
            <div>
              <p className="text-xs uppercase tracking-wider text-gray-500">
                Departure
              </p>
              <p className="mt-1 flex items-center gap-2 font-semibold">
                <CalendarDays size={16} className="text-emerald-400" />
                {formatDate(trip.departureDate)}
              </p>
              <p className="mt-1 flex items-center gap-2 text-sm text-gray-400">
                <Clock size={16} className="text-emerald-400" />
                {formatTime(trip.departureTime)}
              </p>
            </div>

            <div>
              <p className="text-xs uppercase tracking-wider text-gray-500">
                Arrival
              </p>
              <p className="mt-1 flex items-center gap-2 font-semibold">
                <CalendarDays size={16} className="text-emerald-400" />
                {formatDate(trip.arrivalDate)}
              </p>
              <p className="mt-1 flex items-center gap-2 text-sm text-gray-400">
                <Clock size={16} className="text-emerald-400" />
                {formatTime(trip.arrivalTime)}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
          <section className="rounded-2xl border border-emerald-900/60 bg-[#0b211a] p-5 md:p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold">Select Your Seats</h2>
                <p className="mt-1 text-sm text-gray-400">
                  {bus?.totalSeats || 0} seats
                  {bus?.seatLayout ? ` • ${bus.seatLayout} layout` : ""}
                </p>
              </div>

              <div className="flex flex-wrap gap-4 text-xs text-gray-400">
                <span className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-sm border border-emerald-700 bg-emerald-500/10" />
                  Available
                </span>
                <span className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-sm border border-emerald-300 bg-emerald-500" />
                  Selected
                </span>
                <span className="flex items-center gap-2">
                  <span className="flex h-4 w-4 items-center justify-center rounded-sm border border-emerald-400/70 bg-emerald-500/25 text-emerald-300">
                    <Check size={11} strokeWidth={3} />
                  </span>
                  My Seats
                </span>
                <span className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-sm border border-red-500/30 bg-red-500/20" />
                  Booked By Others
                </span>
              </div>
            </div>

            {seatRows.length === 0 ? (
              <div className="mt-8 rounded-xl border border-dashed border-emerald-900 px-5 py-12 text-center">
                <BusFront
                  className="mx-auto text-emerald-500"
                  size={42}
                />
                <p className="mt-3 text-sm text-gray-400">
                  Seat layout is unavailable for this bus.
                </p>
              </div>
            ) : (
              <div className="mt-6 overflow-x-auto">
                <div className="mx-auto w-fit min-w-[250px] rounded-2xl border border-emerald-900/60 bg-[#061712] p-4 md:p-5">
                  <div className="mb-5 flex items-center justify-between border-b border-dashed border-emerald-900/60 pb-3 text-xs uppercase tracking-wider text-gray-500">
                    <span className="flex items-center gap-2">
                      <BusFront size={15} className="text-emerald-400" />
                      Front
                    </span>
                    <span>{seatRows.length} rows</span>
                  </div>

                  <div className="space-y-3">
                    {seatRows.map((rowSeats) => (
                      <div
                        key={`row-${rowSeats[0]?.row}`}
                        className="flex items-center justify-center gap-6"
                      >
                        {layoutSegments.map(
                          (_, segmentIndex) => (
                            <div
                              key={`segment-${segmentIndex}`}
                              className="flex gap-2"
                            >
                              {rowSeats
                                .filter(
                                  (seat) =>
                                    seat.segment === segmentIndex
                                )
                                .map((seat) => {
                                  const isMySeat =
                                    mySeatSet.has(seat.id);
                                  const isOtherBooked =
                                    otherBookedSeatSet.has(seat.id);
                                  const isSelected =
                                    selectedSeats.includes(seat.id);
                                  const isDisabled =
                                    isMySeat || isOtherBooked;

                                  return (
                                    <button
                                      key={seat.id}
                                      type="button"
                                      onClick={() =>
                                        toggleSeat(seat.id)
                                      }
                                      disabled={isDisabled}
                                      aria-pressed={isSelected}
                                      aria-label={`Seat ${seat.id} ${
                                        isMySeat
                                          ? "booked by you"
                                          : isOtherBooked
                                            ? "booked by another passenger"
                                            : isSelected
                                              ? "selected"
                                              : "available"
                                      }`}
                                      className={`flex h-10 w-10 items-center justify-center rounded-lg border text-xs font-semibold transition ${
                                        isMySeat
                                          ? "cursor-not-allowed border-emerald-400/70 bg-emerald-500/25 text-emerald-300"
                                          : isOtherBooked
                                            ? "cursor-not-allowed border-red-500/30 bg-red-500/15 text-red-400/70"
                                            : isSelected
                                              ? "border-emerald-300 bg-emerald-500 text-white shadow-lg shadow-emerald-950/60"
                                              : "border-emerald-800 bg-emerald-500/10 text-emerald-300 hover:border-emerald-400 hover:bg-emerald-500/20"
                                      }`}
                                    >
                                      {isMySeat ? (
                                        <span className="flex flex-col items-center gap-0.5">
                                          <Check
                                            size={13}
                                            strokeWidth={3}
                                          />
                                          <span className="text-[9px] leading-none">
                                            {seat.id}
                                          </span>
                                        </span>
                                      ) : (
                                        seat.id
                                      )}
                                    </button>
                                  );
                                })}
                            </div>
                          )
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </section>

          <aside className="rounded-2xl border border-emerald-900/60 bg-[#0b211a] p-5 lg:sticky lg:top-6">
            <h2 className="text-xl font-bold">Booking Summary</h2>
            <p className="mt-1 text-sm text-gray-400">
              Review your seats before confirming.
            </p>

            <div className="mt-5 space-y-3 border-b border-emerald-900/50 pb-5 text-sm">
              <div className="flex items-center justify-between gap-3 text-gray-400">
                <span className="flex items-center gap-2">
                  <Users size={16} className="text-emerald-400" />
                  Passenger count
                </span>
                <span className="font-semibold text-white">
                  {selectedSeats.length}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3 text-gray-400">
                <span>Price per seat</span>
                <span className="font-semibold text-white">
                  ৳
                  {Number(trip.ticketPrice).toLocaleString(
                    "en-BD"
                  )}
                </span>
              </div>
            </div>

            <div className="py-5">
              <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                Selected seats
              </p>
              {selectedSeats.length > 0 ? (
                <div className="mt-3 flex flex-wrap gap-2">
                  {[...selectedSeats]
                    .sort((a, b) =>
                      a.localeCompare(b, undefined, { numeric: true })
                    )
                    .map((seat) => (
                      <span
                        key={seat}
                        className="rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-300"
                      >
                        {seat}
                      </span>
                    ))}
                </div>
              ) : (
                <p className="mt-2 text-sm text-gray-500">
                  No seats selected yet.
                </p>
              )}
            </div>

            <div className="flex items-end justify-between gap-3 border-t border-emerald-900/50 pt-4">
              <span className="text-sm text-gray-400">Total price</span>
              <span className="text-2xl font-bold text-emerald-400">
                ৳{totalPrice.toLocaleString("en-BD")}
              </span>
            </div>

            {bookingError && (
              <p className="mt-4 flex items-start gap-2 rounded-lg bg-red-500/10 p-3 text-sm text-red-400">
                <AlertCircle className="mt-0.5 shrink-0" size={16} />
                {bookingError}
              </p>
            )}

            {successMessage && (
              <p className="mt-4 flex items-start gap-2 rounded-lg bg-emerald-500/10 p-3 text-sm text-emerald-300">
                <CheckCircle2 className="mt-0.5 shrink-0" size={16} />
                {successMessage}
              </p>
            )}

            <button
              type="button"
              onClick={handleConfirmBooking}
              disabled={
                selectedSeats.length === 0 ||
                confirming ||
                !bus
              }
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 font-semibold text-white transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {confirming ? (
                <Loader2 className="animate-spin" size={18} />
              ) : (
                <Ticket size={18} />
              )}
              {confirming ? "Confirming..." : "Confirm Booking"}
            </button>

            <p className="mt-3 text-center text-xs text-gray-500">
              No payment is required now. Your booking will be saved
              as unpaid.
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}
