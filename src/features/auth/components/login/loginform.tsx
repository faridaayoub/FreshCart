"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGoogle, faFacebook } from "@fortawesome/free-brands-svg-icons";
import { faSpinner, faRightToBracket } from "@fortawesome/free-solid-svg-icons";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import { setToken } from "../../server/auth.actions";
import loginAction from "../../server/login.actions";
import { LoginFormValues, LoginSchema } from "../../schemas/login.schema";
import { setAuthinfo } from "../../store/auth.slice";
import { useDispatch } from "react-redux";

export default function LoginForm() {
  const router = useRouter();
  const dispatch = useDispatch();

  const {register,handleSubmit, setError, formState: {errors, isSubmitting }} = useForm<LoginFormValues>({
    defaultValues: {
        email: "",
        password: "",   
        rememberMe: false,
    },

    resolver: zodResolver(LoginSchema),
    mode: "onSubmit",
    reValidateMode: "onChange",
  })

  const onSubmit: SubmitHandler<LoginFormValues> = async (values) => {
    try {
        const response = await loginAction(values);
        if (response.success) {
          await setToken(response.data.token, values.rememberMe);
          dispatch(
            setAuthinfo({
            isAuthenticated: true,
            userInfo:{...response.data.user}
          }))

            toast.success(response?.message);
            setTimeout(() => {
                router.push("/");
            }, 1000);
        } else {
            if (response?.errors) {
                Object.keys(response.errors).forEach((key) => {
                    setError(key as keyof LoginFormValues, {message:response.errors[key]})
                })
            }
        } 
  }catch (error) {}
}


  return (
    <div className="container">
      <div className="form rounded-lg shadow-lg p-8 bg-white mx-auto space-y-10">
        <div className="formhead">
          <h2 className="text-2xl font-bold mb-4 text-center">Welcome Back!</h2>
          <p className="text-gray-700 text-center">
            Sign in to continue your fresh shopping experience
          </p>
        </div>

        <div className="buttons">
          <button className="w-full border-gray-200 border hover:bg-gray-100 text-gray-800 font-semibold py-3 px-4 rounded-lg flex items-center justify-center gap-2">
            <FontAwesomeIcon icon={faGoogle} className="text-red-600" />
            <p>Continue with Google</p>
          </button>

          <button className="w-full border-gray-200 border hover:bg-gray-100 text-gray-800 font-semibold py-3 px-4 rounded-lg flex items-center justify-center gap-2 mt-2">
            <FontAwesomeIcon icon={faFacebook} className="text-blue-700" />
            <p>Continue with Facebook</p>
          </button>
        </div>

        <div className="relative text-gray-400 w-full h-0.5 bg-gray-200">
          <span className="absolute left-1/2 top-1/2 -translate-1/2 bg-white px-4 text-md">
            OR CONTINUE WITH EMAIL
          </span>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-gray-700 font-medium mb-2">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              className="w-full border-gray-300 border rounded-lg px-3 py-3 focus:outline-none focus:ring-1 focus:ring-emerald-600"
              placeholder="Enter your email"
              {...register("email", { required: true })}
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-0.5">*{errors.email.message}</p>
            )}
          </div>

          {/* Password + Forgot */}
          <div>
            <div className="flex items-center justify-between">
              <label htmlFor="password" className="block text-gray-700 font-medium mb-2">
                Password
              </label>
              <Link href="/forgot-password" className="text-emerald-600 hover:underline text-sm">
                Forgot Password?
              </Link>
            </div>

            <input
              type="password"
              id="password"
              className="w-full border-gray-300 border rounded-lg px-3 py-3 focus:outline-none focus:ring-1 focus:ring-emerald-600"
              placeholder="Enter your password"
              {...register("password", { required: true })}
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-0.5">*{errors.password.message}</p>
            )}
          </div>

          {/* Keep me signed in */}
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="rememberMe"
              className="mt-0.5"
              {...register("rememberMe")}
            />
            <label htmlFor="rememberMe  " className="text-gray-700 text-sm">
              Keep me signed in
            </label>
          </div>

          {/* Submit */}
          <div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-green-600 hover:bg-emerald-800 cursor-pointer disabled::cursor-not-allowed text-white font-semibold py-3 px-4 rounded-lg gap-2 flex items-center justify-center"
            >
              {isSubmitting ? (
                <>
                  <FontAwesomeIcon icon={faSpinner} spin className="me-2" />
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  Sign In
                </>
              )}
            </button>
          </div>

          <div className="divider">
            <hr className="border-gray-200" />
          </div>
        </form>

        <p className="text-center text-gray-600">
          New to FreshCart?{" "}
          <Link href="/signup" className="text-green-600 hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
