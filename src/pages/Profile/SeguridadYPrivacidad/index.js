import { connect } from "react-redux";

import { actions, selectors } from "ducks";

import SeguridadYPrivacidad from "./SeguridadYPrivacidad";

const mapStateToProps = state => {
  return {
    currentTabId: selectors.router.getCurrentTabId(state)
  };
};

const mapDispatchToProps = dispatch => {
  return {
    setCurrentPageId: pageId => dispatch(actions.router.setCurrentPageId(pageId))
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(SeguridadYPrivacidad);
