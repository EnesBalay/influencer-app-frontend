"use client";

import * as React from "react";
import { toast } from "@/components/ui/toast";
import * as AlertToast from "@/components/ui/toast-alert";
import { ToasterProps } from "sonner";

type ToastStatus = 'success' | 'error' | 'warning' | 'information' | 'feature';

interface ShowToastOptions {
  message: string;
  status?: ToastStatus;
  dismissable?: boolean;
  duration?: number;
}

interface UseToastReturn {
  showToast: (options: ShowToastOptions) => void;
}

export const useToast = (): UseToastReturn => {
  const showToast = React.useCallback(
    ({ message, status = "information", dismissable = true, duration = 4000 }: ShowToastOptions) => {
      const opts = { duration,position: 'top-center' } as ToasterProps;

      switch (status) {
        case "success":
          // Render our AlertToast via the toast.custom API to match ToastDemo usage
          toast.custom((t) =>
            React.createElement(AlertToast.Root, {
              t,
              status: "success",
              message,
              dismissable,
              className: "w-auto max-w-sm",
            }),
          opts);
          break;
        case "error":
          // Use a custom alert toast for errors as well
          toast.custom((t) =>
            React.createElement(AlertToast.Root, {
              t,
              status: "error",
              message,
              dismissable,
              className: "w-auto max-w-sm"
            }),
          opts);
          break;
        case "warning":
          toast.custom((t) =>
            React.createElement(AlertToast.Root, {
              t,
              status: "warning",
              message,
              dismissable,
              className: "w-auto max-w-sm"
            }),
          opts);
          break;
        case "feature":
          // Fallback to standard toast for other types
          toast.custom((t) =>
            React.createElement(AlertToast.Root, {
              t,
              status: "feature",
              message,
              dismissable,
              className: "w-auto max-w-sm"
            }),
          opts);
          break;
        case "information":
        default:
          toast.custom((t) =>
            React.createElement(AlertToast.Root, {
              t,
              status: "information",
              message,
              dismissable,
              className: "w-auto max-w-sm"
            }),
          opts);
          break;
      }
    },
    []
  );

  return { showToast };
};
