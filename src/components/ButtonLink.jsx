import { Link } from "react-router-dom";
import PropTypes from "prop-types";

const ButtonLink = ({ text, toAction }) => {
  return (
    <Link className="btn btn-outline-primary mb-2" to={toAction}>
      {text}
    </Link>
  );
};

ButtonLink.propTypes = {
  text: PropTypes.string.isRequired,
  toAction: PropTypes.string.isRequired,
};

export default ButtonLink;
