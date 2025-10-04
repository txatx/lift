import { IonLabel, IonRippleEffect, IonText } from "@ionic/react";
import PropTypes from "prop-types";
import { useState } from "react";
import { Link, generatePath } from "react-router-dom";

import { ROUTER } from "app_constants";
import { formatDate } from "utils/formatters";
import { getAverageSwolf } from "utils/healthConnectStats";
import { getPageUrl } from "utils/router";

const NatacionList = props => {
  const { swimmingData } = props;
  const [isShowAll, setIsShowAll] = useState(false);

  function handleShowAllClick() {
    setIsShowAll(!isShowAll);
  }

  const swims = swimmingData
    .sort((a, b) => {
      const aDate = new Date(a.startDate);
      const bDate = new Date(b.startDate);
      return aDate > bDate ? -1 : 1;
    })
    .slice(0, isShowAll ? swimmingData.length : 3);

  const isShowAllToggleVisible = swimmingData.length > 3;

  return (
    <div className="la-workout-list">
      {isShowAllToggleVisible && (
        <div className="la-workout-list-header">
          {isShowAll ? (
            <div onClick={handleShowAllClick}>Ver menos</div>
          ) : (
            <div onClick={handleShowAllClick}>Ver todos</div>
          )}
        </div>
      )}
      {swims.map((swim, index) => {
        const date = formatDate(swim.startDate);
        const duration = swim.duration ? `${Math.floor(swim.duration / 60)} min` : "N/A";
        const distance = swim.distance ? `${(swim.distance / 1000).toFixed(2)} km` : "N/A";
        const averageSwolf = getAverageSwolf(swim);

        if (index === 1) {
          console.log(swim);
        }

        const path = swim.id
          ? generatePath(getPageUrl(ROUTER.TABS.NATACION, ROUTER.PAGES_IDS.NATACION_DETALLE), {
            [ROUTER.DYNAMIC_PARAMETERS.ID_ENTRENAMIENTO]: swim.id
          })
          : "#";

        return (
          <Link key={index} className="la-workout-list-item ion-activatable" to={path}>
            <IonRippleEffect style={{ color: "var(--ripple-color)" }} />
            <div className="la-workout-date">{date}</div>
            <div className="la-workout-fields">
              <div className="la-workout-field">
                <IonLabel>Duración</IonLabel>
                <IonText>{duration}</IonText>
              </div>
              <div className="la-workout-field">
                <IonLabel>Distancia</IonLabel>
                <IonText>{distance}</IonText>
              </div>
              <div className="la-workout-field">
                <IonLabel>SWOLF</IonLabel>
                <IonText>{averageSwolf}</IonText>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
};

NatacionList.propTypes = {
  swimmingData: PropTypes.array.isRequired
};

export default NatacionList;
