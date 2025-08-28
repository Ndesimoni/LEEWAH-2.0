import { View, Text } from "react-native";
import React, {
  createContext,
  FC,
  PropsWithChildren,
  useContext,
  useState,
} from "react";
import { accountTypesT, languagesT, userT } from "@/types";

type appContextT = {
  language: languagesT;
  setLanguage(language: languagesT): void;
  accountType: accountTypesT;
  setAccountType(value: accountTypesT): void;
  country: string;
  setCountry(value: string): void;
  user?: userT;
  setUser(value?: userT): void;
};

const AppContext = createContext<appContextT | null>(null);

export const useAppContext = () => {
  const appContext = useContext(AppContext);
  if (!appContext) {
    throw new Error("Wrap in App Context");
  }
  return appContext;
};

const AppContextProvider: FC<PropsWithChildren> = ({ children }) => {
  const [language, setLanguage] = useState<languagesT>("english");
  const [accountType, setAccountType] = useState<accountTypesT>("parent");
  const [country, setCountry] = useState("");
  const [user, setUser] = useState<userT>();

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        accountType,
        setAccountType,
        country,
        setCountry,
        user,
        setUser,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export default AppContextProvider;
