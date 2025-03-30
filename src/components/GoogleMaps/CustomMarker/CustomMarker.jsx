import { MarkerF } from "@react-google-maps/api";
import PropTypes from "prop-types";

const CustomMarker = props => {
  const { isSelected, onClick, position } = props;

  const height = 50;
  const width = 38;

  return (
    <MarkerF
      icon={{
        url: isSelected ? "/img/marker-lagunaro-selected.png" : "/img/marker-lagunaro.png",
        size: { width, height },
        scaledSize: { width, height }
      }}
      onClick={onClick}
      position={position}
    />
  );
};

CustomMarker.propTypes = {
  isSelected: PropTypes.bool,
  onClick: PropTypes.func,
  position: PropTypes.shape({
    lat: PropTypes.number.isRequired,
    lng: PropTypes.number.isRequired
  })
};

export default CustomMarker;
