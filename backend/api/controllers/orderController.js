import * as orderService from "../../service/orderService.js";
export const createOrderController=async(req,res)=>{
    const userId = req.user.id;
    console.log(userId,"Orders")
    const order = await orderService.createOrder(userId);
    res.status(201).json({order,message:"Замовлення успішно створено"});
}
export const getOrdersController = async (req,res)=>{
        const userId = req.user.id;
    const orders = await orderService.getOrdersByUser(userId);
    res.status(200).json({orders})
}