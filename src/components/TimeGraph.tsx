import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import type { TimeGraph as TimeGraphType } from "../types/todo";

interface TimeGraphProps {
  localGraph: TimeGraphType;
  date: string | Date;
  isLoading: boolean;
  dropDownOpen?: boolean
  error: any;
  timeFormat: "24hrs" | "12hrs";
}

const TimeGraph = ({
  localGraph,
  date,
  isLoading,
  dropDownOpen = false,
  error,
  timeFormat,
}: TimeGraphProps) => {
  const [isOpen, setIsOpen] = useState(dropDownOpen);
  const [selectedHour, setSelectedHour] = useState<number>(0);

  const getHour = (hour: number) => {
    if (timeFormat === "24hrs") return hour;
    else if (hour === 0) return 12;
    else if (hour <= 12) return hour;
    else return hour - 12;
  };

  return (
    <div className="mt-12 border-t border-gray-100 pt-8 w-full max-w-3xl mx-auto mb-5">
      <div
        className="flex flex-col items-center text-center mb-8 cursor-pointer group"
        onClick={() => setIsOpen(!isOpen)}
      >
        <h3 className="text-xl font-bold text-gray-900 flex items-center gap-3">
          <div className="flex gap-1">
            <span className="w-1.5 h-4 bg-emerald-500 rounded-full"></span>
            <span className="w-1.5 h-4 bg-emerald-300 rounded-full"></span>
            <span className="w-1.5 h-4 bg-emerald-100 rounded-full"></span>
          </div>
          Activity Timeline
          <div className="text-gray-400 group-hover:text-black transition-colors">
            {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          </div>
        </h3>
        <p className="text-sm text-gray-500 mt-1">
          Visualizing tasks for{" "}
          {new Date(date).toLocaleDateString(undefined, {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
      </div>

      <div
        className={`flex flex-col gap-10 transition-all duration-500 ease-in-out overflow-hidden ${
          isOpen ? "max-h-[2000px]" : "max-h-0 pointer-events-none"
        }`}
      >
        {error ? (
          <div className="w-full bg-red-50 border border-red-100 p-8 rounded-2xl text-center flex flex-col items-center gap-3 animate-in fade-in slide-in-from-bottom-4">
            <div className="w-12 h-12 bg-red-100 text-red-600 rounded-full flex items-center justify-center">
              <span className="text-2xl">⚠️</span>
            </div>
            <h4 className="text-red-900 font-bold">Problem fetching timeline</h4>
            <p className="text-red-600 text-sm max-w-xs">
              Please reload the page or contact us if the issue persists.
            </p>
          </div>
        ) : (
          <>
            {/* Hours Grid Section */}
            <div
              className={`w-full bg-white p-6 rounded-2xl shadow-sm border border-gray-100 relative overflow-hidden transition-opacity duration-300 ${
                isOpen ? "opacity-100" : "opacity-0"
              }`}
            >
              {isLoading && (
                <div className="absolute inset-0 bg-white/60 backdrop-blur-[1px] z-50 flex items-center justify-center">
                  <div className="flex gap-2">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce"></div>
                  </div>
                </div>
              )}

              <div className="flex justify-between items-center mb-4">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                  {timeFormat === "12hrs" ? " 12-Hour Cycle" : " 24-Hour Cycle"}
                </span>
                <span className="text-[10px] text-gray-400 italic">
                  {isLoading ? "Fetching timeline..." : "Click an hour to see minutes"}
                </span>
              </div>

              <div
                className={`grid grid-cols-6 sm:grid-cols-8 md:grid-cols-12 gap-3 ${
                  isLoading ? "animate-pulse" : ""
                }`}
              >
                {Array.from({ length: 24 }).map((_, hour) => {
                  const hasTask = localGraph[hour] || localGraph[String(hour)];
                  const isSelected = selectedHour === hour;

                  return (
                    <button
                      key={hour}
                      type="button"
                      disabled={isLoading}
                      onClick={() => setSelectedHour(hour)}
                      className={`
                              relative group h-12 rounded-xl transition-all duration-300 flex flex-col items-center justify-center
                              ${
                                hasTask
                                  ? "bg-emerald-600 border-emerald-700 text-white shadow-md"
                                  : "bg-emerald-50 border-emerald-100 text-emerald-700"
                              }
                              ${
                                isSelected
                                  ? "ring-4 ring-emerald-500/20 scale-110 -translate-y-1 z-20 border-2"
                                  : "hover:scale-105 border"
                              }
                              ${
                                isLoading
                                  ? "bg-gray-100 border-gray-200 text-transparent"
                                  : ""
                              }
                            `}
                    >
                      <span
                        className={`text-xs font-bold ${
                          isLoading ? "invisible" : ""
                        }`}
                      >
                        {getHour(hour)}
                      </span>
                      <span
                        className={`text-[8px] opacity-60 font-medium ${
                          isLoading ? "invisible" : ""
                        }`}
                      >
                        {hour < 12 ? "AM" : "PM"}
                      </span>

                      {/* Tooltip */}
                      <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-900 text-white px-3 py-1.5 rounded-lg text-[10px] font-medium opacity-0 group-hover:opacity-100 transition-all pointer-events-none whitespace-nowrap shadow-xl z-30">
                        {timeFormat === "12hrs"
                          ? `${
                              getHour(hour) === 0 ? 12 : getHour(hour)
                            }:00 ${hour < 12 ? "AM" : "PM"}`
                          : `${hour.toString().padStart(2, "0")}:00`}{" "}
                        — {hasTask ? `${hasTask.length} tasks` : "no activity yet"}
                        <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-gray-900"></div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Minutes Grid Section */}
            <div
              className={`w-full transition-all duration-500 transform ${
                selectedHour !== null && isOpen
                  ? "translate-y-0 opacity-100"
                  : "translate-y-4 opacity-0 pointer-events-none"
              }`}
            >
              <div className="bg-gray-50/50 p-6 rounded-2xl border border-dashed border-gray-200 relative overflow-hidden">
                {isLoading && (
                  <div className="absolute inset-0 bg-gray-50/40 backdrop-blur-[1px] z-10"></div>
                )}
                <div className="flex justify-between items-center mb-6">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center text-emerald-600 font-bold border border-gray-100 ${
                        isLoading ? "animate-pulse bg-gray-200 border-gray-200" : ""
                      }`}
                    >
                      {isLoading ? "" : (selectedHour ?? "--")}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-gray-800">
                        Minute Distribution
                      </h4>
                      <p className="text-[10px] text-gray-500">
                        {isLoading
                          ? "Updating distribution..."
                          : "Drill-down view of the selected hour"}
                      </p>
                    </div>
                  </div>
                </div>

                <div
                  className={`grid grid-cols-10 sm:grid-cols-12 md:grid-cols-15 lg:grid-cols-20 gap-2 ${
                    isLoading ? "animate-pulse" : ""
                  }`}
                >
                  {Array.from({ length: 60 }).map((_, minute) => {
                    const hourData =
                      localGraph[selectedHour] || localGraph[String(selectedHour)];
                    const hasTaskInMinute = hourData?.includes(minute);

                    return (
                      <div
                        key={minute}
                        className={`
                                group relative aspect-square rounded-[4px] transition-all duration-300
                                ${
                                  hasTaskInMinute
                                    ? "bg-emerald-600 shadow-sm"
                                    : "bg-emerald-100 ring-1 ring-emerald-200"
                                }
                                ${
                                  isLoading
                                    ? "bg-gray-200 ring-gray-300"
                                    : "hover:z-10 hover:scale-125 cursor-help"
                                }
                              `}
                      >
                        {/* Tooltip */}
                        <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-900 text-white px-2 py-1 rounded text-[9px] opacity-0 group-hover:opacity-100 transition-all pointer-events-none whitespace-nowrap z-30">
                          {getHour(selectedHour) === 0 ? 12 : getHour(selectedHour)}:
                          {minute < 10 ? `0${minute}` : minute}{" "}
                          {selectedHour < 12 ? "AM" : "PM"}
                          {hasTaskInMinute ? " • Active Task" : ""}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Legend: represnetation of color meaning */}
            <div className="flex justify-center gap-8 py-4 bg-white rounded-full border border-gray-100 shadow-sm max-w-md mx-auto w-full">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-emerald-100 rounded border border-emerald-200"></div>
                <span className="text-[11px] font-bold text-gray-600 uppercase tracking-wider">
                  No Activity
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-emerald-600 rounded shadow-sm"></div>
                <span className="text-[11px] font-bold text-gray-600 uppercase tracking-wider">
                  Task Present
                </span>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default TimeGraph;