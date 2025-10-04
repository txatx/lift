import { EXERCISES } from "app_constants";

export function formatDate(date) {
  const dateObject = new Date(date);

  if (dateObject) {
    const year = "" + dateObject.getFullYear();
    const month = ("" + (dateObject.getMonth() + 1)).padStart(2, "0");
    const day = ("" + dateObject.getDate()).padStart(2, "0");

    return `${year}/${month}/${day}`;
  }
}

export function formatWorkoutTime(startTime, finishTime) {
  const start = new Date(startTime);
  const finish = new Date(finishTime);

  if (start && finish) {
    const workoutTime = finish - start;
    const hours = Math.floor(workoutTime / 3600000)
      .toString()
      .padStart(1, "0");
    const minutes = Math.floor(workoutTime % 3600000 / 60000)
      .toString()
      .padStart(2, "0");
    const seconds = Math.floor(workoutTime % 60000 / 1000)
      .toString()
      .padStart(2, "0");
    const formattedTime = `${hours}:${minutes}:${seconds}`;
    return formattedTime;
  } else {
    return "";
  }
}

export function formatWeight(weight = 0) {
  return (
    weight.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " " + EXERCISES.FIELDS_UNITS[EXERCISES.FIELDS.WEIGHT]
  );
}

export function formatSwimTime(durationInSeconds) {
  if (durationInSeconds) {
    const hours = Math.floor(durationInSeconds / 3600)
      .toString()
      .padStart(1, "0");
    const minutes = Math.floor(durationInSeconds % 3600 / 60)
      .toString()
      .padStart(2, "0");
    const seconds = Math.floor(durationInSeconds % 60)
      .toString()
      .padStart(2, "0");
    return `${hours}:${minutes}:${seconds}`;
  } else {
    return "N/A";
  }
}

export function formatPace(paceInSeconds) {
  if (paceInSeconds) {
    const minutes = Math.floor(paceInSeconds / 60)
      .toString()
      .padStart(1, "0");
    const seconds = Math.floor(paceInSeconds % 60)
      .toString()
      .padStart(2, "0");
    return `${minutes}:${seconds} min/100m`;
  } else {
    return "N/A";
  }
}
