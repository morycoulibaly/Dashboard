import { useCallback, useEffect, useState } from "react";

export function useRemoteResource({ loader, interval, initialData = null, initialMessage = "Connexion…" }) {
  const [data, setData] = useState(initialData);
  const [message, setMessage] = useState(initialMessage);

  const reload = useCallback(async () => {
    try {
      const result = await loader();
      setData(result);
      setMessage("Connecté · mis à jour à l’instant");
      return result;
    } catch {
      setMessage("Service indisponible");
      return null;
    }
  }, [loader]);

  useEffect(() => {
    const initialLoad = window.setTimeout(reload, 0);
    const timer = window.setInterval(reload, interval);
    return () => {
      window.clearTimeout(initialLoad);
      window.clearInterval(timer);
    };
  }, [reload, interval]);

  return { data, message, reload };
}
