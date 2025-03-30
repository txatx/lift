import { connect } from "react-redux";

import { actions } from "ducks";

import MisBeneficiarios from "./MisBeneficiarios";

const mapDispatchToProps = dispatch => {
  return {
    setCurrentPageId: pageId => dispatch(actions.router.setCurrentPageId(pageId))
  };
};

export default connect(null, mapDispatchToProps)(MisBeneficiarios);
