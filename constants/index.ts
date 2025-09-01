import MTNmomo from "@/assets/images/mtn-momo.svg";
import OrangeMoney from "@/assets/images/orange-money.svg";
import CreditCard from "@/assets/images/mastercard.svg";
import { navSectionT } from "@/types";
import { BadgeCheck, BellDot, Copy, FileQuestionMark, FileText, GraduationCap, Languages, Layers, LockKeyhole, LogOut, MessageCircleHeart, Shield, Trash2, Users, WalletCards } from "lucide-react-native";

export const languages = ["english", "french"] as const
export const accountTypes =["parent" , "student"] as const
export const socialSignInOptions =["google" , "apple"] as const
export const paymentStates = ["due", "upcoming", "completed"] as const;
export const subscriptionModes = ["One time", "Installment"] as const;
export const currency = "FCFA"
export const paymentMethods = ["MTN MoMo", "Orange Mobile Money", "Credit Card"] as const
export const paymentModes = ["momo", "card"] as const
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

export const childNavMenu: navSectionT[] = [
  {
    title: "Account",
    data: [
      { icon: LockKeyhole, title: "Security", link: "/stacks/security/change-password" },
      { icon: Shield, title: "Privacy", link: "/privacy" },
    ],
  },
  {
    title: "Student Progress",
    data: [
      { icon: GraduationCap , title: "Academic Progress", link: "/stacks/students/academic-progress" },
      { icon: WalletCards, title: "Library", link: "/stacks/library" },
    ],
  },
  {
    title: "Help & Support",
    data: [
      { icon: FileText , title: "About Leewah", link: "/about" },
      { icon: Copy, title: "Terms & Conditions", link: "/termsandconditions" },
      { icon: MessageCircleHeart, title: "Contact Support", link: "/stacks/support" },
      { icon: FileQuestionMark, title: "FAQs", link: "/stacks/support/faqs" },
    ],
  },
  {
    title: "Settings",
    data: [
      { icon: Languages , title: "Language", link: "/stacks/language?back=true" },
      { icon: BadgeCheck, title: "KYC Verification", link: "/stacks/security/kyc-list" },
      { icon: BellDot, title: "Notification", link: "/stacks/notifications/settings" },
      { icon: Layers, title: "Back Up", link: "/tabs/account" },
      { icon: LogOut, title: "Logout", action: ()=>{} },
      { icon: Trash2, title: "Delete account", action: ()=>{}, danger:true },
    ],
  },
] as const;

export const parentNavMenu = childNavMenu.map(item=>{
    if (item.title.toLowerCase() === "account") {
        item = {...item, data:[{
            icon:Users,
            title:"Children",
            link:"/stacks/students"
        }, ...item.data]}
    }
    else if (item.title.toLowerCase() === "student progress") {
        item = {...item, data:[item.data[0]]}
    }
    return item
})
export const notificationsTypes = [
  "unusual activity",
  "new sign in",
  "news",
  "new features",
] as const;

export const demoProfileImage = "https://images.unsplash.com/photo-1585850728611-dd6ba5c490fc?q=80&w=386&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
export const isParent = true;
export const documentVerificationTypes = ["National ID", "Passport", "Driver's License"] as const
export const documentVerificationStatus = ["pending", "verified","failed"] as const
export const donationCategories = ["urgent", "school", "project", "student"] as const

export const schoolCategories = ["nursery school","primary school","secondary school"] as const
export const regions= ["north west", "south west", "center", "littoral"] as const
export const grades= ["grade one", "grade two", "grade three", "ordinary level", "advanced level"] as const

export const commonAsyncStoreKeys = {onboardedAt:"onboardedAt", startedKYC:"startedKYC", watchedGetStartedVideo:"watchedGetStartedVideo" } as const

export const creditCardTypes = ["visa","mastercard"] as const
