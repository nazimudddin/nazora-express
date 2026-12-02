import { AddBusForm } from "@/components/dashboard/operator-add-bus";
import { Bus } from "lucide-react";

export default function AddBusPage() {
  return (
    <div className="min-h-screen space-y-8 p-4 md:p-8">
      {/* Header */}
      <div>
        <div className="mb-3 flex items-center gap-2 text-sm text-emerald-400">
          <Bus size={18} />
          <span>Operator Dashboard / Buses / Add New Bus</span>
        </div>

        <h1 className="text-2xl font-bold text-white md:text-3xl">
          Add New Bus
        </h1>

        <p className="mt-2 text-sm text-gray-400">
          Register your bus and make it available for managing trips.
        </p>
      </div>

      {/* Form */}
      <AddBusForm />
    </div>
  );
}