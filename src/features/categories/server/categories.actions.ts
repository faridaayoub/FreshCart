'use server'
import axios from "axios";

import { AxiosRequestConfig } from "axios"
import { CategoriesResponse } from "../types/categories.types";
import { ProductsResponse } from "@/features/products/types/products.types";

export async function getAllCategories():Promise<CategoriesResponse> {
    try{
        const options: AxiosRequestConfig = {
            url:`https://ecommerce.routemisr.com/api/v1/categories`,
            method: 'GET'
        }

        const {data} = await axios.request(options);
        return data;
    }catch(error){
        throw(error)
    }
    
}


