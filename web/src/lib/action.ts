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