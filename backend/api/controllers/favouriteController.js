import * as favouriteService from "../../service/favouriteService.js"
export const getAllFavouriteController = async (req, res) => {
     console.log(req.user.id,"id");
    const items = await favouriteService.getAllByUser(req.user.id);
    res.status(200).json({items,message:"Отримано успішно"})
} 
export const addToFavouriteController = async (req, res) => {
    console.log(req.body.id,req.user.id);
    const items = await favouriteService.addToFavourite(req.user.id, req.body.id);
    res.status(200).json({ items, message: "Додано в улюблені" });
}
export const deleteFromFavouriteController = async (req, res) => {
    const item = await favouriteService.deleteFromFavourite(req.user.id, req.body.id);
    res.status(200).json({item,message:"Видалено успішно"})
}
export const clearFavouritesController = async (req, res) => {
    console.log(req.user.id,"Clear");
    const items = await favouriteService.clearFavouritesByUser(req.user.id);
    res.status(200).json({items,message:"Очищено успішно"})
}
