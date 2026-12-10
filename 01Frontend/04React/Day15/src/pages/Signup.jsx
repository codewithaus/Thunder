
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signupSchema } from "../schemas/authSchema.js";
import api from "../api.js";
import { useAuthStore } from "../store/useAuthStore.js";
import { useChatStore } from "../store/useChatStore.js";

export default function Signup() {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState("");
  const setUser = useAuthStore((state) => state.setUser);
  const clearChats = useChatStore((state) => state.clearChats);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: "",
      age: "",
      email: "",
      password: "",
    },
  });

  async function onSubmit(formData) {
    setServerError("");

    try {
      const response = await api.post("/user/signup", formData);
      const { name, age, email } = response.data;
      clearChats();
      setUser({ name, age, email });
      navigate("/", { replace: true });
    } catch (error) {
      setServerError(
        error.response?.data?.message || "Signup failed. Please try again."
      );
    }
  }

  return (
    <main className="flex min-h-dvh w-full items-center justify-center bg-[#f7f9f8] px-4 py-6 text-[#26332e] sm:px-6 sm:py-10">
      <section className="w-full max-w-md rounded-2xl border border-[#e2e8e4] bg-white px-5 py-7 shadow-[0_8px_30px_rgba(35,55,43,0.06)] sm:rounded-3xl sm:px-9 sm:py-9">
        <div className="mb-7 text-center">
          {/* <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#dcebe2] text-xl font-bold text-[#00684a]">
            A
          </div> */}

          <h1 className="text-2xl font-semibold tracking-tight text-[#26332e] sm:text-3xl">
            Create your account
          </h1>

          <p className="mt-2 text-sm leading-6 text-[#829087]">
            Sign up to start your conversations.
          </p>
        </div>

        <form
          noValidate
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-4"
        >
          <div>
            <label
              htmlFor="name"
              className="mb-1.5 block text-sm font-medium text-[#42534a]"
            >
              Name
            </label>
            <input
              id="name"
              autoComplete="name"
              className="w-full rounded-xl border border-[#dce5df] bg-white px-4 py-3 text-sm text-[#26332e] outline-none transition-colors placeholder:text-[#9aa69f] focus:border-[#00684a] focus:ring-2 focus:ring-[#00684a]/10"
              {...register("name")}
            />
            {errors.name && (
              <p className="mt-1.5 text-xs text-red-600">
                {errors.name.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="age"
              className="mb-1.5 block text-sm font-medium text-[#42534a]"
            >
              Age <span className="font-normal text-[#9aa69f]">(optional)</span>
            </label>
            <input
              id="age"
              type="number"
              className="w-full rounded-xl border border-[#dce5df] bg-white px-4 py-3 text-sm text-[#26332e] outline-none transition-colors placeholder:text-[#9aa69f] focus:border-[#00684a] focus:ring-2 focus:ring-[#00684a]/10"
              {...register("age")}
            />
            {errors.age && (
              <p className="mt-1.5 text-xs text-red-600">
                {errors.age.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-sm font-medium text-[#42534a]"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              className="w-full rounded-xl border border-[#dce5df] bg-white px-4 py-3 text-sm text-[#26332e] outline-none transition-colors placeholder:text-[#9aa69f] focus:border-[#00684a] focus:ring-2 focus:ring-[#00684a]/10"
              {...register("email")}
            />
            {errors.email && (
              <p className="mt-1.5 text-xs text-red-600">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-1.5 block text-sm font-medium text-[#42534a]"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              autoComplete="new-password"
              className="w-full rounded-xl border border-[#dce5df] bg-white px-4 py-3 text-sm text-[#26332e] outline-none transition-colors placeholder:text-[#9aa69f] focus:border-[#00684a] focus:ring-2 focus:ring-[#00684a]/10"
              {...register("password")}
            />
            {errors.password && (
              <p className="mt-1.5 text-xs text-red-600">
                {errors.password.message}
              </p>
            )}
          </div>

          {serverError && (
            <p
              role="alert"
              className="rounded-xl border border-red-100 bg-red-50 px-3 py-2.5 text-sm text-red-600"
            >
              {serverError}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-xl bg-[#00684a] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#00543c] focus:outline-none focus:ring-2 focus:ring-[#00684a]/30 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting ? "Creating account..." : "Create account"}
          </button>
        </form>

        <div className="my-6 border-t border-[#edf1ee]" />

        <p className="text-center text-sm text-[#718078]">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-[#00684a] underline-offset-4 hover:underline"
          >
            Log in
          </Link>
        </p>
      </section>
    </main>
  );
}
