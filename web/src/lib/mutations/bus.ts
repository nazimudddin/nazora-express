export interface CreateBusData {
  busName: string;
  busNumber: string;
  busType: string;
  totalSeats: number;
  seatLayout: string;
  description: string;
  facilities: string[];
  image: File | null;
}

export type UpdateBusData = CreateBusData;

function buildBusFormData(data: UpdateBusData) {
  const formData = new FormData();

  formData.append("busName", data.busName);
  formData.append("busNumber", data.busNumber);
  formData.append("busType", data.busType);
  formData.append("totalSeats", String(data.totalSeats));
  formData.append("seatLayout", data.seatLayout);
  formData.append("description", data.description);
  formData.append("facilities", JSON.stringify(data.facilities));

  if (data.image) {
    formData.append("image", data.image);
  }

  return formData;
}

export async function createBus(data: CreateBusData) {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/buses`,
    {
      method: "POST",
      body: buildBusFormData(data),
      credentials: "include",
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to create bus");
  }

  return result;
}

export async function updateBus(id: string, data: UpdateBusData) {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/buses/${id}`,
    {
      method: "PUT",
      body: buildBusFormData(data),
      credentials: "include",
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to update bus");
  }

  return result;
}

export async function deleteBus(id: string) {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/buses/${id}`,
    {
      method: "DELETE",
      credentials: "include",
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to delete bus");
  }

  return result;
}

export const createTrip = async (tripData: {
  busId: string;
  from: string;
  to: string;
  departureDate: string;
  departureTime: string;
  arrivalDate: string;
  arrivalTime: string;
  ticketPrice: number;
}) => {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/trips`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(tripData),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to create trip");
  }

  return data;
};