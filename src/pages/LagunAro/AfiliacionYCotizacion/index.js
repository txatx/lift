import { connect } from "react-redux";

import { actions } from "ducks";

import AfiliacionYCotizacion from "./AfiliacionYCotizacion";

const mapDispatchToProps = dispatch => {
  return {
    setCurrentPageId: pageId => dispatch(actions.router.setCurrentPageId(pageId))
  };
};

export default connect(null, mapDispatchToProps)(AfiliacionYCotizacion);
