import { IonButton } from "@ionic/react";
import Highcharts from "highcharts";
import ReactHighcharts from "highcharts-react-official";
import PropTypes from "prop-types";
import React, { useState } from "react";

import { getHighchartsOptions } from "utils/charts";
import { formatDate } from "utils/formatters";

const PERIODS = {
  ALL: "ALL",
  "2_YEARS": "2_YEARS",
  "1_YEAR": "1_YEAR",
  "6_MONTHS": "6_MONTHS",
  "3_MONTHS": "3_MONTHS"
};

const ResultadosVariationGraph = props => {
  const { resultsHistory = [], selectedPointId } = props;
  const [selectedPeriod, setSelectedPeriod] = useState(PERIODS["ALL"]);

  function handlePeriodChange(period) {
    setSelectedPeriod(period);
  }

  const currentDate = new Date();
  const twoYearsAgo = new Date().setFullYear(currentDate.getFullYear() - 2);
  const oneYearAgo = new Date().setFullYear(currentDate.getFullYear() - 1);
  const sixMonthsAgo = new Date().setMonth(currentDate.getMonth() - 6);
  const threeMonthsAgo = new Date().setMonth(currentDate.getMonth() - 3);

  const periodData = resultsHistory.filter(entry => {
    const entryDate = new Date(entry.date);
    if (selectedPeriod === PERIODS.ALL) {
      return true;
    } else if (selectedPeriod === PERIODS["2_YEARS"]) {
      return entryDate >= twoYearsAgo;
    } else if (selectedPeriod === PERIODS["1_YEAR"]) {
      return entryDate >= oneYearAgo;
    } else if (selectedPeriod === PERIODS["6_MONTHS"]) {
      return entryDate >= sixMonthsAgo;
    } else if (selectedPeriod === PERIODS["3_MONTHS"]) {
      return entryDate >= threeMonthsAgo;
    }
    return false;
  });

  const serie = {
    name: "Peso",
    data: periodData
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
      .map((entry, index, array) => {
        const isFirstEntry = index === 0;
        const variation = isFirstEntry ? 0 : entry.weight - array[index - 1].weight;
        const dateVariation = isFirstEntry
          ? 0
          : (new Date(entry.date) - new Date(array[index - 1].date)) / (1000 * 60 * 60 * 24 * 7);
        const diferentialVariation = dateVariation !== 0 ? variation / dateVariation : null;

        return {
          x: formatDate(new Date(entry.date)),
          y: diferentialVariation,
          ...entry.id === selectedPointId && {
            marker: { radius: 6, fillColor: "#F6BE07", lineWidth: 2, lineColor: "#ffffff" }
          }
        };
      })
  };

  const partialOptions = getHighchartsOptions([serie]);
  const options = {
    ...partialOptions,
    tooltip: {
      ...partialOptions.tooltip,
      valueDecimals: 2,
      valueSuffix: " kg/semana"
    },
    yAxis: {
      ...partialOptions.yAxis,
      labels: {
        ...partialOptions.yAxis.labels,
        format: "{text} kg"
      }
    }
  };

  return (
    <React.Fragment>
      <IonButton
        className="la-btn mr-1"
        color={selectedPeriod === PERIODS.ALL ? "primary" : "white"}
        fill="outline"
        onClick={() => handlePeriodChange(PERIODS.ALL)}
        size="small"
      >
        Todo
      </IonButton>
      <IonButton
        className="la-btn mr-1"
        color={selectedPeriod === PERIODS["2_YEARS"] ? "primary" : "white"}
        fill="outline"
        onClick={() => handlePeriodChange(PERIODS["2_YEARS"])}
        size="small"
      >
        2 años
      </IonButton>
      <IonButton
        className="la-btn mr-1"
        color={selectedPeriod === PERIODS["1_YEAR"] ? "primary" : "white"}
        fill="outline"
        onClick={() => handlePeriodChange(PERIODS["1_YEAR"])}
        size="small"
      >
        1 año
      </IonButton>
      <IonButton
        className="la-btn mr-1"
        color={selectedPeriod === PERIODS["6_MONTHS"] ? "primary" : "white"}
        fill="outline"
        onClick={() => handlePeriodChange(PERIODS["6_MONTHS"])}
        size="small"
      >
        6 meses
      </IonButton>
      <IonButton
        className="la-btn"
        color={selectedPeriod === PERIODS["3_MONTHS"] ? "primary" : "white"}
        fill="outline"
        onClick={() => handlePeriodChange(PERIODS["3_MONTHS"])}
        size="small"
      >
        3 meses
      </IonButton>
      <ReactHighcharts
        containerProps={{ className: "la-graph", style: { height: "300px", width: "100%" } }}
        highcharts={Highcharts}
        immutable
        options={options}
      />
    </React.Fragment>
  );
};

ResultadosVariationGraph.propTypes = {
  resultsHistory: PropTypes.array,
  selectedPointId: PropTypes.string
};

export default ResultadosVariationGraph;
