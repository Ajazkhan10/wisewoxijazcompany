import { Bounce, toast } from "react-toastify";
import React from "react";
import ToastMessage from "../components/toast-message";


export const hideBodyScroll = () => {
  if (typeof window !== "undefined") {
    document.getElementsByTagName("body")[0].style.overflow = "hidden";
  }
};

export const showBodyScroll = () => {
  if (typeof window !== "undefined") {
    document.getElementsByTagName("body")[0].style.overflow = "auto";
  }
};


export const ToastSuccess = (message: string) => {
  setTimeout(toast.dismiss, 10000);
  return toast(<ToastMessage toastLabel={message} type={true} />, {
    position: "bottom-center",
    hideProgressBar: false,
    closeButton: false,
  });
};

export const ToastError = (message: string) => {
  setTimeout(toast.dismiss, 10000);
  return toast(<ToastMessage toastLabel={message} type={false} />, {
    position: "bottom-center",
    hideProgressBar: false,
    closeButton: false,
  });
};


export const ToastWarning = (message: string) =>
    toast.warning(message, {
      position: "bottom-center",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
      transition: Bounce,
    });



    export const slugify = (text: string): string =>
      text
        .toString()
        .toLowerCase()
        .trim()
        .replace(/[%20_]+/g, "-")        // replace %20 or _ with dash
        .replace(/\s+/g, "-")            // replace spaces with dash
        .replace(/[^\w\-]+/g, "")        // remove non-word characters
        .replace(/\-\-+/g, "-");         // replace multiple dashes with single dash




export function formatDateToDDMMYYYY(dateString?: string): string {
  if (!dateString) return "";
  
  // Parse the ISO date string
  const date = new Date(dateString);
  
  // Get the date parts directly (not using UTC to preserve the displayed date)
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  
  return `${day}.${month}.${year}`;
}

export function parseDDMMYYYYToISO(dateStr: string): string | null {
  const [day, month, year] = dateStr.split(".");
  if (!day || !month || !year) return null;
  
  // Use Date.UTC to create a date at noon UTC on the specified day
  // This avoids timezone issues that might shift the date
  const utcDate = new Date(Date.UTC(
    parseInt(year, 10),
    parseInt(month, 10) - 1,  // Month is 0-indexed
    parseInt(day, 10),
    12, 0, 0  // Set to noon UTC
  ));
  
  return utcDate.toISOString();
}


  export const formatTime = (hourFloat: number) => {
    const hour = Math.floor(hourFloat);
    const minute = Math.round((hourFloat - hour) * 60);
    const period = hour >= 12 ? "PM" : "AM";
    const hour12 = hour % 12 || 12;
    return `${hour12.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")} ${period}`;
  };

  export const formatWithOrdinal = (date: Date) => {
  const day = date.getDate();
  const month = date.toLocaleString("default", { month: "long" });
  const getOrdinal = (n: number) => {
    if (n > 3 && n < 21) return "th";
    switch (n % 10) {
      case 1:
        return "st";
      case 2:
        return "nd";
      case 3:
        return "rd";
      default:
        return "th";
    }
  };

  return `${month} ${day}${getOrdinal(day)}`;
};