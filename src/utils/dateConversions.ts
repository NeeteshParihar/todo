

interface IGraph {
    [key: number | string]: number[];
}

export const toLocalTimeGraph = (graph: IGraph,
    date: string
): IGraph => {

    const localGraph: IGraph = {};
    const utcDate = new Date(date);

    for (const [HOUR, MINS] of Object.entries(graph)) {

        for (let min of MINS) {

            const utcDateCopy = new Date(utcDate);
            utcDateCopy.setUTCHours(Number(HOUR), min, 0, 0);

            const localHour = utcDateCopy.getHours();
            const localMinute = utcDateCopy.getMinutes();

            if (!localGraph[localHour]) {
                localGraph[localHour] = [];
            }
            localGraph[localHour].push(localMinute);

        }
    }

    return localGraph;
}
