import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { useRegisterQuery } from "../api/user/userQueries";

import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field";

import { Input } from "@/components/ui/input";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  Lock,
  Mail,
  Eye,
  EyeOff,
  Phone,
  Cake,
  User2,
  Venus,
} from "lucide-react";

import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const userSchema = z
  .object({
    firstName: z
      .string()
      .min(1, "First name is required")
      .min(3, "Must have atleast 3 characters")
      .max(20, "Maximum length is 20")
      .refine((val) => /^[a-zA-Z\s]+$/.test(val), {
        message: "Only alphabets allowed",
      }),

    lastName: z
      .string()
      .min(1, "Last name is required")
      .min(3, "Must have atleast 3 characters")
      .max(20, "Maximum length is 20")
      .refine((val) => /^[a-zA-Z\s]+$/.test(val), {
        message: "Only alphabets allowed",
      }),

    email: z.string().min(1, "Email is required").email("Enter a valid email"),

    phone: z
      .string()
      .min(1, "Phone is required")
      .refine((val) => /^\d{11}$/.test(val), {
        message: "Phone must be 11 digits",
      }),

    dob: z
      .string()
      .min(1, "Date of birth is required")
      .refine((val) => new Date(val) < new Date(), {
        message: "Date must be in the past",
      })
      .refine((val) => {
        const selected = new Date(val);
        const today = new Date();

        let age = today.getFullYear() - selected.getFullYear();

        const monthDiff = today.getMonth() - selected.getMonth();

        if (
          monthDiff < 0 ||
          (monthDiff === 0 && today.getDate() < selected.getDate())
        ) {
          age--;
        }

        return age >= 18;
      }, "You must be at least 18 years old"),

    gender: z.string().min(1, "Gender is required"),

    password: z
      .string()
      .min(1, "Password is required")
      .min(8, "Password must be atleast 8 characters"),

    confirmPassword: z.string().min(1, "Confirm password is required"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });

type UserSchema = z.infer<typeof userSchema>;

export default function SignUp() {
  const registerMutation = useRegisterQuery();
  const [showPassword, setShowPassword] = useState(false);

  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<UserSchema>({
    resolver: zodResolver(userSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      dob: "",
      gender: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (data: UserSchema) => {
    try {
      const { confirmPassword, ...userData } = data;

      console.log(userData);

      await registerMutation.mutateAsync(userData);

      reset();

      alert("Signup Successful");
    } catch (error) {
      console.log(error);

      alert("Something went wrong");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/30 p-5">
      <Card className="z-10 w-full max-w-2xl shadow-xl">
        <CardHeader className="mt-2 flex flex-col">
          <CardTitle className="text-3xl font-semibold">Sign Up</CardTitle>

          <CardDescription className="mt-1 text-[1rem]">
            Create your account
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)}>
            <FieldSet className="mt-4">
              <FieldGroup className="grid grid-cols-2 gap-4">
                <Field>
                  <FieldLabel htmlFor="first-name">First Name</FieldLabel>

                  <div className="relative">
                    <User2 className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                    <Input
                      id="first-name"
                      placeholder="Jordan"
                      className="pl-10"
                      {...register("firstName")}
                    />
                  </div>

                  {errors.firstName && (
                    <FieldError>{errors.firstName.message}</FieldError>
                  )}
                </Field>

                <Field>
                  <FieldLabel htmlFor="last-name">Last Name</FieldLabel>

                  <div className="relative">
                    <User2 className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                    <Input
                      id="last-name"
                      placeholder="Lee"
                      className="pl-10"
                      {...register("lastName")}
                    />
                  </div>

                  {errors.lastName && (
                    <FieldError>{errors.lastName.message}</FieldError>
                  )}
                </Field>

                <Field className="col-span-2">
                  <FieldLabel htmlFor="email">Email</FieldLabel>

                  <div className="relative">
                    <Mail className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                    <Input
                      id="email"
                      placeholder="someone@example.com"
                      className="pl-10"
                      {...register("email")}
                    />
                  </div>

                  {errors.email && (
                    <FieldError>{errors.email.message}</FieldError>
                  )}
                </Field>

                <Field className="col-span-2">
                  <FieldLabel htmlFor="phone">Phone</FieldLabel>

                  <div className="relative">
                    <Phone className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                    <Input
                      id="phone"
                      placeholder="03255395420"
                      className="pl-10"
                      {...register("phone")}
                    />
                  </div>

                  {errors.phone && (
                    <FieldError>{errors.phone.message}</FieldError>
                  )}
                </Field>

                <Field className="col-span-2">
                  <FieldLabel htmlFor="dob">Date of Birth</FieldLabel>

                  <div className="relative">
                    <Cake className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                    <Input
                      id="dob"
                      type="date"
                      className="pl-10"
                      {...register("dob")}
                    />
                  </div>

                  {errors.dob && <FieldError>{errors.dob.message}</FieldError>}
                </Field>

                <Field className="col-span-2">
                  <FieldLabel>Gender</FieldLabel>

                  <div className="relative">
                    <Venus className="absolute top-1/2 left-3 z-10 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                    <Controller
                      control={control}
                      name="gender"
                      render={({ field }) => (
                        <Select
                          onValueChange={field.onChange}
                          value={field.value}
                        >
                          <SelectTrigger className="w-full max-w-full pl-10">
                            <SelectValue placeholder="Select a gender" />
                          </SelectTrigger>

                          <SelectContent>
                            <SelectGroup>
                              <SelectLabel>Gender</SelectLabel>

                              <SelectItem value="male">Male</SelectItem>

                              <SelectItem value="female">Female</SelectItem>
                            </SelectGroup>
                          </SelectContent>
                        </Select>
                      )}
                    />
                  </div>

                  {errors.gender && (
                    <FieldError>{errors.gender.message}</FieldError>
                  )}
                </Field>

                <Field className="col-span-2">
                  <FieldLabel htmlFor="password">Password</FieldLabel>

                  <div className="relative">
                    <Lock className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="password"
                      className="pr-10 pl-10"
                      {...register("password")}
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground transition hover:text-foreground"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>

                  {errors.password && (
                    <FieldError>{errors.password.message}</FieldError>
                  )}
                </Field>

                <Field className="col-span-2">
                  <FieldLabel htmlFor="confirm-password">
                    Confirm Password
                  </FieldLabel>

                  <div className="relative">
                    <Lock className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                    <Input
                      id="confirm-password"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="confirm password"
                      className="pr-10 pl-10"
                      {...register("confirmPassword")}
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      className="absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground transition hover:text-foreground"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>

                  {errors.confirmPassword && (
                    <FieldError>{errors.confirmPassword.message}</FieldError>
                  )}
                </Field>

                <Button
                  type="submit"
                  className="col-span-2"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Loading..." : "Sign Up"}
                </Button>

                <div className="col-span-2 flex items-center justify-center gap-1">
                  <label>Have an account?</label>

                  <Link
                    to="/"
                    className="text-[1rem] font-semibold underline-offset-4 hover:underline"
                  >
                    Login
                  </Link>
                </div>
              </FieldGroup>
            </FieldSet>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
