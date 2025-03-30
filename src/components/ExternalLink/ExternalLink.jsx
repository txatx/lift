import { Browser } from "@capacitor/browser";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";

const ExternalLink = props => {
  const { children, to } = props;

  async function handleClick(ev) {
    ev.preventDefault();

    await Browser.open({ url: to });
  }

  return <Link onClick={handleClick}>{children}</Link>;
};

ExternalLink.propTypes = {
  children: PropTypes.node.isRequired,
  to: PropTypes.string.isRequired
};

export default ExternalLink;
