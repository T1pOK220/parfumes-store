export interface Parfume{
    id:number,
    name:string,
    price:number,
    brand:string,
    image_url:string,
    volume?:number,
    gender?:GenderEnum,
    category?:string
}
export type GenderEnum = "male"|"female"|"unisex";