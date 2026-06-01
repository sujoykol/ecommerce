// src/hooks/useIdleTimer.js
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { logout } from "../services/authService";
import { removeAccessToken } from "../utils/tokenHelper";
import { toast } from "react-toastify";

export const useIdleTimer = (timeoutMinutes = 30) => {
  const navigate = useNavigate();
  const [secondsLeft, setSecondsLeft] = useState(timeoutMinutes * 60);
  const timerRef = useRef(null);
  const intervalRef = useRef(null);

  const performLogout = async () => {
    try {
      localStorage.removeItem("token");
      removeAccessToken();
      await logout();
      toast.info("Session expired due to inactivity");
      navigate("/login");
    } catch (error) {
      navigate("/login");
    }
  };

  const resetTimer = () => {
    setSecondsLeft(timeoutMinutes * 60);
    if (timerRef.current) clearTimeout(timerRef.current);
    if (intervalRef.current) clearInterval(intervalRef.current);

    // Main logout timer
    timerRef.current = setTimeout(performLogout, timeoutMinutes * 60 * 1000);

    // UI Countdown interval
    intervalRef.current = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
  };

  useEffect(() => {
    const events = ["mousedown", "mousemove", "keypress", "scroll", "click"];
    resetTimer();

    events.forEach((e) => window.addEventListener(e, resetTimer));
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (intervalRef.current) clearInterval(intervalRef.current);
      events.forEach((e) => window.removeEventListener(e, resetTimer));
    };
  }, []);

  const formatTime = () => {
    const mins = Math.floor(secondsLeft / 60);
    const secs = secondsLeft % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  return formatTime();
};