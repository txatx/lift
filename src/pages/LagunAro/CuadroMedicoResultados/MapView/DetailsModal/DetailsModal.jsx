import { IonButton, IonContent, IonIcon, IonModal, isPlatform } from "@ionic/react";
import { chevronBackOutline, chevronForwardOutline } from "ionicons/icons";
import PropTypes from "prop-types";
import React, { forwardRef, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Swiper, SwiperSlide } from "swiper/react";

import SlideDetails from "./SlideDetails";

const DetailsModal = forwardRef((props, ref) => {
  const { markerId, markers, queryParams } = props;
  const { t } = useTranslation();

  const [currentSlideNumber, setCurrentSlideNumber] = useState(1);
  const [currentModalBreakpoint, setCurrentModalBreakpoint] = useState(0);
  const swiperInstance = useRef();

  const slideHeaderRefs = useRef([]);

  useEffect(() => {
    setModalBreakpointConfiguration();
  }, [currentSlideNumber]);

  useEffect(() => {
    setCurrentSlideNumber(1);
    setCurrentModalBreakpoint(0.5);
    setModalBreakpointConfiguration();
  }, [markerId]);

  function setModalBreakpointConfiguration() {
    const pageHeight = document.querySelector("ion-app")?.clientHeight;
    const MODAL_PADDING = isPlatform("ios") ? 48 : 16;

    const slideHeaderHeight = slideHeaderRefs.current[currentSlideNumber - 1]?.clientHeight || 0;
    const visiblePartHeight = slideHeaderHeight + MODAL_PADDING;
    const proportion = visiblePartHeight / pageHeight;

    ref.current.sortedBreakpoints = [0, proportion, 0.5, 1];
  }

  function handleModalPresent(e) {
    setModalBreakpointConfiguration();
    setCurrentModalBreakpoint(0.5);
  }

  function handleModalDismiss() {
    setCurrentSlideNumber(1);
    setCurrentModalBreakpoint(0);
  }

  function handleModalBreakpointChange(e) {
    const breakpoint = e.detail.breakpoint;
    setCurrentModalBreakpoint(breakpoint);
  }

  function handlePrevSlide() {
    if (swiperInstance.current) {
      swiperInstance.current.slidePrev();
    }
  }
  function handleNextSlide() {
    if (swiperInstance.current) {
      swiperInstance.current.slideNext();
    }
  }

  function handleSlideChange(swiper) {
    const slideNumber = swiper.activeIndex + 1;
    setCurrentSlideNumber(slideNumber);
  }

  const selectedMarkerData = markers.find(marker => marker.id === markerId) || {};
  const ohterSelectedMarkerData = markers.filter(
    marker => marker.id !== markerId && marker.position === selectedMarkerData.position
  );

  const slidesData = [selectedMarkerData, ...ohterSelectedMarkerData];

  const numberOfSlides = slidesData.length;
  const isFirstSlide = currentSlideNumber === 1;
  const isLastSlide = currentSlideNumber === numberOfSlides;
  const canChangeSlide = numberOfSlides > 1 && currentModalBreakpoint >= 0.5;

  if (swiperInstance.current) {
    swiperInstance.current.allowTouchMove = canChangeSlide;
  }

  return (
    <IonModal
      ref={ref}
      backdropBreakpoint={0.5}
      backdropDismiss={false}
      breakpoints={[0, 0.5, 1]}
      initialBreakpoint={0.5}
      onIonBreakpointDidChange={handleModalBreakpointChange}
      onIonModalDidDismiss={handleModalDismiss}
      onIonModalDidPresent={handleModalPresent}
    >
      <IonContent className="ion-padding">
        <Swiper
          onSlideChange={handleSlideChange}
          onSwiper={swiper => swiperInstance.current = swiper}
          spaceBetween={50}
        >
          {slidesData.map((data, index) => (
            <SwiperSlide key={index}>
              <SlideDetails ref={thisRef => slideHeaderRefs.current[index] = thisRef} data={data} />
            </SwiperSlide>
          ))}
        </Swiper>
        {canChangeSlide && (
          <div className="la-swiper-pagination">
            <IonButton
              className="ion-margin-end"
              disabled={isFirstSlide}
              fill="clear"
              onClick={handlePrevSlide}
              size="small"
            >
              <IonIcon icon={chevronBackOutline} />
            </IonButton>
            <div>
              {currentSlideNumber} / {numberOfSlides}
            </div>
            <IonButton
              className="ion-margin-start"
              disabled={isLastSlide}
              fill="clear"
              onClick={handleNextSlide}
              size="small"
            >
              <IonIcon icon={chevronForwardOutline} />
            </IonButton>
          </div>
        )}
      </IonContent>
    </IonModal>
  );
});

DetailsModal.propTypes = {
  markerId: PropTypes.number,
  markers: PropTypes.array.isRequired,
  queryParams: PropTypes.object.isRequired
};

export default DetailsModal;
