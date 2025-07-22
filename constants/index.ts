import MTNmomo from "@/assets/images/mtn-momo.svg";
import OrangeMoney from "@/assets/images/orange-money.svg";
import CreditCard from "@/assets/images/mastercard.svg";

export const languages = ["english", "french"] as const
export const accountTypes =["parent" , "student"] as const
export const socialSignInOptions =["google" , "apple"] as const
export const paymentStates = ["due", "upcoming", "completed"] as const;
export const subscriptionModes = ["One time", "Installment"] as const;
export const currency = "FCFA"
export const paymentMethods = ["MTN MoMo", "Orange Mobile Money", "Credit Card"] as const
export const paymentOptionsDetails:{name:(typeof paymentMethods)[number],
    description:string
    icon: any}[] = [
    {
    name:"MTN MoMo",
    description:"Pay with your MoMo number",
    icon: MTNmomo,
    },
    {
    name:"Orange Mobile Money",
    description:"Pay with Orange Mobile Money",
    icon: OrangeMoney,
    },
    {
    name:"Credit Card",
    description:"Pay with Credit Card",
    icon: CreditCard,
    },
]
export const academicSystems = ["english", "french"] as const