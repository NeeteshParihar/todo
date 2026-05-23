import { useUpdateTodo } from "../context/UpdateTodoContext";
import TimeGraph from "./TimeGraph";
import { toLocalTimeGraph } from "../utils/dateConversions";

const DisplayTimeGraphInUpdate = ({
  timeFormat = "12hrs",
  TimeZone = "local",
}: {
  timeFormat?: "24hrs" | "12hrs";
  TimeZone?: "local" | "utc";
}) => {
  const {
    graph,
    date,
    isGraphLoading: isLoading,
    graphError: error,
  } = useUpdateTodo();

  const localGraph = TimeZone === "local" ? toLocalTimeGraph(graph, date) : graph;

  // For UpdateTodo, we might want to just show the graph for the date of the todo
  // We can assume local time for now as it's the default in DisplayTimeGraph
  // But wait, the context already provides the graph for the selected date.
  
  return (
    <TimeGraph
      localGraph={localGraph}
      date={date}
      isLoading={isLoading}
      error={error}
      timeFormat={timeFormat}
      dropDownOpen={false}
    />
  );
};

export default DisplayTimeGraphInUpdate;
