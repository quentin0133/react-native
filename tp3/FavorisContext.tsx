import { createContext, useContext, useEffect, useState, PropsWithChildren } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { FavorisContextType } from "./FavorisContextType";

export const FavorisContext = createContext<FavorisContextType | undefined>(undefined);

export const FavorisProvider = ({ children }: PropsWithChildren) => {
  const [favoris, setFavoris] = useState<number[]>([]);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  const toggleFavori = (id: number) => {
    if (favoris.includes(id)) {
      setFavoris(favoris.filter((idR) => idR !== id));
    } else {
      setFavoris([...favoris, id]);
    }
  };

  const getFavorisSaved = async () => {
    const favorisJson = await AsyncStorage.getItem("favoris");
    if (favorisJson !== null) {
      const favorisData = JSON.parse(favorisJson) as number[];
      if (favorisData) {
        setFavoris(favorisData);
      }
    }
    setIsLoaded(true)
  }

  useEffect(() => {
    getFavorisSaved();
  }, []);

  useEffect(() => {
    if (!isLoaded) return;
    AsyncStorage.setItem('favoris', JSON.stringify(favoris))
  }, [favoris, isLoaded])

  return (
    <FavorisContext.Provider value={{ favoris, toggleFavori }}>
      {children}
    </FavorisContext.Provider>
  );
};

export const useFavoris = (): FavorisContextType => {
  const context = useContext(FavorisContext);
  if (!context) {
    throw new Error("useFavoris doit être utilisé à l'intérieur d'un FavorisProvider");
  }
  return context;
};
