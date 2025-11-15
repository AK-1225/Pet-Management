"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { AuthLayout } from "@/components/auth-layout";
import { getCurrentUser, getPetsByUser, type Pet } from "@/lib/auth";

function PetCard({ pet }: { pet: Pet }) {
  return (
    <Link href={`/pet/${pet.id}`}>
      <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow cursor-pointer">
        <div className="flex gap-4">
          {/* Pet Image */}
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

          {/* Pet Info */}
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-900">{pet.name}</h3>
            <p className="text-gray-600">{pet.category}</p>
            <p className="text-gray-600 flex items-center gap-1">
              {pet.gender === "Male" ? "♂" : pet.gender === "Female" ? "♀" : ""}
              {" " + pet.gender}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function MyPetsPage() {
  const router = useRouter();
  const [pets, setPets] = useState<Pet[]>([]);

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (currentUser) {
      const userPets = getPetsByUser(currentUser);
      setPets(userPets);
    }
  }, []);

  return (
    <AuthLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Pets</h1>
            <p className="text-lg text-gray-500 mt-1">
              Manage your pet information
            </p>
          </div>
          <Button onClick={() => router.push("/add-pet")}>Add Pet</Button>
        </div>

        {/* Pet Grid */}
        {pets.length === 0 ? (
          <div className="text-center py-12">
            <svg
              className="w-16 h-16 mx-auto text-gray-400 mb-4"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-5.5-2.5c.31 1.48 2.29 2.5 4.5 2.5s4.19-1.02 4.5-2.5H6.5zM15.5 11c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11z" />
            </svg>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No pets yet
            </h3>
            <p className="text-gray-600 mb-4">
              Start by adding your first pet!
            </p>
            <Button onClick={() => router.push("/add-pet")}>Add Pet</Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pets.map((pet) => (
              <PetCard key={pet.id} pet={pet} />
            ))}
          </div>
        )}
      </div>
    </AuthLayout>
  );
}
