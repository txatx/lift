import { StatusBar, Style } from "@capacitor/status-bar";
import { EdgeToEdge } from "@capawesome/capacitor-android-edge-to-edge-support";
import { IonApp, setupIonicReact } from "@ionic/react";
import { useEffect } from "react";
import { Provider } from "react-redux";

import store from "ducks";
import Router from "router";

/* Core CSS required for Ionic components to work properly */
import "@ionic/react/css/core.css";

/* Basic CSS for apps built with Ionic */
import "@ionic/react/css/normalize.css";
import "@ionic/react/css/structure.css";
import "@ionic/react/css/typography.css";

/* Optional CSS utils that can be commented out */
import "@ionic/react/css/padding.css";
import "@ionic/react/css/float-elements.css";
import "@ionic/react/css/text-alignment.css";
import "@ionic/react/css/text-transformation.css";
import "@ionic/react/css/flex-utils.css";
import "@ionic/react/css/display.css";

/* Swiper styles */
// eslint-disable-next-line import/no-unresolved
import "swiper/css";

/* LagunAro Styles */
import "styles/fonts.css";
import "styles/colors.css";
import "styles/root.css";
import "styles/texts.css";

import "styles/components/la-accordion.css";
import "styles/components/la-big-choice.css";
import "styles/components/la-biselect.css";
import "styles/components/la-btn.css";
import "styles/components/la-confirmation-modal.css";
import "styles/components/la-cta-box.css";
import "styles/components/la-custom-icon.css";
import "styles/components/la-date-picker.css";
import "styles/components/la-divider.css";
import "styles/components/la-enter-data-modal.css";
import "styles/components/la-exercise-data.css";
import "styles/components/la-exercise-history-overview-box.css";
import "styles/components/la-exercise-overview-box.css";
import "styles/components/la-exercise-preview.css";
import "styles/components/la-exercise-selector.css";
import "styles/components/la-fieldlist.css";
import "styles/components/la-footer.css";
import "styles/components/la-form.css";
import "styles/components/la-general-configuration.css";
import "styles/components/la-global-loading.css";
import "styles/components/la-global-screen-lock.css";
import "styles/components/la-graph.css";
import "styles/components/la-header.css";
import "styles/components/la-hr.css";
import "styles/components/la-icon-selector.css";
import "styles/components/la-info-box.css";
import "styles/components/la-item.css";
import "styles/components/la-link.css";
import "styles/components/la-month-year-picker.css";
import "styles/components/la-muscle-group-selector.css";
import "styles/components/la-navigation-box.css";
import "styles/components/la-navigation-list.css";
import "styles/components/la-option-menu.css";
import "styles/components/la-page-title.css";
import "styles/components/la-page.css";
import "styles/components/la-profile.css";
import "styles/components/la-resultados-individual-points.css";
import "styles/components/la-resultados-overview-box.css";
import "styles/components/la-segment.css";
import "styles/components/la-skeleton-loading.css";
import "styles/components/la-stopwatch.css";
import "styles/components/la-swiper.css";
import "styles/components/la-table.css";
import "styles/components/la-tabs.css";
import "styles/components/la-toast.css";
import "styles/components/la-typeahead.css";
import "styles/components/la-with-backdrop.css";
import "styles/components/la-with-google-maps.css";
import "styles/components/la-workout-detail.css";
import "styles/components/la-workout-exercise-list.css";
import "styles/components/la-workout-list.css";

import "styles/pages/inicio.css";

import "styles/utilities.css";

setupIonicReact({
  swipeBackEnabled: false
});

const Setup = () => {
  useEffect(() => {
    async function initializeApp() {
      await EdgeToEdge.setBackgroundColor({ color: "#1d2135" });
      await StatusBar.setBackgroundColor({ color: "#1d2135" });
      await StatusBar.setStyle({ style: Style.Default });
    }
    initializeApp();
  }, []);

  return (
    <IonApp>
      <Provider store={store}>
        <Router />
      </Provider>
    </IonApp>
  );
};

export default Setup;
