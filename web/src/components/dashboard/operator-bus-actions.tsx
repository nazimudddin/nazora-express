"use client";

import { useEffect, useState } from "react";
import {
  ImagePlus,
  Loader2,
  Pencil,
  Trash2,
  Wifi,
  Snowflake,
  Plug,
  Coffee,
  Tv,
  X,
} from "lucide-react";
import { deleteBus, updateBus } from "@/lib/mutations/bus";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export interface Bus {
  _id: string;
  busName: string;
  busNumber: string;
  busType: string;
  totalSeats: string | number;
  seatLayout: string;
  description?: string;
  facilities?: string | string[];
  image?: string | null;
}

const busTypes = ["AC", "Non-AC", "Sleeper", "Business Class"];

const facilities = [
  { name: "Wi-Fi", icon: Wifi },
  { name: "Air Conditioning", icon: Snowflake },
  { name: "Charging Port", icon: Plug },
  { name: "Refreshments", icon: Coffee },
  { name: "Entertainment", icon: Tv },
];

function parseFacilities(value?: string | string[]) {
  if (!value) return [];
  if (Array.isArray(value)) return value;

  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }
}

interface BusCardActionsProps {
  bus: Bus;
  onUpdated: (bus: Bus) => void;
  onDeleted: (id: string) => void;
}

export function BusCardActions({
  bus,
  onUpdated,
  onDeleted,
}: BusCardActionsProps) {
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  return (
    <>
      <div className="mt-5 flex flex-wrap gap-3 border-t border-emerald-900/50 pt-4">
        <button
          type="button"
          onClick={() => setEditOpen(true)}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-emerald-500/30 px-4 py-2.5 text-sm font-medium text-emerald-400 transition hover:bg-emerald-500/10"
        >
          <Pencil size={16} />
          Edit
        </button>

        <button
          type="button"
          onClick={() => setDeleteOpen(true)}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-red-500/30 px-4 py-2.5 text-sm font-medium text-red-400 transition hover:bg-red-500/10"
        >
          <Trash2 size={16} />
          Delete
        </button>
      </div>

      <EditBusDialog
        bus={bus}
        open={editOpen}
        onOpenChange={setEditOpen}
        onUpdated={onUpdated}
      />

      <DeleteBusDialog
        bus={bus}
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        onDeleted={onDeleted}
      />
    </>
  );
}

interface EditBusDialogProps {
  bus: Bus;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUpdated: (bus: Bus) => void;
}

