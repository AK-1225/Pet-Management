"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { AuthLayout } from "@/components/auth-layout";
import { getPetById, updatePet } from "@/lib/auth";

export default function EditPetPage() {
  const router = useRouter();
  const params = useParams();
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    birthday: "",
    gender: "",
  });
  const [photo, setPhoto] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (params.id) {
      const petData = getPetById(params.id as string);
      if (petData) {
        setFormData({
          name: petData.name,
          category: petData.category,
          birthday: petData.birthday,
          gender: petData.gender,
        });
        setPhoto(petData.photo || null);
        setLoading(false);
      } else {
        router.push("/my-pets");
      }
    }
  }, [params.id, router]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 20 * 1024 * 1024) {
        setError("File size must be less than 20MB");
        return;
      }
      if (!file.type.match(/^image\/(jpeg|png)$/)) {
        setError("Only JPEG and PNG files are allowed");
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setPhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!formData.name || !formData.category || !formData.birthday || !formData.gender) {
      setError("Please fill in all required fields");
      return;
    }

    updatePet(params.id as string, {
      name: formData.name,
      category: formData.category,
      birthday: formData.birthday,
      gender: formData.gender,
      photo: photo || undefined,
    });

    router.push(`/pet/${params.id}`);
  };

  if (loading) {
    return (
      <AuthLayout>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p>Loading...</p>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Link */}
        <Link
          href={`/pet/${params.id}`}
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
          Back to Pet Details
        </Link>

        <div className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Edit Pet</h1>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                {error}
              </div>
            )}

            {/* Pet Name */}
            <div className="space-y-2">
              <Label htmlFor="name">Pet Name *</Label>
              <Input
                id="name"
                name="name"
                type="text"
                placeholder="Max"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
            </div>

            {/* Category */}
            <div className="space-y-2">
              <Label htmlFor="category">Category *</Label>
              <Input
                id="category"
                name="category"
                type="text"
                placeholder="Dog"
                value={formData.category}
                onChange={handleInputChange}
                required
              />
              <p className="text-sm text-gray-500">
                e.g., Dog, Cat, Bird, Rabbit, etc.
              </p>
            </div>

            {/* Birthday */}
            <div className="space-y-2">
              <Label htmlFor="birthday">Birthday *</Label>
              <Input
                id="birthday"
                name="birthday"
                type="date"
                value={formData.birthday}
                onChange={handleInputChange}
                required
              />
            </div>

            {/* Gender */}
            <div className="space-y-2">
              <Label htmlFor="gender">Gender *</Label>
              <Select
                id="gender"
                name="gender"
                value={formData.gender}
                onChange={handleInputChange}
                required
              >
                <option value="" disabled>
                  Select gender
                </option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
                <option value="Unknown">Unknown</option>
              </Select>
            </div>

            {/* Pet Photo */}
            <div className="space-y-2">
              <Label htmlFor="photo">Pet Photo (Optional)</Label>
              <div className="flex items-center gap-4">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => document.getElementById("photo")?.click()}
                >
                  Choose Image
                </Button>
                {photo && (
                  <div className="w-20 h-20 rounded-lg overflow-hidden">
                    <img
                      src={photo}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </div>
              <Input
                id="photo"
                type="file"
                accept="image/jpeg,image/png"
                onChange={handleFileChange}
                className="hidden"
              />
              <p className="text-sm text-gray-500">
                JPEG or PNG, max 20MB. Images will be automatically compressed.
              </p>
            </div>

            {/* Form Footer */}
            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <p className="text-sm text-gray-500">* Required fields</p>
              <div className="flex gap-3">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => router.push(`/pet/${params.id}`)}
                >
                  Cancel
                </Button>
                <Button type="submit">Save Changes</Button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </AuthLayout>
  );
}
