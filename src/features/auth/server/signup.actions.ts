
'use server'
import axios, { AxiosRequestConfig } from "axios";
import { error } from "console";
import { SignUpFormValues, SignUpSchema  } from "../schemas/signup.schema";

export default async function signupAction(values: SignUpFormValues) {
    const validationResult = SignUpSchema.safeParse(values);
    if (!validationResult.success) {
        const errors: Record<string, string> = {};
        if(validationResult.error) {
            validationResult.error.issues.forEach((issue) => {
                
                    const fieldName = issue.path[0] as string;
                    const errorMessage = issue.message;
                if (!errors[fieldName]) {
                    errors[fieldName] = errorMessage;
                }
            });
}
    return { 
        success: false, 
        message: "Validation errors",
        errors, 
    };
}

 const{terms, ...requestBody} = values;
    try {
        const options:AxiosRequestConfig = {
            method: "POST",
            url: 'https://ecommerce.routemisr.com/api/v1/auth/signup',
            data: requestBody,
        };

        const {data} = await axios.request(options);
        if (data.message ==='success') {
            return {
                success: true,
                message: "Account created successfully",
                data
            };
        }
        return {
            success: false,
            message: data.message || "Something went wrong",
        }
}catch (error){
    console.error("Signup error:", error);
    return {
        success: false,
        message: "An error occurred during signup. Please try again later.",
    };

}
}