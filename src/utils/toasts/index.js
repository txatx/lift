import { useIonToast } from "@ionic/react";

export function useToast() {
  const [presentIonToast] = useIonToast();

  const showInfoToast = message => {
    presentIonToast({
      cssClass: "la-toast la-toast-white",
      message,
      duration: 2000,
      position: "bottom"
    });
  };

  const showErrorToast = message => {
    presentIonToast({
      cssClass: "la-toast la-toast-danger",
      message,
      duration: 5000,
      position: "bottom"
    });
  };

  const showSuccessToast = message => {
    presentIonToast({
      cssClass: "la-toast la-toast-success",
      message,
      duration: 2000,
      position: "bottom"
    });
  };

  const showWarningToast = message => {
    presentIonToast({
      cssClass: "la-toast la-toast-warning",
      message,
      duration: 2000,
      position: "bottom"
    });
  };

  return { showInfoToast, showErrorToast, showSuccessToast, showWarningToast };
}
