import { connect } from "react-redux";

import { actions, selectors } from "ducks";

import EntrenamientosNuevo from "./EntrenamientosNuevo";

const mapStateToProps = state => ({
  newWorkoutState: selectors.newWorkout.getNewWorkoutState(state)
});

const mapDispatchToProps = dispatch => ({
  updateNewWorkoutState: payload => dispatch(actions.newWorkout.updateNewWorkoutState(payload))
});

export default connect(mapStateToProps, mapDispatchToProps)(EntrenamientosNuevo);
