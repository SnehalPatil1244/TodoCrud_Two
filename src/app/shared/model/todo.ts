export interface ITodo {
    todoid: string;
    title: string;
    completed: boolean;
}

export interface ITodores {
    msg : string;
    data : ITodo
}