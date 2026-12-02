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

export async function createBus(data: CreateBusData) {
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

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/buses`,
    {
      method: "POST",
      body: formData,
      credentials: "include",
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to create bus");
  }

  return result;
}