import { connect } from "react-redux";

import { actions } from "ducks";

import MisDocumentosYCertificados from "./MisDocumentosYCertificados";

const mapDispatchToProps = dispatch => {
  return {
    setCurrentPageId: pageId => dispatch(actions.router.setCurrentPageId(pageId))
  };
};

export default connect(null, mapDispatchToProps)(MisDocumentosYCertificados);
