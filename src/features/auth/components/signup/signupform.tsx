"use client";

import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGoogle, faFacebook } from "@fortawesome/free-brands-svg-icons";
import { faSpinner, faUserPlus } from "@fortawesome/free-solid-svg-icons";
import { SubmitHandler, useForm  } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { SignUpFormValues, SignUpSchema } from "../../schemas/signup.schema";
import signupAction from "../../server/signup.actions";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { AxiosError } from "axios";
import { success } from "zod";


export default function SignUpForm() {
    const router = useRouter( );



    const {setError, register, handleSubmit, formState: {errors, isSubmitting }} = useForm<SignUpFormValues>({
        defaultValues: { 
            name: "",
            email: "",
            password: "",
            rePassword: "",
            phoneNumber: "",
            terms: false,
        },
        resolver: zodResolver(SignUpSchema),
        mode: "onSubmit",
        reValidateMode: "onChange",
    });
    const onSubmit:SubmitHandler<SignUpFormValues> = async (values) => {
        try{
       const response = await signupAction(values);
         if (response.success) {
            toast.success(response.message);
            setTimeout(() => {
                router.push("/login");
            }, 2000);
        } else {
            if (response ?.errors) {
                Object.keys(response.errors).forEach((key) => {
                    setError(key as keyof SignUpFormValues, {message: response.errors[key]});
                })
         }
        }
        }catch (error) {
            if(error instanceof AxiosError) {
                const errorMessage = error.response?.data?.message;
                if (errorMessage === "Email already exists") {
                    return{
                        success: false,
                        message: "Email already exists. Please use a different email or log in to your account.",
                        errors:{
                            email: "Email already exists",
                        }
                    };
                    }
            }
            return{
                success: false,
                message: "An error occurred during signup. Please try again later.",
            }
        }
};
     
  return (
    <div className="container">
      <div className="form rounded-lg shadow-lg p-8 bg-white mx-auto space-y-10">
        
        <div className="formhead">
          <h2 className="text-2xl font-bold mb-4 text-center">
            Create Your Account
          </h2>
          <p className="text-gray-700 text-center">
            Start your fresh journey with us today
          </p>
        </div>

        <div className="buttons flex gap-2">
          <button className="w-full border-gray-200 border hover:bg-gray-100 text-gray-800 font-semibold py-3 px-4 rounded-lg flex items-center justify-center gap-2">
            <FontAwesomeIcon icon={faGoogle} className="text-red-600" />
            <p>Google</p>
          </button>

          <button className="w-full border-gray-200 border hover:bg-gray-100 text-gray-800 font-semibold py-3 px-4 rounded-lg flex items-center justify-center gap-2">
            <FontAwesomeIcon icon={faFacebook} className="text-blue-700" />
            <p>Facebook</p>
          </button>
        </div>

        <div className="relative text-gray-500 w-full h-0.5 bg-gray-200">
            <span className="absolute left-1/2 top-1/2 -translate-1/2 bg-white px-4">or</span>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
          <div>
            <label htmlFor="name" className="block text-gray-700 font-medium mb-2">
              Name*
            </label>
            <input
              type="text"
              id="name"
              className="w-full border-gray-300 border rounded-lg px-3 py-3 focus:outline-none focus:ring-1 focus:ring-emerald-600"
              placeholder="Ali"
              {...register("name", { required: true })}
            />
            {errors.name && <p className="text-red-500 text-sm mt-0.5">*{errors.name.message}</p>}

          </div>

          <div>
            <label htmlFor="email" className="block text-gray-700 font-medium mb-2">
              Email*
            </label>
            <input
              type="email"
              id="email"
              className="w-full border-gray-300 border rounded-lg px-3 py-3 focus:outline-none focus:ring-1 focus:ring-emerald-600"
              placeholder="ali@example.com"
              {...register("email", { required: true })}
            />
            {errors.email && <p className="text-red-500 text-sm mt-0.5">*{errors.email.message}</p>}
          </div>

          <div>
            <label htmlFor="password" className="block text-gray-700 font-medium mb-2">
              Password*
            </label>
            <input
              type="password"
              id="password"
              className="w-full border-gray-300 border rounded-lg px-3 py-3 focus:outline-none focus:ring-1 focus:ring-emerald-600"
              placeholder="Create a strong password"
              {...register("password", { required: true })}
            />
            
            <div className="pass-strength flex gap-2 items-center">
                <div className="bar w-100 h-1 bg-gray-200 mt-3 rounded-xl overflow-hidden">
                    <div className="progress-bar w-1/4 bg-red-600 h-full"></div>
                </div>
                <span className="text-sm mt-2">Weak</span>
            </div>
            {errors.password ? (
            <p className="text-red-500 text-sm mt-0.5">*{errors.password.message}</p>
            ) : (   
            <p className="text-[11px] text-gray-500 mt-0.5">Must be at least 8 characters with numbers and symbols</p>
            )}
        
          </div>

          <div>
            <label htmlFor="rePassword" className="block text-gray-700 font-medium mb-2">
              Confirm Password*
            </label>
            <input
              type="password"
              id="rePassword"
              className="w-full border-gray-300 border rounded-lg px-3 py-3 focus:outline-none focus:ring-1 focus:ring-emerald-600"
              placeholder="Confirm your password"
              {...register("rePassword", { required: true })}
            />
            {errors.rePassword && <p className="text-red-500 text-sm mt-0.5">*{errors.rePassword.message}</p>}
          </div>

          <div>
            <label htmlFor="phonenumber" className="block text-gray-700 font-medium mb-2">
              Phone Number*
            </label>
            <input
              type="tel"
              id="phonenumber"
              className="w-full border-gray-300 border rounded-lg px-3 py-3 focus:outline-none focus:ring-1 focus:ring-emerald-600"
              placeholder="+1 234 567 8900"
              {...register("phoneNumber", { required: true })}
            />
            {errors.phoneNumber && <p className="text-red-500 text-sm mt-0.5">*{errors.phoneNumber.message}</p>}
          </div>

          <div className="terms flex items-start gap-2">
            <input type="checkbox" id="terms" className="mt-1" {...register("terms", { required: true })} />
            <label htmlFor="terms" className="text-gray-700 text-sm">
              I agree to the{" "}
              <Link href="/terms" className="text-green-600 hover:underline">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link href="/privacy" className="text-green-600 hover:underline">
                Privacy Policy
              </Link>
            </label>
          </div>
          {errors.terms && <p className="text-red-500 text-sm mt-0.5">*Please agree to the terms and conditions</p>}

          <div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-green-600 hover:bg-emerald-800 cursor-pointer disabled::cursor-not-allowed text-white font-semibold py-3 px-4 rounded-lg gap-2 flex items-center justify-center"
            >
              {isSubmitting ? <>
              <FontAwesomeIcon icon={faSpinner} spin className="me-2" />
              <span>Creating an account...</span>
              </>: <> <FontAwesomeIcon icon={faUserPlus} className="text-white" />
              Create My Account</>}
            </button>
          </div>

          <div className="divider">
            <hr className="border-gray-200" />
          </div>
        </form>

        <p className="text-center text-gray-600">
          Already have an account?{" "}
          <Link href="/login" className="text-green-600 hover:underline">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
