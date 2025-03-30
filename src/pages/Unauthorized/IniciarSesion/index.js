import { connect } from "react-redux";

import { actions } from "ducks";

import IniciarSesion from "./IniciarSesion";

const mapDispatchToProps = dispatch => {
  return {
    setCurrentPageId: pageId => dispatch(actions.router.setCurrentPageId(pageId)),
    setIsAuthorized: isAuthorized => dispatch(actions.auth.setIsAuthorized(isAuthorized))
  };
};

export default connect(null, mapDispatchToProps)(IniciarSesion);
