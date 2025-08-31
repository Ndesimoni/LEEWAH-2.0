import { LucideIcon } from "lucide-react-native";
import { academicSystems, accountTypes, documentVerificationStatus, documentVerificationTypes, donationCategories, languages, notificationsTypes, paymentMethods, paymentModes, paymentStates, socialSignInOptions, subscriptionModes } from "./constants";
import { Href } from "expo-router";
import { z } from "zod";
import { creditCardSchema, schoolSchema, studentFeePaymentSchema, userSchema, userVerificationObjectSchema } from "./schemas";

export type languagesT = (typeof languages)[number]
export type accountTypesT = (typeof accountTypes)[number]
export type socialSignInOptionsT = (typeof socialSignInOptions)[number]
export type paymentStatesT = (typeof paymentStates)[number];
export type paymentMethodsT = (typeof paymentMethods)[number];
export type paymentModesT = (typeof paymentModes)[number];
export type subscriptionModesT = (typeof subscriptionModes)[number];
export type academicSystemsT = (typeof academicSystems)[number];



export type mcqT = { question:string, answer:string, options:string[]}  

export type PastQuestionT = {
    id:string,
    instruction:string,
    year:number,
    price:number,
    time: number, // In minutes
    passMark:number,
    answerReview?:boolean,
    subject:string,
    questions:[mcqT, ...mcqT[]],
    paper?: number,
    level:string
}
export type QuizT = {
    id:string,
    time: number, // In minutes
    passMark:number,
    subject:string,
    questions:[mcqT, ...mcqT[]],
    level:string
}

export type navItem =  {
        icon: LucideIcon;
        title: string;
        link: Href;
      }
    | {
        icon: LucideIcon;
        title: string;
        action: VoidFunction;
        danger?: boolean;
      }

export type navSectionT = {
  title: string;
  data: navItem[];
};

export type notificationsTypesT = (typeof notificationsTypes)[number]
export type documentVerificationTypesT = (typeof documentVerificationTypes)[number]
export type documentVerificationStatusT = (typeof documentVerificationStatus)[number]


export type paymentHistoryT = {
  id:string,
  title:string,
  date:string,
  amount:number,
  fundingMode?:paymentModesT
}

export type headingParagraphsBlocksT = {heading:string, paragraphs:string[]}

type lessonPartT = {
  video:string,
  title:string,
  description:string
}|{
    title:string,
    blocks: headingParagraphsBlocksT[]
}

export type lessonT =  {
  id: string;
  subject: string;
  topic: string;
  parts:lessonPartT[],
  rating:number,
}

export type donationsCampaignT= {
  id:string,
  image:string,
  title: string,
  description:string,
  amountTargeted:number,
  amountReceived:number,
  endDate:string,
  category: (typeof donationCategories)[number],
  story:headingParagraphsBlocksT[]
}

export type notificationT = {
  time:string,
  title:string,
  message:string,
  category:string,
  id:string
}

export type tutorT = {
  id:string,
  tutorPicture:string,
  tutorName:string,
  experience:number,
  certification:string,
  subjects:string[],
  about:string,
  rating:number
}

export type userT =  z.infer<typeof userSchema>
export type userVerifactionObjectT =  z.infer<typeof userVerificationObjectSchema>
export type creditCardT= z.infer<typeof creditCardSchema>
export type schoolT = z.infer<typeof schoolSchema>
export type studentFeePaymentT = z.infer<typeof studentFeePaymentSchema>
export type paymentT= studentFeePaymentT & {amountPaid:number, frequency?:string, date:string}
