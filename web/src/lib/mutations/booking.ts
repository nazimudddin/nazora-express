export interface CreateBookingData {
  tripId: string;
  seats: string[];
}

export async function createBooking(data: CreateBookingData) {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/bookings`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(data),
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to confirm booking");
  }

  return result;
}
