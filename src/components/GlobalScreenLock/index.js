import { connect } from "react-redux";

import { actions, selectors } from "ducks";

import GlobalScreenLock from "./GlobalScreenLock";

const mapStateToProps = state => ({
  isGlobalScreenLocked: selectors.globalScreenLock.getIsGlobalScreenLocked(state)
});

const mapDispatchToProps = dispatch => ({
  setIsGlobalScreenLocked: isGlobalScreenLocked =>
    dispatch(actions.globalScreenLock.setIsGlobalScreenLocked(isGlobalScreenLocked))
});

export default connect(mapStateToProps, mapDispatchToProps)(GlobalScreenLock);
