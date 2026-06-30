import { useEffect, useState } from "react";
import { fetchNotifications } from "../api/notifications";

export function useNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const PAGE_SIZE = 10;

  useEffect(() => {
    const loadNotifications = async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await fetchNotifications();

        setNotifications(data.notifications ?? []);
      } catch (err) {
        console.error(err);
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    loadNotifications();
  }, []);

  const totalPages = Math.ceil(notifications.length / PAGE_SIZE);

  return {
    notifications,
    totalPages,
    loading,
    error,
  };
}