import { useEffect, useState } from "react";
import { readStorage, writeStorage } from "../lib/storage";

export function useLocalCollection(key, initialValue) {
  const [items, setItems] = useState(() => readStorage(key, initialValue));

  useEffect(() => writeStorage(key, items), [key, items]);

  return [items, setItems];
}
