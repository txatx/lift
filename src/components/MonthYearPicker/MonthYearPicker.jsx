import { IonButton, IonIcon, IonPicker } from "@ionic/react";
import { chevronBackOutline, chevronForwardOutline } from "ionicons/icons";
import PropTypes from "prop-types";
import React, { useEffect, useId, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

const MonthYearPicker = props => {
  const currentYear = new Date().getFullYear();
  const currentMonth = new Date().getMonth() + 1;
  const {
    canSelectFutureDates,
    className,
    maxYear = currentYear,
    minYear = 1900,
    month = currentMonth,
    onChange,
    year = currentYear
  } = props;
  const [monthIndex, setMonthIndex] = useState(0);
  const [yearIndex, setYearIndex] = useState(0);
  const { t } = useTranslation();
  const pickerRef = useRef(null);
  const pickerId = useId();

  useEffect(() => {
    function handlePickerColChange(event) {
      const data = event.detail;
      if (data.name === "month") {
        setMonthIndex(data.selectedIndex);
      }
      if (data.name === "year") {
        setYearIndex(data.selectedIndex);
      }
    }

    pickerRef.current.addEventListener("ionPickerColChange", handlePickerColChange);
    return () => {
      if (pickerRef.current) {
        pickerRef.current.removeEventListener("ionPickerColChange", handlePickerColChange);
      }
    };
  }, []);

  useEffect(() => {
    setMonthIndex(month - 1);
    setYearIndex(year - minYear);
  }, [month, year, minYear]);

  function handleMonthBackClick() {
    let newMonth, newYear;
    if (month === 1) {
      newMonth = 12;
      newYear = year - 1;
    } else {
      newMonth = month - 1;
      newYear = year;
    }
    onChange({ month: newMonth, year: newYear });
  }

  function handleMonthForwardClick() {
    let newMonth, newYear;
    if (month === 12) {
      newMonth = 1;
      newYear = year + 1;
    } else {
      newMonth = month + 1;
      newYear = year;
    }
    onChange({ month: newMonth, year: newYear });
  }

  const monthOptions = [
    { text: t("Enero"), value: 1 },
    { text: t("Febrero"), value: 2 },
    { text: t("Marzo"), value: 3 },
    { text: t("Abril"), value: 4 },
    { text: t("Mayo"), value: 5 },
    { text: t("Junio"), value: 6 },
    { text: t("Julio"), value: 7 },
    { text: t("Agosto"), value: 8 },
    { text: t("Septiembre"), value: 9 },
    { text: t("Octubre"), value: 10 },
    { text: t("Noviembre"), value: 11 },
    { text: t("Diciembre"), value: 12 }
  ];

  const selectedMonthText = monthOptions.find(option => option.value === month).text;
  const backMonthDisabled = year === minYear && month <= 1;
  const forwardMonthDisabled =
    !canSelectFutureDates && year === maxYear && month >= currentMonth ||
    canSelectFutureDates && year === maxYear && month >= 12;

  return (
    <div className={`la-month-year-picker-wrapper ${className}`}>
      <IonButton className="la-btn" disabled={backMonthDisabled} fill="clear" onClick={handleMonthBackClick}>
        <IonIcon icon={chevronBackOutline} />
      </IonButton>
      <IonButton className="la-btn la-month-year-picker-button" color="primary" id={pickerId}>
        {`${selectedMonthText} ${year}`}
      </IonButton>
      <IonButton className="la-btn" disabled={forwardMonthDisabled} fill="clear" onClick={handleMonthForwardClick}>
        <IonIcon icon={chevronForwardOutline} />
      </IonButton>
      <IonPicker
        ref={pickerRef}
        buttons={[
          {
            text: t("Cancelar"),
            cssClass: "la-btn",
            role: "cancel"
          },
          {
            text: t("Aceptar"),
            cssClass: "la-btn",
            role: "select",
            handler: value => {
              onChange({ month: value.month.value, year: value.year.value });
            }
          }
        ]}
        columns={[
          {
            name: "month",
            selectedIndex: monthIndex,
            options: monthOptions.map((option, index) => {
              return {
                ...option,
                disabled: !canSelectFutureDates && yearIndex === maxYear - minYear && index >= currentMonth
              };
            })
          },
          {
            name: "year",
            selectedIndex: yearIndex,
            options: Array.from({ length: maxYear - minYear + 1 }, (v, k) => {
              const yearValue = minYear + k;
              return { text: yearValue.toString(), value: yearValue };
            })
          }
        ]}
        cssClass="la-month-year-picker"
        trigger={pickerId}
      />
    </div>
  );
};

MonthYearPicker.propTypes = {
  canSelectFutureDates: PropTypes.bool,
  className: PropTypes.string,
  maxYear: PropTypes.number,
  minYear: PropTypes.number,
  month: PropTypes.number,
  onChange: PropTypes.func,
  year: PropTypes.number
};

export default MonthYearPicker;
