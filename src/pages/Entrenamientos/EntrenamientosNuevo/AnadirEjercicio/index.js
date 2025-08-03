import { connect } from "react-redux";

import { actions, selectors } from "ducks";

import AnadirEjercicio from "./AnadirEjercicio";

const mapStateToProps = state => ({
  newWorkoutState: selectors.newWorkout.getNewWorkoutState(state)
});

const mapDispatchToProps = dispatch => ({
  updateNewWorkoutState: payload => dispatch(actions.newWorkout.updateNewWorkoutState(payload)),
  setIsGlobalScreenLocked: isGlobalScreenLocked =>
    dispatch(actions.globalScreenLock.setIsGlobalScreenLocked(isGlobalScreenLocked))
});

export default connect(mapStateToProps, mapDispatchToProps)(AnadirEjercicio);
