import { connect } from "react-redux";

import { actions } from "ducks";

import Profile from "./Profile";

const mapDispatchToProps = dispatch => {
  return {
    setIsAuthorized: isAuthorized => dispatch(actions.auth.setIsAuthorized(isAuthorized))
  };
};

export default connect(null, mapDispatchToProps)(Profile);
