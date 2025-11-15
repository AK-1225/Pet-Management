"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { AuthLayout } from "@/components/auth-layout";
import { WeightChart } from "@/components/weight-chart";
import { RecordWeightModal } from "@/components/record-weight-modal";
import { getPetById, deletePet, getWeightRecordsByPetId, type Pet, type WeightRecord } from "@/lib/auth";

function calculateAge(birthday: string): string {
  const birthDate = new Date(birthday);
  const today = new Date();

  let years = today.getFullYear() - birthDate.getFullYear();
  let months = today.getMonth() - birthDate.getMonth();

  if (months < 0) {
    years--;
    months += 12;
  }

  if (years > 0) {
    return `${years} year${years > 1 ? "s" : ""} old`;
  } else if (months > 0) {
    return `${months} month${months > 1 ? "s" : ""} old`;
  } else {
    return "Less than a month old";
  }
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function PetDetailPage() {
  const router = useRouter();
  const params = useParams();
  const [pet, setPet] = useState<Pet | null>(null);
  const [weightRecords, setWeightRecords] = useState<WeightRecord[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const loadWeightRecords = () => {
    if (params.id) {
      const records = getWeightRecordsByPetId(params.id as string);
      setWeightRecords(records);
    }
  };

  useEffect(() => {
    if (params.id) {
      const petData = getPetById(params.id as string);
      if (petData) {
        setPet(petData);
        loadWeightRecords();
      } else {
        router.push("/my-pets");
      }
    }
  }, [params.id, router]);

  const handleDelete = () => {
    if (pet && confirm(`Are you sure you want to delete ${pet.name}?`)) {
      deletePet(pet.id);
      router.push("/my-pets");
    }
  };

  const handleRecordAdded = () => {
    loadWeightRecords();
  };

  if (!pet) {
    return (
      <AuthLayout>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p>Loading...</p>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Link */}
        <Link
          href="/my-pets"
          className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-6"
        >
          <svg
            className="w-4 h-4 mr-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to My Pets
        </Link>

        {/* Detail Card */}
        <div className="bg-white rounded-lg shadow-md p-8">
          {/* Top Section - Photo and Name */}
          <div className="flex gap-6 mb-8">
            <div className="w-20 h-20 rounded-lg overflow-hidden bg-gray-200 flex-shrink-0">
              {pet.photo ? (
                <img
                  src={pet.photo}
                  alt={pet.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400">
                  <svg
                    className="w-10 h-10"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-5.5-2.5c.31 1.48 2.29 2.5 4.5 2.5s4.19-1.02 4.5-2.5H6.5zM15.5 11c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11z" />
                  </svg>
                </div>
              )}
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{pet.name}</h1>
              <p className="text-lg text-gray-600">{pet.category}</p>
            </div>
          </div>

          {/* Middle Section - Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div>
              <p className="text-sm text-gray-500 uppercase mb-1">Gender</p>
              <p className="text-lg text-gray-900 flex items-center gap-1">
                {pet.gender === "Male" ? "♂" : pet.gender === "Female" ? "♀" : ""}
                {" " + pet.gender}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500 uppercase mb-1">Birthday</p>
              <p className="text-lg text-gray-900">{formatDate(pet.birthday)}</p>
            </div>
            <div className="md:col-span-2">
              <p className="text-sm text-gray-500 uppercase mb-1">Age</p>
              <p className="text-lg text-gray-900">{calculateAge(pet.birthday)}</p>
            </div>
          </div>

          {/* Weight History Section */}
          <div className="mb-8 pt-6 border-t border-gray-200">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Weight History</h2>
            <WeightChart records={weightRecords} />
          </div>

          {/* Bottom Section - Actions */}
          <div className="flex gap-3 pt-6 border-t border-gray-200">
            <Button
              variant="success"
              onClick={() => setIsModalOpen(true)}
            >
              Record Weight
            </Button>
            <Button
              variant="secondary"
              onClick={() => router.push(`/pet/${pet.id}/edit`)}
            >
              Edit Pet
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              Delete Pet
            </Button>
          </div>
        </div>

        {/* Record Weight Modal */}
        <RecordWeightModal
          petId={pet.id}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onRecordAdded={handleRecordAdded}
        />
      </div>
    </AuthLayout>
  );
}
