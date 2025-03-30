import { connect } from "react-redux";

import { actions } from "ducks";

import Landing from "./Landing";

const mapDispatchToProps = dispatch => {
  return {
    setCurrentPageId: pageId => dispatch(actions.router.setCurrentPageId(pageId))
  };
};

export default connect(null, mapDispatchToProps)(Landing);
