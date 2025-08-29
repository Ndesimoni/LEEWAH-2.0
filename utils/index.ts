import { Camera } from "expo-camera";
import * as ImagePicker from 'expo-image-picker';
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

export async function getImageFromGallery (){
     let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images', 'videos'],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });
    if (result.canceled) {
        return null
    }
    return result.assets[0]
}

export function getMonthDay(dateStr: string): string {
  const date = new Date(dateStr);
  const month = date.toLocaleString("en-US", { month: "long" }).toLowerCase();
  const day = date.getDate();
  return `${month} ${day}`;
}

