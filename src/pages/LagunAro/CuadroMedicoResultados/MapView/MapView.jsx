import { IonContent, useIonViewWillLeave } from "@ionic/react";
import PropTypes from "prop-types";
import { useEffect, useRef, useState } from "react";

import GoogleMaps from "components/GoogleMaps";

import DetailsModal from "./DetailsModal";

const MapView = props => {
  const { data, isLoading, queryParams } = props;
  const [clickedMarkerId, setClickedMarkerId] = useState("");
  const [markers, setMarkers] = useState([]);
  const modalRef = useRef();

  useIonViewWillLeave(() => {
    if (modalRef?.current?.moveSheetToBreakpoint && modalRef?.current?.currentBreakpoint !== 0) {
      modalRef.current.moveSheetToBreakpoint({
        breakpoint: 0,
        animated: true,
        breakpointOffset: 1 - modalRef?.current?.currentBreakpoint
      });
    }
  });

  useEffect(() => {
    if (!isLoading) {
      fetchData();
    }
  }, [isLoading]);

  function fetchData() {
    Promise.all(
      data.map(async item => {
        const coordinates = await GoogleMaps.getCoordinatesFromAddress(
          `${item.direccion}, ${item.codigoPostal}, ${item.poblacion}`
        );
        return {
          ...item,
          position: coordinates
        };
      })
    ).then(markersData => {
      setMarkers(markersData);
    });
  }

  function getRecenteredLatitude(latitude, currentZoom) {
    var SCALE_CORRECTION_FACTOR = 0.92;

    const pageHeight = document.querySelector("ion-app").clientHeight;
    const toolbarElements = document.querySelectorAll("ion-toolbar");
    const toolbarsHeight = Array.from(toolbarElements).reduce((acc, current) => {
      return acc + current.clientHeight;
    }, 0);

    const translateInPixels = (pageHeight / 2 - toolbarsHeight) / 2;

    var scale = Math.pow(2, currentZoom) * SCALE_CORRECTION_FACTOR;

    return latitude - translateInPixels / scale;
  }

  function handleMarkerClick(map, marker) {
    const currentZoom = map.getZoom();
    const recenteredLat = getRecenteredLatitude(marker.position.lat, currentZoom);

    map.panTo({
      lat: recenteredLat,
      lng: marker.position.lng
    });

    modalRef.current.present();
    if (modalRef?.current?.moveSheetToBreakpoint && modalRef?.current?.currentBreakpoint !== 0.5) {
      modalRef.current.moveSheetToBreakpoint({
        breakpoint: 0.5,
        animated: true,
        breakpointOffset: 1 - modalRef?.current?.currentBreakpoint
      });
    }

    setClickedMarkerId(marker.id);
  }

  function handleDragStart() {
    const customBreakpoint = modalRef.current.sortedBreakpoints[1];

    if (modalRef?.current?.moveSheetToBreakpoint && modalRef?.current?.currentBreakpoint !== customBreakpoint) {
      modalRef.current.moveSheetToBreakpoint({
        breakpoint: customBreakpoint,
        animated: true,
        breakpointOffset: 1 - modalRef?.current?.currentBreakpoint
      });
    }
  }

  return (
    <IonContent className="la-with-google-maps" fullscreen>
      <GoogleMaps
        fullScreen
        markers={markers}
        onDragStart={handleDragStart}
        onMarkerClick={handleMarkerClick}
        selectedMarkerId={clickedMarkerId}
      />
      <DetailsModal ref={modalRef} markerId={clickedMarkerId} markers={markers} queryParams={queryParams} />
    </IonContent>
  );
};

MapView.propTypes = {
  data: PropTypes.array.isRequired,
  isLoading: PropTypes.bool.isRequired,
  queryParams: PropTypes.object.isRequired
};

export default MapView;
