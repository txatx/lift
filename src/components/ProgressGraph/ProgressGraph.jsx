import Highcharts from "highcharts";
import ReactHighcharts from "highcharts-react-official";
import PropTypes from "prop-types";

import { EXERCISES } from "app_constants";
import { getHighchartsOptions } from "utils/charts";

const ProgressGraph = props => {
  const { exerciseHistory = [] } = props;

  const [hipertrofiaPoints, tonificacionPoints] = exerciseHistory
    .sort((a, b) => (new Date(a.date) > new Date(b.date) ? -1 : 1))
    .filter((entry, index, array) => {
      const formattedDate = new Date(entry.date).toISOString().split("T")[0];
      const isDuplicate =
        array.findIndex(e => new Date(e.date).toISOString().split("T")[0] === formattedDate) !== index;
      return !isDuplicate;
    })
    .sort((a, b) => (new Date(a.date) < new Date(b.date) ? -1 : 1))
    .reduce(
      (acc, entry) => {
        const { date, data } = entry;
        const formattedDate = new Date(date).toISOString().split("T")[0];

        const lastHipertrofiaPoint = acc[0].at(-1);
        const lastTonificacionPoint = acc[1].at(-1);

        const hipertrofiaWeight = data[EXERCISES.EXERCISE_MODES.HIPERTROFIA]?.[EXERCISES.EXERCISE_FIELDS.WEIGHT] ?? 0;
        const tonificacionWeight = data[EXERCISES.EXERCISE_MODES.TONIFICACION]?.[EXERCISES.EXERCISE_FIELDS.WEIGHT] ?? 0;

        const isHipertrofiaPointValid = hipertrofiaWeight > 0 && lastHipertrofiaPoint?.y !== hipertrofiaWeight;

        const isTonificacionPointValid = tonificacionWeight > 0 && lastTonificacionPoint?.y !== tonificacionWeight;

        return [
          [...acc.at(0), ...isHipertrofiaPointValid ? [{ x: formattedDate, y: hipertrofiaWeight }] : []],
          [...acc.at(1), ...isTonificacionPointValid ? [{ x: formattedDate, y: tonificacionWeight }] : []]
        ];
      },
      [[], []]
    );

  const series = [
    ...hipertrofiaPoints.length > 0
      ? [
        {
          name: EXERCISES.EXERCISE_MODES_LABELS[EXERCISES.EXERCISE_MODES.HIPERTROFIA],
          data: hipertrofiaPoints
        }
      ]
      : [],

    ...tonificacionPoints.length > 0
      ? [
        {
          name: EXERCISES.EXERCISE_MODES_LABELS[EXERCISES.EXERCISE_MODES.TONIFICACION],
          data: tonificacionPoints
        }
      ]
      : []
  ];

  const options = getHighchartsOptions(series);

  return (
    <ReactHighcharts
      containerProps={{ className: "la-graph", style: { height: "300px", width: "100%" } }}
      highcharts={Highcharts}
      immutable
      options={options}
    />
  );
};

ProgressGraph.propTypes = {
  exerciseHistory: PropTypes.array
};

export default ProgressGraph;
