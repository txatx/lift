import { IonIcon, IonItem, IonLabel, IonList } from "@ionic/react";
import { chevronDownOutline, chevronForwardOutline } from "ionicons/icons";
import PropTypes from "prop-types";
import { useState } from "react";

import SectionLoading from "components/Loading/SectionLoading";

const NavigationList = props => {
  const { items, isLoading = false } = props;
  const [openedItems, setOpenedItems] = useState([]);

  function handleItemClick(e, itemIndex) {
    let newOpenedItems;
    if (openedItems.map(item => item.index).includes(itemIndex)) {
      newOpenedItems = openedItems.filter(item => item.index !== itemIndex);
    } else {
      const listItem = e.currentTarget;
      const subListElement = listItem.nextElementSibling;
      const subListItemElements = subListElement.querySelectorAll("ion-item");
      const subListItemHeights = Array.from(subListItemElements).map(item => item.offsetHeight);
      const subListHeight = subListItemHeights.reduce((acc, item) => acc + item, 0);
      newOpenedItems = [...openedItems, { index: itemIndex, subListHeight }];
    }

    setOpenedItems(newOpenedItems);
  }

  function renderNavigationListItems() {
    return items.map((item, index) => {
      const isOpenedItem = openedItems.map(openedItem => openedItem.index).includes(index);
      const subListHeight = openedItems.find(openedItem => openedItem.index === index)?.subListHeight;
      const extraInfoList =
        item.extraInfo && Array.isArray(item.extraInfo) ? (
          <div className="la-item-extra-info">
            {item.extraInfo.map((info, extraInfoIndex) => (
              <IonLabel key={extraInfoIndex}>{info}</IonLabel>
            ))}
          </div>
        ) : null;

      return item?.children?.length > 0 ? (
        <div key={index} className={isOpenedItem ? "la-item-opened" : ""}>
          <IonItem className="la-navigation-list-item" detail={false} onClick={e => handleItemClick(e, index)}>
            <div className="la-item-content">
              {item.icon && <IonIcon className={item.isCustomIcon ? "la-custom-icon" : ""} icon={item.icon} />}
              <div className="la-flex-grow">
                <IonLabel>{item.label}</IonLabel>
                {extraInfoList}
              </div>
              <IonIcon className="la-chevron" icon={chevronDownOutline} />
            </div>
          </IonItem>
          <div className="la-sub-list" style={{ "--sub-list-height": subListHeight + "px" }}>
            {item.children.map((childItem, childIndex) => {
              return (
                <IonItem
                  key={childIndex}
                  className="la-navigation-list-item"
                  detail={false}
                  routerLink={childItem.routerLink}
                >
                  <div className="la-item-content">
                    <div className="la-flex-grow">
                      <IonLabel>{childItem.label}</IonLabel>
                      {extraInfoList}
                    </div>
                    <IonIcon className="la-chevron" icon={chevronForwardOutline} />
                  </div>
                </IonItem>
              );
            })}
          </div>
        </div>
      ) : (
        <IonItem key={index} className="la-navigation-list-item" detail={false} routerLink={item.routerLink}>
          <div className="la-item-content">
            {item.icon && <IonIcon className={item.isCustomIcon ? "la-custom-icon" : ""} icon={item.icon} />}
            <div className="la-flex-grow">
              <IonLabel>{item.label}</IonLabel>
              {extraInfoList}
            </div>
            <IonIcon className="la-chevron" icon={chevronForwardOutline} />
          </div>
        </IonItem>
      );
    });
  }

  return isLoading ? (
    <div className="la-flex la-justify-content-center mt-2">
      <SectionLoading />
    </div>
  ) : (
    <IonList className="la-navigation-list">{renderNavigationListItems()}</IonList>
  );
};

NavigationList.propTypes = {
  isLoading: PropTypes.bool,
  items: PropTypes.arrayOf(
    PropTypes.shape({
      children: PropTypes.array,
      icon: PropTypes.string,
      isCustomIcon: PropTypes.bool,
      label: PropTypes.string,
      routerLink: PropTypes.string
    })
  ).isRequired
};

export default NavigationList;
