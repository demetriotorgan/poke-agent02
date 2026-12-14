export interface TypeReference{
    name:string;
    url:string;
};

export interface TypeSlot{
    slot:number;
    type:TypeReference;
};


export interface RawAPI{
    id:number;
    name:string;
    height:number;
    weight:number;
    types:TypeSlot[]
}