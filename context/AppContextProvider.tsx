import { View, Text } from "react-native";
import React, {
  createContext,
  FC,
  PropsWithChildren,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { accountTypesT, languagesT, userT } from "@/types";
import { commonAsyncStoreKeys } from "@/constants";
import { asyncStoreKeyT, getFromAsyncStore } from "@/utils/asyncStore";

type appContextT = {
  language: languagesT;
  setLanguage(language: languagesT): void;
  accountType: accountTypesT;
  setAccountType(value: accountTypesT): void;
  country: string;
  setCountry(value: string): void;
  user?: userT;
  setUser(value?: userT): void;
  balance: number;
  setBalance(value: number): void;
  commonAsyncStoreValues: Partial<
    Record<asyncStoreKeyT, string | Record<string, any>>
  >;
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
  const [balance, setBalance] = useState(1200);
  const commonAsyncStoreValues = useRef<appContextT["commonAsyncStoreValues"]>(
    {}
  );

  useEffect(() => {
    getFromAsyncStore("onboardedAt").then((res) => {
      commonAsyncStoreValues.current.onboardedAt = res;
    });
    getFromAsyncStore("startedKYC").then((res) => {
      commonAsyncStoreValues.current.startedKYC = res;
    });
    getFromAsyncStore("watchedGetStartedVideo").then((res) => {
      commonAsyncStoreValues.current.watchedGetStartedVideo = res;
    });
  }, []);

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
        commonAsyncStoreValues: commonAsyncStoreValues.current,
        balance,
        setBalance,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export default AppContextProvider;
