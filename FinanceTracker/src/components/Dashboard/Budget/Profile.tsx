import { useSelector } from "react-redux";
import type { RootState } from "../../../state/store";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";

import { CalendarDays, Mail, Phone, User, Venus } from "lucide-react";

export default function Profile() {
  const user = useSelector((state: RootState) => state.user);

  const formattedDate = user.dob
    ? new Date(user.dob).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "N/A";

  return (
    <div className="min-h-screen">
      <header className="flex h-16 w-full items-center justify-between border-b bg-card px-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Profile</h1>
        </div>
      </header>

      <div className="mx-auto max-w-6xl p-6">
        <div className="grid gap-6 lg:grid-cols-3">
          {/* LEFT SIDE */}
          <div className="space-y-6 lg:col-span-1">
            <Card className="overflow-hidden rounded-3xl border-0 shadow-md">
              <div className="h-28 bg-linear-to-r from-primary/80 via-primary to-primary/70" />

              <CardContent className="relative flex flex-col items-center px-6 pb-6">
                <Avatar className="-mt-14 h-28 w-28 border-4 border-background text-3xl font-bold shadow-lg">
                  <AvatarFallback>
                    {user.firstName?.charAt(0)}
                    {user.lastName?.charAt(0)}
                  </AvatarFallback>
                </Avatar>

                <div className="mt-4 text-center">
                  <h2 className="text-2xl font-bold">
                    {user.firstName} {user.lastName}
                  </h2>

                  <p className="mt-1 text-sm break-all text-muted-foreground">
                    {user.email}
                  </p>
                </div>

                <Badge className="mt-4 rounded-full px-4 py-1">
                  Active Account
                </Badge>

                <div className="mt-6 w-full space-y-4 rounded-2xl bg-muted/60 p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      Database
                    </span>

                    <span className="font-medium">MongoDB</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      Gender
                    </span>

                    <span className="font-medium capitalize">
                      {user.gender}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      Joined
                    </span>

                    <span className="font-medium">2026</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* RIGHT SIDE */}
          <div className="space-y-6 lg:col-span-2">
            {/* TOP STATS */}
            <div className="grid gap-4 md:grid-cols-3">
              <Card className="rounded-3xl border-0 shadow-sm">
                <CardContent className="flex items-center gap-4 p-5">
                  <div className="rounded-2xl bg-primary/10 p-3">
                    <User className="h-5 w-5" />
                  </div>

                  <div>
                    <p className="text-sm text-muted-foreground">Full Name</p>

                    <h3 className="font-semibold">
                      {user.firstName} {user.lastName}
                    </h3>
                  </div>
                </CardContent>
              </Card>

              <Card className="rounded-3xl border-0 shadow-sm">
                <CardContent className="flex items-center gap-4 p-5">
                  <div className="rounded-2xl bg-primary/10 p-3">
                    <Phone className="h-5 w-5" />
                  </div>

                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>

                    <h3 className="font-semibold">{user.phone}</h3>
                  </div>
                </CardContent>
              </Card>

              <Card className="rounded-3xl border-0 shadow-sm">
                <CardContent className="flex items-center gap-4 p-5">
                  <div className="rounded-2xl bg-primary/10 p-3">
                    <Venus className="h-5 w-5" />
                  </div>

                  <div>
                    <p className="text-sm text-muted-foreground">Gender</p>

                    <h3 className="font-semibold capitalize">{user.gender}</h3>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* PERSONAL INFO */}
            <Card className="rounded-3xl border-0 shadow-md">
              <CardHeader className="pb-2">
                <CardTitle className="text-2xl">Personal Information</CardTitle>

                <CardDescription>
                  Your account and personal details
                </CardDescription>
              </CardHeader>

              <CardContent className="grid gap-6 pt-4 md:grid-cols-2">
                <div className="rounded-2xl border bg-muted/60 p-5">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Mail className="h-4 w-4" />

                    <span className="text-sm">Email Address</span>
                  </div>

                  <p className="mt-3 text-lg font-semibold break-all">
                    {user.email}
                  </p>
                </div>

                <div className="rounded-2xl border bg-muted/60 p-5">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Phone className="h-4 w-4" />

                    <span className="text-sm">Phone Number</span>
                  </div>

                  <p className="mt-3 text-lg font-semibold">{user.phone}</p>
                </div>

                <div className="rounded-2xl border bg-muted/60 p-5">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Venus className="h-4 w-4" />

                    <span className="text-sm">Gender</span>
                  </div>

                  <p className="mt-3 text-lg font-semibold capitalize">
                    {user.gender}
                  </p>
                </div>

                <div className="rounded-2xl border bg-muted/60 p-5">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <CalendarDays className="h-4 w-4" />

                    <span className="text-sm">Date of Birth</span>
                  </div>

                  <p className="mt-3 text-lg font-semibold">{formattedDate}</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
