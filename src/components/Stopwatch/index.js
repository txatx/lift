
import { connect } from "react-redux";

import { actions, selectors } from "ducks";

import Stopwatch from "./Stopwatch";

const mapStateToProps = state => ({
  newWorkoutState: selectors.newWorkout.getNewWorkoutState(state)
});

const mapDispatchToProps = dispatch => ({
  updateNewWorkoutState: payload => dispatch(actions.newWorkout.updateNewWorkoutState(payload)),
  setNewWorkoutState: payload => dispatch(actions.newWorkout.setNewWorkoutState(payload))
});

export default connect(mapStateToProps, mapDispatchToProps)(Stopwatch);
