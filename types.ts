import { LucideIcon } from "lucide-react-native";
import { academicSystems, accountTypes, documentVerificationStatus, documentVerificationTypes, languages, notificationsTypes, paymentMethods, paymentModes, paymentStates, socialSignInOptions, subscriptionModes } from "./constants";
import { Href } from "expo-router";

export type languagesT = (typeof languages)[number]
export type accountTypesT = (typeof accountTypes)[number]
export type socialSignInOptionsT = (typeof socialSignInOptions)[number]
export type paymentStatesT = (typeof paymentStates)[number];
export type paymentMethodsT = (typeof paymentMethods)[number];
export type paymentModesT = (typeof paymentModes)[number];
export type subscriptionModesT = (typeof subscriptionModes)[number];
export type academicSystemsT = (typeof academicSystems)[number];

export type schoolT = {
  id: string;
  image: string;
  name: string;
  location: string;
  rating: number;
  about: string;
  gallery: string[];
  tags: string[];
};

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
export type creditCardT= {
  number: string;
  exp: `${string}/${string}`;
  code: string;
  isDefault?: boolean;
  type: "visa" | "mastercard";
};

export type paymentHistoryT = {
  id:string,
  title:string,
  date:string,
  amount:number,
  fundingMode?:paymentModesT
}

type lessonPartT = {
  video:string,
  title:string,
  description:string
}|{
    title:string,
    blocks:{heading:string, paragraphs:string[]}[]
}

export type lessonT =  {
  id: string;
  subject: string;
  topic: string;
  parts:lessonPartT[],
  rating:number,
}