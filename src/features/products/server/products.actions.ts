'use server'
import axios from "axios";

import { AxiosRequestConfig } from "axios"
import { ProductsResponse, SingleProductResponse  } from "../types/products.types";

export async function getProducts():Promise<ProductsResponse > {
    try{
        const options: AxiosRequestConfig = {
            url:`https://ecommerce.routemisr.com/api/v1/products`,
            method: 'GET'
        }

        const {data} = await axios.request(options);
        return data;
    }catch(error){
        throw(error)
    }
    
}

export async function getProductbyId({id}:{id:string}):Promise<SingleProductResponse > {
    try{
        const options: AxiosRequestConfig ={
            url:`https://ecommerce.routemisr.com/api/v1/products/${id}`,
            method: `GET`
        }

        console.log(options);
        
        const { data } = await axios.request(options);
        console.log(data)
        return data;
    }catch(error){
        throw(error)
    }
}



export async function getProductsByCategory({ categoryId }: { categoryId: string }) {
  try {
    const options: AxiosRequestConfig = {
      url: `https://ecommerce.routemisr.com/api/v1/products?category=${categoryId}`,
      method: "GET",
    };

    const { data } = await axios.request(options);
    return data;
  } catch (error) {
    throw error;
  }
}

export async function getProductsByBrand({ brandId }: { brandId: string }) {
  try {
    const options: AxiosRequestConfig = {
      url: `https://ecommerce.routemisr.com/api/v1/products?brand=${brandId}`,
      method: "GET",
    };

    const { data } = await axios.request(options);
    return data; // { results, data: [...] }
  } catch (error) {
    throw error;
  }
}
