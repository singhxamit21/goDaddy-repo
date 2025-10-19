import { useEffect, useState } from "react";
import { FAILED_FETCH_DATA } from "../components/common/constants";

export default function useApi(apiFn, onSuccess, onError, ...params) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);

    apiFn(...params)
      .then((res) => {
        if (!active) return;
        setLoading(false);
        if (onSuccess) onSuccess(res);
      })
      .catch((err) => {
        if (!active) return;
        setLoading(false);
        if (onError) onError(err?.message || FAILED_FETCH_DATA);
      });

    return () => { active = false; };
  }, [apiFn, onSuccess, onError, ...params]);

  return loading;
}
