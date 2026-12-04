export const getMyBuses = async () => {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/buses`,
    {
      method: "GET",
      credentials: "include",
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch buses");
  }

  return data.result;
};

export const getMyTrips = async () => {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/trips`,
    {
      method: "GET",
      credentials: "include",
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch trips");
  }

  return data.data;
};

export const getAvailableTrips = async () => {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/trips`,
    {
      method: "GET",
      credentials: "include",
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch trips");
  }

  return data.data ?? data.result ?? data;
};

export const getTripById = async (tripId: string) => {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/trips/${encodeURIComponent(tripId)}`,
    {
      method: "GET",
      credentials: "include",
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch trip");
  }

  return data.data ?? data.result ?? data;
};

export const getBookedSeats = async (tripId: string) => {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/bookings/trip/${encodeURIComponent(tripId)}`,
    {
      method: "GET",
      credentials: "include",
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch booked seats");
  }

  return data.data ?? data.result ?? data;
};

export const getBusById = async (busId: string) => {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/buses/${encodeURIComponent(busId)}`,
    {
      method: "GET",
      credentials: "include",
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch bus");
  }

  return data.result ?? data.data ?? data;
};