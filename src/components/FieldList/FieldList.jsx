import { IonItem, IonLabel, IonList, IonText } from "@ionic/react";
import PropTypes from "prop-types";

import SkeletonLoading from "components/Loading/SkeletonLoading";

const FieldList = props => {
  const { fields = [], isLoading = false } = props;

  function renderFields() {
    return fields.map((field, index) => {
      return (
        <IonItem key={index} className="ion-padding">
          <div className="la-item-content">
            <IonLabel>{field.label}</IonLabel>
            {isLoading ? <SkeletonLoading /> : <IonText>{field.value}</IonText>}
          </div>
        </IonItem>
      );
    });
  }

  return <IonList className="la-fieldlist">{renderFields()}</IonList>;
};

FieldList.propTypes = {
  fields: PropTypes.arrayOf(PropTypes.shape({ label: PropTypes.string, value: PropTypes.string })),
  isLoading: PropTypes.bool
};

export default FieldList;
