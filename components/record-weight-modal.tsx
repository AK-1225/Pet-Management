"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { WeightChart } from "@/components/weight-chart";
import { saveWeightRecord, getWeightRecordsByPetId, WeightRecord } from "@/lib/auth";
import { X } from "lucide-react";

interface RecordWeightModalProps {
  petId: string;
  isOpen: boolean;
  onClose: () => void;
  onRecordAdded: () => void;
}

export function RecordWeightModal({
  petId,
  isOpen,
  onClose,
  onRecordAdded,
}: RecordWeightModalProps) {
  const [date, setDate] = useState("");
  const [weight, setWeight] = useState("");
  const [error, setError] = useState("");
  const [records, setRecords] = useState<WeightRecord[]>([]);

  useEffect(() => {
    if (isOpen) {
      // Set default date to today
      const today = new Date().toISOString().split("T")[0];
      setDate(today);
      setWeight("");
      setError("");

      // Load existing records
      const existingRecords = getWeightRecordsByPetId(petId);
      setRecords(existingRecords);
    }
  }, [isOpen, petId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!date || !weight) {
      setError("Please fill in all fields");
      return;
    }

    const weightValue = parseFloat(weight);
    if (isNaN(weightValue) || weightValue <= 0) {
      setError("Please enter a valid weight");
      return;
    }

    const newRecord: WeightRecord = {
      id: Date.now().toString(),
      petId,
      date,
      weight: weightValue,
    };

    saveWeightRecord(newRecord);
    onRecordAdded();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Record Weight</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Chart */}
        <div className="mb-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Weight History</h3>
          <WeightChart records={records} />
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
              {error}
            </div>
          )}

          <div className="flex gap-4 items-end">
            {/* Measurement Date */}
            <div className="flex-1">
              <Label htmlFor="date">Measurement Date</Label>
              <Input
                id="date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>

            {/* Weight */}
            <div className="flex-1">
              <Label htmlFor="weight">Weight</Label>
              <div className="flex gap-2 items-center">
                <Input
                  id="weight"
                  type="number"
                  step="0.1"
                  placeholder="12.3"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  required
                />
                <span className="text-sm text-gray-600 whitespace-nowrap">Kg</span>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-center pt-4">
            <Button type="submit" variant="success" size="lg">
              REGISTER
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
