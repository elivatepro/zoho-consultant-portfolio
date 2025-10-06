import { getCalApi } from "@calcom/embed-react";

let calInstance: any = null;

export const initializeCal = async () => {
  if (calInstance) return calInstance;

  const cal = await getCalApi({ namespace: "zoho" });
  cal("ui", {
    theme: "dark",
    cssVarsPerTheme: {
      light: { "cal-brand": "#292929" },
      dark: { "cal-brand": "#6A994E" }
    },
    hideEventTypeDetails: false,
    layout: "month_view"
  });

  calInstance = cal;
  return cal;
};

export const openCalPopup = () => {
  const calLink = document.querySelector('[data-cal-link]') as HTMLElement;
  if (calLink) {
    calLink.click();
  }
};
