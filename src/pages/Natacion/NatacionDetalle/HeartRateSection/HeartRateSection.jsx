import { IonLabel, IonText } from "@ionic/react";
import Highcharts from "highcharts";
import ReactHighcharts from "highcharts-react-official";
import PropTypes from "prop-types";

import SectionTitle from "components/SectionTitle";
import { getHighchartsOptions } from "utils/charts";
import { getAverageHeartRate, getHeartRateData, getMaxHeartRate } from "utils/healthConnectStats";

const HeartRateSection = props => {
  const { swim } = props;

  const heartRateData = getHeartRateData(swim);
  const averageHeartRate = getAverageHeartRate(swim);
  const maxHeartRate = getMaxHeartRate(swim);

  const serie = {
    name: "Frecuencia cardíaca",
    data: heartRateData
      ?.sort((a, b) => (a.timestamp < b.timestamp ? -1 : 1))
      .map(entry => {
        return {
          x: new Date(entry.timestamp).getTime(),
          y: entry.bpm
        };
      })
  };

  const partialOptions = getHighchartsOptions([serie]);
  const options = {
    ...partialOptions,
    plotOptions: {
      ...partialOptions.plotOptions,
      series: {
        ...partialOptions.plotOptions.series,
        marker: {
          ...partialOptions.plotOptions.series.marker,
          enabled: false,
          symbol: "circle"
        }
      }
    }
  };

  return (
    <div className="la-resultados-overview-box">
      <SectionTitle label="Frecuencia cardíaca" />
      <div className="la-resultados-overview-content">
        <div className="la-resultados-overview-fields">
          <div className="la-resultados-overview-field">
            <IonLabel>FC media</IonLabel>
            <IonText>{averageHeartRate} bpm</IonText>
          </div>
          <div className="la-resultados-overview-field">
            <IonLabel>FC max</IonLabel>
            <IonText>{maxHeartRate} bpm</IonText>
          </div>
        </div>
        <ReactHighcharts
          containerProps={{ className: "la-graph", style: { height: "300px", width: "100%" } }}
          highcharts={Highcharts}
          immutable
          options={options}
        />
      </div>
    </div>
  );
};

HeartRateSection.propTypes = {
  swim: PropTypes.object.isRequired
};

export default HeartRateSection;
