
export interface ItodoParams {
    startDate?: Date;
    endDate?: Date;
    isCompleted?: boolean | null;
    limit?: number;
    nextCursor?: string | null ;
}

export interface ITodo {
    _id: string; 
    user: string;
    title: string;
    isCompleted: boolean;
    date: string;    
    _v?: number;
}

export interface ITodoResponse {
    success: boolean;
    data: {
        todos: ITodo[];
        hasNextPage: boolean;
        nextCursor: string | null;
    };
}


export interface IinputTodo {
    title: string;
    date: string | Date;
    time: string;
    isCompleted?: boolean;
}

export interface TimeGraph {
    [key: number | string ]: number[];
}

export interface IUpdateTodoParams {
  title?: string;
  date?: string;
  time?: string;
  isCompleted?: boolean;
}