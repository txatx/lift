import { IonButton, IonIcon, IonLabel, IonPicker } from "@ionic/react";
import { chevronBackOutline, chevronForwardOutline } from "ionicons/icons";
import PropTypes from "prop-types";
import React, { useEffect, useId, useRef, useState } from "react";

import { formatDate } from "utils/formatters";

const DATE_SELECTORS = {
  DAY: "DAY",
  MONTH: "MONTH",
  YEAR: "YEAR"
};

const VARIANTS = {
  BUTTON: "BUTTON",
  FIELD: "FIELD"
};

const DatePicker = props => {
  const currentDay = new Date().getDate();
  const currentYear = new Date().getFullYear();
  const currentMonth = new Date().getMonth() + 1;
  const {
    canSelectFutureDates = false,
    className = "",
    dateSelectors = [DATE_SELECTORS.DAY, DATE_SELECTORS.MONTH, DATE_SELECTORS.YEAR],
    day = currentDay,
    disabled = false,
    label = "",
    maxYear = currentYear,
    minYear = 1900,
    month = currentMonth,
    onChange,
    showHandlers = false,
    variant = VARIANTS.BUTTON,
    year = currentYear
  } = props;
  const [dayIndex, setDayIndex] = useState(0);
  const [monthIndex, setMonthIndex] = useState(0);
  const [yearIndex, setYearIndex] = useState(0);

  const pickerRef = useRef(null);
  const pickerId = useId();

  useEffect(() => {
    function handlePickerColChange(event) {
      const data = event.detail;
      if (data.name === "day") {
        setDayIndex(data.selectedIndex);
      }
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
    setDayIndex(day - 1);
    setMonthIndex(month - 1);
    setYearIndex(year - minYear);
  }, [day, month, year, minYear]);

  function getIsLeapYear(y) {
    return y % 4 === 0 && y % 100 !== 0 || y % 400 === 0;
  }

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

  const dayOptions = [
    { month: 1, numberOfDays: 31 },
    { month: 2, numberOfDays: getIsLeapYear(minYear + yearIndex) ? 29 : 28 },
    { month: 3, numberOfDays: 31 },
    { month: 4, numberOfDays: 30 },
    { month: 5, numberOfDays: 31 },
    { month: 6, numberOfDays: 30 },
    { month: 7, numberOfDays: 31 },
    { month: 8, numberOfDays: 31 },
    { month: 9, numberOfDays: 30 },
    { month: 10, numberOfDays: 31 },
    { month: 11, numberOfDays: 30 },
    { month: 12, numberOfDays: 31 }
  ];

  const monthOptions = [
    { value: 1, text: "Enero" },
    { value: 2, text: "Febrero" },
    { value: 3, text: "Marzo" },
    { value: 4, text: "Abril" },
    { value: 5, text: "Mayo" },
    { value: 6, text: "Junio" },
    { value: 7, text: "Julio" },
    { value: 8, text: "Agosto" },
    { value: 9, text: "Septiembre" },
    { value: 10, text: "Octubre" },
    { value: 11, text: "Noviembre" },
    { value: 12, text: "Diciembre" }
  ];

  const selectedMonthText = monthOptions.find(option => option.value === month)?.text;
  const backMonthDisabled = disabled || year === minYear && month <= 1;
  const forwardMonthDisabled =
    disabled ||
    !canSelectFutureDates && year === maxYear && month >= currentMonth ||
    canSelectFutureDates && year === maxYear && month >= 12;

  const validDayOptions = Array.from(
    { length: dayOptions.find(option => option.month === monthIndex + 1)?.numberOfDays },
    (v, k) => {
      return {
        text: (k + 1).toString(),
        value: k + 1,
        disabled:
          !canSelectFutureDates &&
          yearIndex === maxYear - minYear &&
          monthIndex + 1 >= currentMonth &&
          k + 1 > currentDay
      };
    }
  );

  const validMonthOptions = monthOptions.map((option, index) => {
    return {
      ...option,
      disabled: !canSelectFutureDates && yearIndex === maxYear - minYear && index >= currentMonth
    };
  });

  return (
    <div className={`la-date-picker-wrapper ${className}`}>
      {variant === VARIANTS.BUTTON && (
        <React.Fragment>
          {showHandlers && (
            <IonButton className="la-btn" disabled={backMonthDisabled} fill="clear" onClick={handleMonthBackClick}>
              <IonIcon icon={chevronBackOutline} />
            </IonButton>
          )}
          <IonButton className="la-btn la-date-picker-button" color="primary" disabled={disabled} id={pickerId}>
            {`${selectedMonthText} ${year}`}
          </IonButton>
          {showHandlers && (
            <IonButton
              className="la-btn"
              disabled={forwardMonthDisabled}
              fill="clear"
              onClick={handleMonthForwardClick}
            >
              <IonIcon icon={chevronForwardOutline} />
            </IonButton>
          )}
        </React.Fragment>
      )}
      {variant === VARIANTS.FIELD && (
        <div className="la-date-picker-field">
          <IonLabel className="la-date-picker-field-label">{label}</IonLabel>
          <IonButton className="la-btn la-date-picker-field-btn" disabled={disabled} id={pickerId}>
            <div className="la-date-picker-field-btn-content">
              <IonLabel>{formatDate(new Date(year, month - 1, day))}</IonLabel>
            </div>
          </IonButton>
        </div>
      )}
      <IonPicker
        ref={pickerRef}
        buttons={[
          {
            text: "Cancelar",
            cssClass: "la-btn",
            role: "cancel"
          },
          {
            text: "Aceptar",
            cssClass: "la-btn",
            role: "select",
            handler: value => {
              onChange({ day: value.day?.value, month: value.month?.value, year: value.year?.value });
            }
          }
        ]}
        columns={[
          ...dateSelectors.includes(DATE_SELECTORS.DAY)
            ? [
              {
                name: "day",
                selectedIndex: dayIndex,
                options: validDayOptions
              }
            ]
            : [],

          ...dateSelectors.includes(DATE_SELECTORS.MONTH)
            ? [
              {
                name: "month",
                selectedIndex: monthIndex,
                options: validMonthOptions,
                cssClass: "la-date-picker-month-column"
              }
            ]
            : [],
          ...dateSelectors.includes(DATE_SELECTORS.YEAR)
            ? [
              {
                name: "year",
                selectedIndex: yearIndex,
                options: Array.from({ length: maxYear - minYear + 1 }, (v, k) => {
                  const yearValue = minYear + k;
                  return { text: yearValue.toString(), value: yearValue };
                })
              }
            ]
            : []
        ]}
        cssClass="la-date-picker"
        trigger={pickerId}
      />
    </div>
  );
};

DatePicker.propTypes = {
  canSelectFutureDates: PropTypes.bool,
  className: PropTypes.string,
  dateSelectors: PropTypes.arrayOf(PropTypes.oneOf([DATE_SELECTORS.DAY, DATE_SELECTORS.MONTH, DATE_SELECTORS.YEAR])),
  day: PropTypes.number,
  disabled: PropTypes.bool,
  label: PropTypes.string,
  maxYear: PropTypes.number,
  minYear: PropTypes.number,
  month: PropTypes.number,
  onChange: PropTypes.func,
  showHandlers: PropTypes.bool,
  variant: PropTypes.oneOf([VARIANTS.BUTTON, VARIANTS.FIELD]),
  year: PropTypes.number
};

DatePicker.Variants = VARIANTS;
DatePicker.DateSelectors = DATE_SELECTORS;

export default DatePicker;
