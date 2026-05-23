import { toLocalTimeGraph } from "../utils/dateConversions";
import type { TimeGraph as TimeGraphType } from "../types/todo";
import { useTodoPage  } from "../context/TodoPageContext";
import TimeGraph from "./TimeGraph";

const DisplayTimeGraph = ({
  TimeZone = "local",
  timeFormat = "12hrs",
}: {
  TimeZone?: "local" | "utc";
  timeFormat?: "24hrs" | "12hrs";
}) => {

  const { graph, date, isGraphLoading: isLoading, graphError: error } = useTodoPage();

  const localGraph: TimeGraphType = TimeZone === "local" ? toLocalTimeGraph(graph, date) : graph;

  return (
    <TimeGraph
      localGraph={localGraph}
      date={date}
      isLoading={isLoading}
      error={error}
      timeFormat={timeFormat}
      dropDownOpen={true}
    />
  );
};

export default DisplayTimeGraph;