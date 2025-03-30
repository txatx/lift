import {
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonModal,
  IonRadio,
  IonRadioGroup,
  IonSearchbar,
  IonTitle,
  IonToolbar
} from "@ionic/react";
import { caretDownOutline, closeOutline } from "ionicons/icons";
import PropTypes from "prop-types";
import React, { useEffect, useId, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import SectionLoading from "components/Loading/SectionLoading";
import { getComparableString } from "utils/strings";

const Typeahead = props => {
  const {
    disabled = false,
    emptyLabel = "",
    isLoading = false,
    items,
    onChange,
    onSelectionCancel,
    selectedItem,
    title
  } = props;
  const modalButtonId = useId();
  const modalRef = useRef();
  const { t } = useTranslation();
  const [filteredItems, setFilteredItems] = useState([...items]);

  useEffect(() => {
    setFilteredItems([...items]);
  }, [items]);

  const handleDismissClick = () => {
    modalRef.current.dismiss();
    if (onSelectionCancel) {
      onSelectionCancel();
    }
  };

  const handleInputChange = e => {
    const searchQuery = e.target.value;

    if (searchQuery) {
      const normalizedQuery = getComparableString(searchQuery);
      setFilteredItems(
        items.filter(item => {
          return getComparableString(item.label).includes(normalizedQuery);
        })
      );
    } else {
      setFilteredItems([...items]);
    }
  };

  function handleSelectionChange(e) {
    const value = e.detail.value;

    onChange(value);
    modalRef.current.dismiss();
  }

  const selectedItemLabel = items.find(item => item.value === selectedItem)?.label || emptyLabel;

  return (
    <React.Fragment>
      <IonButton
        className={`la-typeahead-btn ${isLoading ? "la-typeahead-btn-loading" : ""}`}
        disabled={disabled || isLoading}
        expand="block"
        id={modalButtonId}
      >
        <div className="la-typeahead-btn-content">
          {isLoading ? (
            <SectionLoading size={22} />
          ) : (
            <React.Fragment>
              <IonLabel>{selectedItemLabel}</IonLabel>
              <IonIcon icon={caretDownOutline} />
            </React.Fragment>
          )}
        </div>
      </IonButton>
      <IonModal ref={modalRef} className="la-typeahead-modal" trigger={modalButtonId}>
        <IonHeader>
          <IonToolbar>
            <IonTitle>{title}</IonTitle>
            <IonButtons slot="end">
              <IonButton color="danger" onClick={handleDismissClick}>
                <IonIcon icon={closeOutline} />
              </IonButton>
            </IonButtons>
          </IonToolbar>
          <IonToolbar>
            <IonSearchbar
              className="la-typeahead-searchbar"
              onIonInput={handleInputChange}
              placeholder={t("Buscar...")}
            />
          </IonToolbar>
        </IonHeader>
        <IonContent class="ion-padding">
          <IonRadioGroup onIonChange={handleSelectionChange} value={selectedItem}>
            <IonList>
              {filteredItems.map(item => (
                <IonItem key={item.value}>
                  <IonRadio value={item.value}>{item.label}</IonRadio>
                </IonItem>
              ))}
            </IonList>
          </IonRadioGroup>
        </IonContent>
      </IonModal>
    </React.Fragment>
  );
};

Typeahead.propTypes = {
  disabled: PropTypes.bool,
  emptyLabel: PropTypes.string,
  isLoading: PropTypes.bool,
  items: PropTypes.arrayOf(PropTypes.shape({ label: PropTypes.string, value: PropTypes.string })).isRequired,
  onChange: PropTypes.func.isRequired,
  onSelectionCancel: PropTypes.func,
  selectedItem: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired
};

export default Typeahead;
