const COLORS_PALETTE = ["#F6BE07", "#52C5D1", "#EE4266", "#59C872"];

const cssColors = {
  darkTertiary: "#353c5a",
  white: "#ffffff"
};

export function getHighchartsOptions(series) {
  return {
    chart: {
      animation: false,
      backgroundColor: cssColors.darkTertiary,
      borderRadius: 10,
      spacing: [25, 5, 25, 5],
      type: "spline"
    },
    colors: COLORS_PALETTE,
    credits: {
      enabled: false
    },
    legend: {
      enabled: false
    },
    plotOptions: {
      series: {
        animation: false,
        marker: {
          enabled: true,
          symbol: "circle"
        }
      }
    },
    series,
    title: {
      text: ""
    },
    xAxis: {
      className: "la-graph-x-axis",
      labels: {
        style: {
          color: cssColors.white
        }
      },
      lineColor: cssColors.white,
      tickColor: cssColors.white,
      type: "datetime"
    },
    yAxis: {
      className: "la-graph-y-axis",
      labels: {
        style: {
          color: cssColors.white
        }
      },
      title: {
        text: ""
      }
    }
  };
}
