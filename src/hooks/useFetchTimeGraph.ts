import { useState, useRef, useEffect, useCallback } from "react";

import type { TimeGraph } from "../types/todo";
import { getTodoDateGraph } from "../services/todo";

export interface IUseFetchTimeGraph {
    isGraphLoading: boolean;
    error: string | null;
    graph: TimeGraph;
    setGraph: React.Dispatch<React.SetStateAction<TimeGraph>>;
}

export const useFetchTimeGraph = (date: string): IUseFetchTimeGraph => {

    const [graph, setGraph] = useState<TimeGraph>({});
    const [isGraphLoading, setIsGraphLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const timerId = useRef<null | any>(null);

    const getTodoGraph = useCallback(async () => {
        setIsGraphLoading(true);
        try {
            const res = await getTodoDateGraph(date);
            if (!res.success) throw new Error("Network response not ok");
            setGraph(res.data.graph);
        } catch (err: any) {
            if (err instanceof Error) setError(err.message);
            else setError("Something went wrong please refresh the page!");
            console.log(err?.response?.data?.message);
        } finally {
            setIsGraphLoading(false);
        }
    }, [date])

    useEffect(() => {
        if (timerId.current) clearTimeout(timerId.current);

        setIsGraphLoading(true); // Show loading immediately when date changes
        timerId.current = setTimeout(() => {
            getTodoGraph()
        }, 2000);

        return () => clearTimeout(timerId.current);
    }, [date]);

    return { isGraphLoading, error, graph, setGraph };

}