function EditBusDialog({
  bus,
  open,
  onOpenChange,
  onUpdated,
}: EditBusDialogProps) {
  const [form, setForm] = useState({
    busName: bus.busName,
    busNumber: bus.busNumber,
    busType: bus.busType,
    totalSeats: String(bus.totalSeats),
    seatLayout: bus.seatLayout,
    description: bus.description ?? "",
  });
  const [selectedFacilities, setSelectedFacilities] = useState<string[]>(
    parseFacilities(bus.facilities)
  );
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;

    setForm({
      busName: bus.busName,
      busNumber: bus.busNumber,
      busType: bus.busType,
      totalSeats: String(bus.totalSeats),
      seatLayout: bus.seatLayout,
      description: bus.description ?? "",
    });
    setSelectedFacilities(parseFacilities(bus.facilities));
    setImage(null);
    setPreview(null);
    setError("");
  }, [open, bus]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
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

    if (preview) URL.revokeObjectURL(preview);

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
      setSaving(true);
      setError("");

      await updateBus(bus._id, {
        ...form,
        totalSeats: Number(form.totalSeats),
        facilities: selectedFacilities,
        image,
      });

      onUpdated({
        ...bus,
        ...form,
        totalSeats: Number(form.totalSeats),
        facilities: JSON.stringify(selectedFacilities),
        image: image ? image.name : bus.image ?? null,
      });

      onOpenChange(false);
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Something went wrong"
      );
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "mt-2 w-full rounded-xl border border-white/10 bg-[#061712] px-4 py-2.5 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20";

  const labelClass = "text-sm font-medium text-gray-300";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl border-emerald-900/60 bg-[#0b211a] text-white">
        <DialogHeader>
          <DialogTitle className="text-xl text-white">Edit Bus</DialogTitle>
          <DialogDescription className="text-gray-400">
            Update the details for {bus.busName}.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="mt-5 space-y-5">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className={labelClass}>Bus Name *</label>
              <input
                name="busName"
                value={form.busName}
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
                value={form.busNumber}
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
                value={form.busType}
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
                value={form.totalSeats}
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
                value={form.seatLayout}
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

          <div>
            <label className={labelClass}>Facilities</label>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              {facilities.map((facility) => {
                const Icon = facility.icon;
                const selected = selectedFacilities.includes(facility.name);

                return (
                  <button
                    key={facility.name}
                    type="button"
                    onClick={() => toggleFacility(facility.name)}
                    className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-sm transition ${
                      selected
                        ? "border-emerald-500 bg-emerald-500/10 text-emerald-400"
                        : "border-white/10 bg-white/[0.02] text-gray-400 hover:border-emerald-500/50"
                    }`}
                  >
                    <Icon size={17} />
                    <span>{facility.name}</span>

                    <span className="ml-auto text-xs">
                      {selected ? "✓" : "+"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className={labelClass}>Bus Image</label>
            <div className="mt-2 flex items-center gap-3 rounded-xl border border-dashed border-white/10 bg-white/[0.02] p-3">
              {preview ? (
                <img
                  src={preview}
                  alt="Bus preview"
                  className="h-11 w-11 rounded-lg object-cover"
                />
              ) : (
                <div className="rounded-lg bg-emerald-500/10 p-2.5 text-emerald-400">
                  <ImagePlus size={18} />
                </div>
              )}

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm text-white">
                  {image ? image.name : "Choose a new image (optional)"}
                </p>
                <p className="text-xs text-gray-500">PNG, JPG or WEBP</p>
              </div>

              {image && (
                <button
                  type="button"
                  onClick={removeImage}
                  className="rounded-full p-1.5 text-gray-400 transition hover:bg-white/5 hover:text-white"
                  aria-label="Remove selected image"
                >
                  <X size={16} />
                </button>
              )}

              <label className="cursor-pointer rounded-lg border border-emerald-500/30 px-3 py-1.5 text-xs font-medium text-emerald-400 transition hover:bg-emerald-500/10">
                Browse
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <div>
            <label className={labelClass}>Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={3}
              placeholder="Write something about your bus..."
              className={`${inputClass} resize-none`}
            />
          </div>

          {error && (
            <div className="rounded-xl bg-red-500/10 p-3 text-sm text-red-400">
              {error}
            </div>
          )}

          <DialogFooter>
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="rounded-xl border border-white/10 px-5 py-2.5 text-sm font-medium text-gray-300 transition hover:bg-white/5"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving && <Loader2 className="animate-spin" size={16} />}
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

interface DeleteBusDialogProps {
  bus: Bus;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onDeleted: (id: string) => void;
}

function DeleteBusDialog({
  bus,
  open,
  onOpenChange,
  onDeleted,
}: DeleteBusDialogProps) {
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (open) setError("");
  }, [open]);

  const handleDelete = async () => {
    try {
      setDeleting(true);
      setError("");

      await deleteBus(bus._id);

      onDeleted(bus._id);
      onOpenChange(false);
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Something went wrong"
      );
    } finally {
      setDeleting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="max-w-md border-emerald-900/60 bg-[#0b211a] text-white"
      >
        <div className="flex gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-red-500/10 text-red-400">
            <Trash2 size={22} />
          </div>

          <div>
            <DialogTitle className="text-xl text-white">
              Delete bus?
            </DialogTitle>
            <DialogDescription className="mt-1 text-gray-400">
              <span className="font-medium text-white">{bus.busName}</span>{" "}
              ({bus.busNumber}) will be permanently removed. This action cannot
              be undone.
            </DialogDescription>
          </div>
        </div>

        {error && (
          <div className="mt-4 rounded-xl bg-red-500/10 p-3 text-sm text-red-400">
            {error}
          </div>
        )}

        <DialogFooter>
          <DialogClose
            disabled={deleting}
            className="rounded-xl border border-white/10 px-5 py-2.5 text-sm font-medium text-gray-300 transition hover:bg-white/5 disabled:opacity-50"
          >
            Cancel
          </DialogClose>

          <button
            type="button"
            onClick={handleDelete}
            disabled={deleting}
            className="flex items-center justify-center gap-2 rounded-xl bg-red-500 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-red-400 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {deleting && <Loader2 className="animate-spin" size={16} />}
            {deleting ? "Deleting..." : "Delete Bus"}
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
