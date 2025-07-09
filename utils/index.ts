import { Camera } from "expo-camera";

export function handleSubmitErrorHandler(e:any) {
    console.log(e);
}

export async function fakeRequest(){
    const promise = new Promise((resolve)=>{
        setTimeout(() => {   
            resolve(true)
        }, 2000);
    })
    await promise
}

export async function grantCameraPermission(){
   let granted =  !Camera.getCameraPermissionsAsync()
    if (!granted) {
        await Camera.requestCameraPermissionsAsync()
   }
}