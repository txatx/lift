import { GoogleMap, useJsApiLoader } from "@react-google-maps/api";
import PropTypes from "prop-types";
import { useEffect, useRef, useState } from "react";
import * as ReactGeocode from "react-geocode";

import CustomMarker from "./CustomMarker";

ReactGeocode.setDefaults({
  key: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
  language: "es",
  region: "es"
});

const GoogleMaps = props => {
  const INITIAL_ZOOM = 16;
  const {
    center = {
      lat: 43.061443329186545,
      lng: -2.4956977624440926
    },
    fullScreen,
    markers = [],
    onDragStart,
    onMarkerClick,
    selectedMarkerId
  } = props;
  const [isMapLoaded, setIsMapLoaded] = useState(false);

  console.log("selectedMarkerId: ", selectedMarkerId);
  console.log("markers: ", markers);

  const mapRef = useRef();

  const { isLoaded: isGoogleMapsLibraryLoaded } = useJsApiLoader({
    id: "google-map-script",
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY
  });

  useEffect(() => {
    if (isGoogleMapsLibraryLoaded && isMapLoaded && markers?.length > 0 && mapRef.current) {
      centerOnMarkers();
    }
  }, [isGoogleMapsLibraryLoaded, isMapLoaded, markers]);

  function centerOnMarkers() {
    const bounds = new window.google.maps.LatLngBounds();
    markers.forEach(marker => {
      bounds.extend(marker.position);
    });
    mapRef.current.fitBounds(bounds);

    setTimeout(() => {
      if (mapRef.current) {
        const currentZoom = mapRef.current.getZoom();
        if (currentZoom && currentZoom > INITIAL_ZOOM) {
          mapRef.current.setZoom(INITIAL_ZOOM);
        }
      }
    }, 500);
  }

  function handleOnLoad(map) {
    mapRef.current = map;
    setIsMapLoaded(true);

    if (markers?.length > 0) {
      centerOnMarkers();
    }
    map.addListener("dragstart", handleDragStart);
  }

  function handleDragStart() {
    if (mapRef.current && onDragStart) {
      onDragStart(mapRef.current);
    }
  }

  function handleMarkerClick(marker) {
    const { onClick } = marker;

    const onClickFunction = onClick ?? onMarkerClick;
    if (onClickFunction && mapRef.current) {
      onClickFunction(mapRef.current, marker);
    }
  }

  return (
    isGoogleMapsLibraryLoaded && (
      <GoogleMap
        center={markers?.length > 0 ? null : center}
        mapContainerStyle={fullScreen ? { height: "100%" } : { height: "300px", borderRadius: "10px" }}
        onLoad={handleOnLoad}
        options={{
          mapTypeControl: false,
          fullscreenControl: false,
          streetViewControl: false
        }}
        zoom={16}
      >
        {isMapLoaded &&
          markers?.map((marker, index) => (
            <CustomMarker
              key={index}
              isSelected={Boolean(selectedMarkerId) && selectedMarkerId === marker.id}
              onClick={() => handleMarkerClick(marker)}
              position={marker.position}
            />
          ))}
      </GoogleMap>
    )
  );
};

GoogleMaps.propTypes = {
  center: PropTypes.shape({
    lat: PropTypes.number.isRequired,
    lng: PropTypes.number.isRequired
  }),
  fullScreen: PropTypes.bool,
  markers: PropTypes.arrayOf(
    PropTypes.shape({
      position: PropTypes.shape({
        lat: PropTypes.number.isRequired,
        lng: PropTypes.number.isRequired
      })
    })
  ),
  onDragStart: PropTypes.func,
  onMarkerClick: PropTypes.func,
  selectedMarkerId: PropTypes.number
};

GoogleMaps.getCoordinatesFromAddress = async address => {
  try {
    const response = await ReactGeocode.fromAddress(address);
    const { lat, lng } = response.results[0].geometry.location;
    return { lat, lng };
  } catch (error) {
    console.error("Error getting coordinates from address", error);
    return null;
  }
};

export default GoogleMaps;
