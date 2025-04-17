import { connect } from "react-redux";

import { selectors } from "ducks";

import Entrenamientos from "./Entrenamientos";

const mapStateToProps = state => ({
  newWorkoutState: selectors.newWorkout.getNewWorkoutState(state)
});

export default connect(mapStateToProps)(Entrenamientos);
