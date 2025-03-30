import { IonButton, IonCol, IonGrid, IonIcon, IonRow } from "@ionic/react";
import { chevronForwardOutline } from "ionicons/icons";
import PropTypes from "prop-types";

import SectionLoading from "components/Loading/SectionLoading";

const Table = props => {
  const { columns, rows, totalRow, isLoading = false } = props;

  const CLICKABLE_ROW_COLUMN_SIZE = 1;

  const isSomeRowClickable = rows.some(row => Boolean(row.routerLink));

  function renderColumnHeader() {
    const columnHeaders = columns.map(column => {
      const justify = column.justifyHeader || "start";

      return (
        <IonCol key={column.id} className={`la-text-${justify}`} size={column.size}>
          {column.label}
        </IonCol>
      );
    });

    return <IonRow className="la-table-header">{columnHeaders}</IonRow>;
  }

  function renderDataRows() {
    const dataRows = rows.map((row, index) => {
      const isRowClickable = Boolean(row.routerLink);
      const rowDetails = columns
        .map(column => {
          const justify = column.justifyValues || "start";
          const rowValue = row[column.id];
          return (
            <IonCol key={column.id} className={`la-text-${justify}`} size={column.size}>
              {rowValue}
            </IonCol>
          );
        })
        .concat(
          isRowClickable
            ? [
              <IonCol key="clickable" className="la-clickable-row-icon-column" size={CLICKABLE_ROW_COLUMN_SIZE}>
                <IonIcon icon={chevronForwardOutline} />
              </IonCol>
            ]
            : []
        );

      if (isRowClickable) {
        return (
          <IonButton
            key={index}
            className="la-clickable-row-btn"
            color="black"
            fill="clear"
            routerLink={row.routerLink}
          >
            <IonRow>{rowDetails}</IonRow>
          </IonButton>
        );
      } else {
        return <IonRow key={index}>{rowDetails}</IonRow>;
      }
    });

    let tableTotalRow = null;
    if (totalRow) {
      tableTotalRow = (
        <IonRow className="la-total-row">
          <IonCol className="la-total-row-label" size={3}>
            {totalRow.label}
          </IonCol>
          <IonCol className="la-total-row-value" size={9}>
            {totalRow.value}
          </IonCol>
        </IonRow>
      );
    }

    return (
      <div className="la-table-body">
        {dataRows}
        {tableTotalRow}
      </div>
    );
  }

  function renderLoadingBody() {
    return (
      <div className="la-table-body la-table-body-loading">
        <SectionLoading />
      </div>
    );
  }

  return (
    <IonGrid
      className="la-table"
      style={{ "--ion-grid-columns": isSomeRowClickable ? 12 + CLICKABLE_ROW_COLUMN_SIZE : 12 }}
    >
      {renderColumnHeader()}
      {isLoading ? renderLoadingBody() : renderDataRows()}
    </IonGrid>
  );
};

Table.propTypes = {
  columns: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      label: PropTypes.string,
      size: PropTypes.number,
      justifyValues: PropTypes.oneOf(["start", "center", "end"]),
      justifyHeader: PropTypes.oneOf(["start", "center", "end"])
    })
  ),
  isLoading: PropTypes.bool,
  rows: PropTypes.arrayOf(PropTypes.object),
  totalRow: PropTypes.object
};

export default Table;
