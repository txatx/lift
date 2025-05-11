import Highcharts from "highcharts";
import ReactHighcharts from "highcharts-react-official";
import PropTypes from "prop-types";

import { EXERCISES } from "app_constants";
import { getHighchartsOptions } from "utils/charts";
import { getExercisePointsByMode } from "utils/exerciseStats";

const ProgressGraph = props => {
  const { exerciseHistory = [] } = props;

  const hipertrofiaPoints = getExercisePointsByMode(exerciseHistory, EXERCISES.MODES.HIPERTROFIA)?.map(point => {
    return {
      x: point.date,
      y: Number(point[EXERCISES.FIELDS.WEIGHT])
    };
  });
  const tonificacionPoints = getExercisePointsByMode(exerciseHistory, EXERCISES.MODES.TONIFICACION)?.map(point => {
    return {
      x: point.date,
      y: Number(point[EXERCISES.FIELDS.WEIGHT])
    };
  });

  const series = [
    ...hipertrofiaPoints.length > 0
      ? [
        {
          name: EXERCISES.MODES_LABELS[EXERCISES.MODES.HIPERTROFIA],
          data: hipertrofiaPoints
        }
      ]
      : [],

    ...tonificacionPoints.length > 0
      ? [
        {
          name: EXERCISES.MODES_LABELS[EXERCISES.MODES.TONIFICACION],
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
