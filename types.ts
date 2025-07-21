import { accountTypes, languages, paymentMethods, paymentStates, socialSignInOptions, subscriptionModes } from "./constants";

export type languagesT = (typeof languages)[number]
export type accountTypesT = (typeof accountTypes)[number]
export type socialSignInOptionsT = (typeof socialSignInOptions)[number]
export type paymentStatesT = (typeof paymentStates)[number];
export type paymentMethodsT = (typeof paymentMethods)[number];
export type subscriptionModesT = (typeof subscriptionModes)[number];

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