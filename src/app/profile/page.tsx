
"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Camera } from "lucide-react";

export default function ProfilePage() {
  const userImage = PlaceHolderImages.find((p) => p.id === "user-profile");
  return (
    <div className="container mx-auto p-0">
       <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          User Profile
        </h1>
        <p className="text-muted-foreground">
          View and manage your profile information.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Profile Details</CardTitle>
          <CardDescription>
            Update your personal information and preferences.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center gap-6">
            <div className="relative">
              <Avatar className="h-24 w-24">
                <AvatarImage src={userImage?.imageUrl} alt="User" data-ai-hint="person face" />
                <AvatarFallback>F</AvatarFallback>
              </Avatar>
              <Button
                variant="outline"
                size="icon"
                className="absolute bottom-0 right-0 rounded-full"
              >
                <Camera className="h-4 w-4" />
                <span className="sr-only">Change photo</span>
              </Button>
            </div>
             <div className="grid gap-1">
                <h2 className="text-2xl font-semibold">Farmer John</h2>
                <p className="text-sm text-muted-foreground">
                  farmer.j@example.com
                </p>
              </div>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" defaultValue="Farmer John" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input id="email" type="email" defaultValue="farmer.j@example.com" disabled />
            </div>
          </div>
           <div className="space-y-2">
              <Label htmlFor="bio">Bio</Label>
              <textarea
                id="bio"
                className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
                placeholder="Tell us a little about your farm."
              />
            </div>
            <div className="flex justify-end">
              <Button>Save Changes</Button>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
