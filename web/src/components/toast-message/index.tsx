import "react-toastify/dist/ReactToastify.css";
import React from "react";
import { toast } from "react-toastify";
import Icon from "../Icon/Icon";
import classNames from "classnames";

export const ToastMessage = ({ toastLabel, type }:{toastLabel: string; type: boolean }) => {

  return (
    <div className="w-full flex justify-between items-center gap-5" data-testid="toast-message">
      <div className="max-w-[600px] mx-auto w-full flex items-center justify-between gap-2">
        <Icon
          icon={type ? "success-page-icon" : "error-page-icon"}
          iconHeight={40}
          iconWidth={40}
        />
        <p
          className={classNames(
            "font-Roboto w-[95%] text-center lg:text-left lg:w-full lg:whitespace-nowrap text-base font-normal leading-6",
            type  ? "text-white" : "text-[#ff0000]"
          )}
        >
          {toastLabel}
        </p>
      </div>
      <button
        aria-label="Exit"
        title="Exit"
        aria-labelledby="Exit"
        onClick={() => toast.dismiss()}
        className="rounded-full p-1 cursor-pointer"
      >
        <Icon
          icon={
            type
              ? "cross-icon-toastify-success"
              : "cross-icon-toastify"
          }
          iconHeight={16}
          iconWidth={16}
        />
      </button>
    </div>
  );
};

export default ToastMessage;
