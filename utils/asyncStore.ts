import { commonAsyncStoreKeys } from "@/constants"
import AsyncStorage from "@react-native-async-storage/async-storage"

export type asyncStoreKeyT = (keyof typeof commonAsyncStoreKeys) | (string & {})

export const saveToAsyncStore = async (key:asyncStoreKeyT, data:string | Record<string, any>)=>{
    console.log("saving", data);
    
    await AsyncStorage.setItem(key, typeof data === "string" ? data : JSON.stringify(data))
}

export const getFromAsyncStore = async (key:asyncStoreKeyT, options?:{asObject?:boolean})=>{
   const res = await AsyncStorage.getItem(key)
   return !res ? res : options?.asObject ? JSON.parse(res) : res
}

export const deleteFromAsyncStore = async (key:asyncStoreKeyT)=>{
   
   await AsyncStorage.removeItem(key)
}

export const clearAsyncStore = async ()=>{
   await AsyncStorage.clear()
}