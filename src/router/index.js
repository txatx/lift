import { connect } from "react-redux";

import { actions } from "ducks";

import router from "./Router";

const mapDispatchToProps = dispatch => ({
  updateNewWorkoutState: payload => dispatch(actions.newWorkout.updateNewWorkoutState(payload))
});

export default connect(null, mapDispatchToProps)(router);
