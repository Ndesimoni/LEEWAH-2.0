import { creditCardT, paymentT, schoolT, studentFeePaymentT, userT } from "@/types";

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

// ...existing code...

export const mockSchools: schoolT[] = [
  {
    id: "cm-lycee-bonamoussadi",
    name: "Lycée de Bonamoussadi",
    region: "Littoral",
    category: "Secondary school",
    location: "Douala, Bonamoussadi",
    rating: 4.2,
    about: "A renowned government secondary school in Douala, offering quality education and a variety of extracurricular activities.",
    image: "https://images.unsplash.com/photo-1503676382389-4809596d5290?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1503676382389-4809596d5290?auto=format&fit=crop&w=800&q=80"
    ],
    tags: ["government", "urban", "bilingual"],
    grades: [
      {
        name: "Form 1",
        semisters: [
          {
            name: "First Term",
            fees: [
              { purpose: "Tuition", amount: 25000 },
              { purpose: "PTA", amount: 5000 }
            ],
            latestPaymentDate: "2025-09-30"
          },
          {
            name: "Second Term",
            fees: [
              { purpose: "Tuition", amount: 25000 }
            ],
            latestPaymentDate: "2026-01-15"
          },
          {
            name: "Third Term",
            fees: [
              { purpose: "Tuition", amount: 25000 },
              { purpose: "Exam Fee", amount: 3000 }
            ],
            latestPaymentDate: "2026-04-10"
          }
        ]
      }
    ]
  },
  {
    id: "cm-pc-bamenda",
    name: "Presbyterian Comprehensive Secondary School Bamenda",
    region: "North West",
    category: "Secondary School",
    location: "Bamenda, Nkwen",
    rating: 4.5,
    about: "A leading mission school in Bamenda, known for academic excellence and discipline.",
    image: "https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=800&q=80"
    ],
    tags: ["mission", "boarding", "science"],
    grades: [
      {
        name: "Form 5",
        semisters: [
          {
            name: "First Term",
            fees: [
              { purpose: "Tuition", amount: 40000 },
              { purpose: "Boarding", amount: 30000 }
            ],
            latestPaymentDate: "2025-06-15"
          },
          {
            name: "Second Term",
            fees: [
              { purpose: "Tuition", amount: 40000 }
            ],
            latestPaymentDate: "2026-01-10"
          },
          {
            name: "Third Term",
            fees: [
              { purpose: "Tuition", amount: 40000 },
              { purpose: "Exam Fee", amount: 5000 }
            ],
            latestPaymentDate: "2026-04-05"
          }
        ]
      }
    ]
  },
  {
    id: "cm-sacred-heart",
    name: "Sacred Heart College",
    region: "North West",
    category: "Secondary school",
    location: "Bamenda, Mankon",
    rating: 4.8,
    about: "A prestigious Catholic boys' boarding school in Bamenda, famous for its discipline and academic performance.",
    image: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80"
    ],
    tags: ["catholic", "boarding", "boys"],
    grades: [
      {
        name: "Upper Sixth",
        semisters: [
          {
            name: "First Term",
            fees: [
              { purpose: "Tuition", amount: 60000 },
              { purpose: "Boarding", amount: 35000 }
            ],
            latestPaymentDate: "2025-09-20"
          },
          {
            name: "Second Term",
            fees: [
              { purpose: "Tuition", amount: 60000 }
            ],
            latestPaymentDate: "2026-01-12"
          },
          {
            name: "Third Term",
            fees: [
              { purpose: "Tuition", amount: 60000 },
              { purpose: "Exam Fee", amount: 7000 }
            ],
            latestPaymentDate: "2026-04-08"
          }
        ]
      }
    ]
  }
];

export const mockPayments: paymentT[] = [
 
];