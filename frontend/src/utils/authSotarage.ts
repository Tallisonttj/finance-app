const TOKEN_KEY = "tokenbackend";
const ID_KEY = "idbackend";
export const getLocaleStorage = () => {
  let token: string | null = "";
  let id: string | null = "";

  if (typeof window !== "undefined") {
    if (TOKEN_KEY !== null) {
      token = localStorage.getItem(TOKEN_KEY);
      id = localStorage.getItem(ID_KEY);
      return { token, id };
    } else {
      token = localStorage.getItem("");
      id = localStorage.getItem("");
    }
  }
  return { token, id };
};

export const setStorage = (t:string, i:string) => {
localStorage.setItem(TOKEN_KEY, t);
localStorage.setItem(ID_KEY, i);
};
export const clearStorage = () => {
localStorage.removeItem(TOKEN_KEY);
localStorage.removeItem(ID_KEY);
};