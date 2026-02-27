'use server'
import axios from "axios";
import { Axios, AxiosRequestConfig } from "axios";
import { LoginFormValues, LoginSchema } from "../schemas/login.schema";
import { AxiosError } from "axios";
import { success } from "zod";


export default async function loginAction(values: LoginFormValues) {
  const validationResult = LoginSchema.safeParse(values);

  if (!validationResult.success) {
    const errors: Record<string, string> = {};

    validationResult.error.issues.forEach((issue) => {
      const key = issue.path[0] as string;
      const message = issue.message;

      if (!errors[key]) {
        errors[key] = message;
      }
    })
    return {
      success: false,
      message: 'validation errors',
      errors
    };
  }

  try{

    const {rememberMe, ...requestData} = values;

    const options:AxiosRequestConfig = {
      method: "POST",
      url:  "https://ecommerce.routemisr.com/api/v1/auth/signin",
      data: requestData
    }

    const {data} = await axios.request(options);

    if(data.message === "success"){
      return {
        success: true,
        message: "Login successful",
        data
      }
    }
    
    return {
      success: false,
      message: "login failed"
    }


  } catch (error) {
    if (error instanceof AxiosError) {
      const errorMessage = error.response?.data.message;
      if (errorMessage === "Incorrect email or password") {
        return{
          success: false,
          message: "wrong credentials",
          errors: {
            password: "Incorrect email or password"
          }
        }
      }
    }
    return {
      success: false,
      message: "login failed"
    }

  }
}
