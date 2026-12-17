import { useState, useEffect } from "react";

export function useAsync(asyncFn) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    Promise.resolve()
      .then(() => asyncFn())
      .then((result) => {
        if (active) {
          setData(result);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message || "Something went wrong");
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [asyncFn]);

  return { data, loading, error };
}