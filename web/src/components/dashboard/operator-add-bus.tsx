"use client";
import { createBus } from "@/lib/mutations/bus"
import { useState } from "react";
import {
  Bus,
  ImagePlus,
  Armchair,
  Wifi,
  Snowflake,
  Plug,
  Coffee,
  Tv,
  X,
} from "lucide-react";

const busTypes = ["AC", "Non-AC", "Sleeper", "Business Class"];

const facilities = [
  { name: "Wi-Fi", icon: Wifi },
  { name: "Air Conditioning", icon: Snowflake },
  { name: "Charging Port", icon: Plug },
  { name: "Refreshments", icon: Coffee },
  { name: "Entertainment", icon: Tv },
];

export function AddBusForm() {
  const [formData, setFormData] = useState({
    busName: "",
    busNumber: "",
    busType: "",
    totalSeats: "",
    seatLayout: "",
    description: "",
  });
const [loading, setLoading] = useState(false);
  const [selectedFacilities, setSelectedFacilities] = useState<string[]>([]);
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const toggleFacility = (facility: string) => {
    setSelectedFacilities((prev) =>
      prev.includes(facility)
        ? prev.filter((item) => item !== facility)
        : [...prev, facility]
    );
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const removeImage = () => {
    if (preview) URL.revokeObjectURL(preview);

    setImage(null);
    setPreview(null);
  };

const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  try {
    setLoading(true);

    const busData = {
      ...formData,
      totalSeats: Number(formData.totalSeats),
      facilities: selectedFacilities,
      image,
    };

    const result = await createBus(busData);

    alert(result.message || "Bus created successfully!");

    setFormData({
      busName: "",
      busNumber: "",
      busType: "",
      totalSeats: "",
      seatLayout: "",
      description: "",
    });

    setSelectedFacilities([]);
    removeImage();

  } catch (error) {
    alert(error instanceof Error ? error.message : "Something went wrong");
  } finally {
    setLoading(false);
  }
};

  const inputClass =
    "mt-2 w-full rounded-xl border border-white/10 bg-[#0b211a] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20";

  const labelClass = "text-sm font-medium text-gray-300";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Basic Information */}
      <section className="rounded-2xl border border-white/10 bg-[#0b211a]/80 p-5 shadow-xl shadow-black/10 md:p-7">
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-xl bg-emerald-500/10 p-3 text-emerald-400">
            <Bus size={22} />
          </div>

          <div>
            <h2 className="font-semibold text-white">Basic Information</h2>
            <p className="text-xs text-gray-400">
              Enter your bus details.
            </p>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className={labelClass}>Bus Name *</label>
            <input
              name="busName"
              value={formData.busName}
              onChange={handleChange}
              placeholder="Example: Green Line Express"
              className={inputClass}
              required
            />
          </div>

          <div>
            <label className={labelClass}>Bus Number *</label>
            <input
              name="busNumber"
              value={formData.busNumber}
              onChange={handleChange}
              placeholder="Example: DHAKA-METRO-BA-1234"
              className={inputClass}
              required
            />
          </div>

          <div>
            <label className={labelClass}>Bus Type *</label>
            <select
              name="busType"
              value={formData.busType}
              onChange={handleChange}
              className={inputClass}
              required
            >
              <option value="">Select bus type</option>
              {busTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={labelClass}>Total Seats *</label>
            <input
              type="number"
              name="totalSeats"
              min="1"
              value={formData.totalSeats}
              onChange={handleChange}
              placeholder="Example: 40"
              className={inputClass}
              required
            />
          </div>

          <div>
            <label className={labelClass}>Seat Layout *</label>
            <select
              name="seatLayout"
              value={formData.seatLayout}
              onChange={handleChange}
              className={inputClass}
              required
            >
              <option value="">Select seat layout</option>
              <option value="2+2">2 + 2</option>
              <option value="2+1">2 + 1</option>
              <option value="1+1">1 + 1</option>
            </select>
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="rounded-2xl border border-white/10 bg-[#0b211a]/80 p-5 shadow-xl shadow-black/10 md:p-7">
        <div className="mb-6">
          <h2 className="font-semibold text-white">Bus Facilities</h2>
          <p className="mt-1 text-xs text-gray-400">
            Select the facilities available on your bus.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {facilities.map((facility) => {
            const Icon = facility.icon;
            const selected = selectedFacilities.includes(facility.name);

            return (
              <button
                key={facility.name}
                type="button"
                onClick={() => toggleFacility(facility.name)}
                className={`flex items-center gap-3 rounded-xl border p-4 text-sm transition ${
                  selected
                    ? "border-emerald-500 bg-emerald-500/10 text-emerald-400"
                    : "border-white/10 bg-white/[0.02] text-gray-400 hover:border-emerald-500/50"
                }`}
              >
                <Icon size={19} />
                <span>{facility.name}</span>

                <span className="ml-auto text-xs">
                  {selected ? "✓" : "+"}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Image Upload */}
      <section className="rounded-2xl border border-white/10 bg-[#0b211a]/80 p-5 shadow-xl shadow-black/10 md:p-7">
        <div className="mb-6">
          <h2 className="font-semibold text-white">Bus Image</h2>
          <p className="mt-1 text-xs text-gray-400">
            Upload a clear image of your bus.
          </p>
        </div>

        <div className="relative flex min-h-48 flex-col items-center justify-center rounded-xl border-2 border-dashed border-white/10 bg-white/[0.02] p-5 text-center transition hover:border-emerald-500/50">
          {preview ? (
            <div className="relative w-full max-w-md">
              <img
                src={preview}
                alt="Bus preview"
                className="h-52 w-full rounded-xl object-cover"
              />

              <button
                type="button"
                onClick={removeImage}
                className="absolute right-2 top-2 rounded-full bg-black/70 p-2 text-white"
              >
                <X size={16} />
              </button>
            </div>
          ) : (
            <>
              <div className="mb-3 rounded-full bg-emerald-500/10 p-4 text-emerald-400">
                <ImagePlus size={28} />
              </div>

              <p className="text-sm font-medium text-white">
                Click to upload bus image
              </p>

              <p className="mt-1 text-xs text-gray-500">
                PNG, JPG or WEBP
              </p>
            </>
          )}

          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={handleImageChange}
            className="absolute inset-0 cursor-pointer opacity-0"
            disabled={!!preview}
          />
        </div>
      </section>

      {/* Description */}
      <section className="rounded-2xl border border-white/10 bg-[#0b211a]/80 p-5 shadow-xl shadow-black/10 md:p-7">
        <div className="mb-5 flex items-center gap-3">
          <Armchair className="text-emerald-400" size={22} />

          <div>
            <h2 className="font-semibold text-white">Additional Details</h2>
            <p className="text-xs text-gray-400">
              Tell passengers more about your bus.
            </p>
          </div>
        </div>

        <label className={labelClass}>Description</label>

        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows={4}
          placeholder="Write something about your bus..."
          className={`${inputClass} resize-none`}
        />
      </section>

      {/* Submit */}
      <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
        <button
          type="reset"
          onClick={() => {
            setFormData({
              busName: "",
              busNumber: "",
              busType: "",
              totalSeats: "",
              seatLayout: "",
              description: "",
            });
            setSelectedFacilities([]);
            removeImage();
          }}
          className="rounded-xl border border-white/10 px-6 py-3 text-sm font-medium text-gray-300 transition hover:bg-white/5"
        >
          Reset Form
        </button>

  <button
  type="submit"
  disabled={loading}
  className="rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
>
  {loading ? "Creating Bus..." : "Create Bus"}
</button>
      </div>
    </form>
  );
}