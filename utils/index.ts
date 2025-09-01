import { mockSchools } from "@/constants/mockedData";
import { studentFeePaymentT } from "@/types";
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

export const getStudentFeeTotal = (paymentKeys:Omit<studentFeePaymentT, "studentId">) =>{
     const semister = mockSchools
        .find((item) => item.id === paymentKeys.school)
        ?.grades.find((item) => item.name === paymentKeys.grade)
        ?.semisters.find((item) => item.name === paymentKeys.semister);
    
      const total = semister?.fees.reduce((a, item) => a + item.amount, 0);

      return { semister, total}
}

export function getMonthsAndDaysInYear(year: number) {
    const months = Array.from({ length: 12 }, (_, i) => {
        const date = new Date(year, i, 1);
        const monthName = date.toLocaleString("en-US", { month: "long" }).toLowerCase();
        const daysInMonth = new Date(year, i + 1, 0).getDate();
        const days = Array.from({ length: daysInMonth }, (_, d) => d + 1);
        return { month: monthName, days };
    });
    return months;
}