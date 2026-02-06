import { useEffect, useState } from "react";
import { fetchProjects } from "../api/fetchProjects";

export function useProjects(page, limit) {
  const [rows, setRows] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let mounted = true;
    setLoading(true);

    fetchProjects(page, limit)
      .then((res) => {
        if (!mounted) return;
        setRows(res.rows);
        setTotal(res.total);
      })
      .finally(() => mounted && setLoading(false));

    return () => {
      mounted = false;
    };
  }, [page, limit]);

  return { rows, total, loading };
}
