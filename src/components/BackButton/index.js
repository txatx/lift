import { connect } from "react-redux";
import { withRouter } from "react-router-dom";

import { selectors } from "ducks";

import BackButton from "./BackButton";

const mapStateToProps = state => ({
  isGlobalScreenLocked: selectors.globalScreenLock.getIsGlobalScreenLocked(state)
});

export default withRouter(connect(mapStateToProps)(BackButton));
