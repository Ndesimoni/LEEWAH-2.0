import { creditCardT, userT } from "@/types";

export const mockImages = {
    parentImageUrl:"https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80",
    studentImageUrl:"https://images.unsplash.com/photo-1585850728611-dd6ba5c490fc?q=80&w=386&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
}as const
export const mockUsers:Partial<userT>[] = [
    {id:"1"}
]

export let mockCreditCards: creditCardT[] = [
  {
    number: "1234234556774567",
    code: "123",
    exp: "02/26",
    type: "visa",
    isDefault: true,
  },
  {
    number: "1234230556770567",
    code: "123",
    exp: "02/26",
    type: "visa",
  },
];