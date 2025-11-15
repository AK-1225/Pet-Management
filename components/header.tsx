"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { clearCurrentUser, getCurrentUser } from "@/lib/auth";
import { useEffect, useState } from "react";

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [userEmail, setUserEmail] = useState<string | null>(null);

  useEffect(() => {
    setUserEmail(getCurrentUser());
  }, []);

  const handleSignOut = () => {
    clearCurrentUser();
    router.push("/signin");
  };

  const isActive = (path: string) => pathname === path;

  return (
    <header className="bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left Section - Logo and Title */}
          <div className="flex items-center gap-2">
            <svg
              className="w-8 h-8 text-gray-900"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-5.5-2.5c.31 1.48 2.29 2.5 4.5 2.5s4.19-1.02 4.5-2.5H6.5zM15.5 11c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11z" />
            </svg>
            <span className="text-lg font-bold text-gray-900">
              Pet Management
            </span>
          </div>

          {/* Center Section - Navigation */}
          <nav className="flex gap-6">
            <Link
              href="/my-pets"
              className={`text-sm font-medium transition-colors ${
                isActive("/my-pets")
                  ? "text-gray-900"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              My Pets
            </Link>
            <Link
              href="/add-pet"
              className={`text-sm font-medium transition-colors ${
                isActive("/add-pet")
                  ? "text-gray-900"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Add Pet
            </Link>
          </nav>

          {/* Right Section - User Info and Sign Out */}
          <div className="flex items-center gap-4">
            {userEmail && (
              <span className="text-sm text-gray-600">{userEmail}</span>
            )}
            <Button variant="secondary" onClick={handleSignOut} size="sm">
              Sign out
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
