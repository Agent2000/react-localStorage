import { useState } from "react";

const getStorageItem = (key: string): LocalStorageReturnValue => {
  const valueStorage = localStorage.getItem(key);
  return valueStorage !== null ? JSON.parse(valueStorage) : null;
};

const setStorageItem = (key: string, value: LocalStorageSetValue): void => {
  localStorage.setItem(key, JSON.stringify(value));
};

const removeStorageItem = (key: string): void => {
  localStorage.removeItem(key);
};

export function useLocalStorage(key: string): ReturnType<UseLocalStorage> {
  const [value, setValue] = useState(() => getStorageItem(key));

  const setItem = (newValue: LocalStorageSetValue) => {
    setStorageItem(key, newValue);
    setValue(newValue);
  };

  const removeItem = () => {
    removeStorageItem(key);
    setValue("");
  };

  return [value, { setItem, removeItem }];
}
