class CartRepository {
    constructor(db) {
        this.db = db;
    }
    async createCart(userId){
            const createCart = await this.db.query("INSERT INTO carts (user_id) VALUES($1)  RETURNING *",[userId]);
            return createCart.rows??null;
    }
    async getCart (id){
        const cart = await this.db.query("SELECT id FROM carts WHERE carts.user_id = $1",[id])
        return cart.rows[0] ?? null;
    }
    async getCartByUser(id) {
        const cart = await this.db.query("SELECT p.id,p.image_url,p.brand,p.name,p.price,ci.quantity,ci.id AS cart_item_id FROM carts c JOIN cart_items ci ON ci.cart_id = c.id JOIN parfumes p ON p.id = ci.parfume_id WHERE c.user_id = $1;",[id]);
       console.log(cart.rows,"Cart")
        return cart.rows ?? null;
    }
   async clearCart(id) {
    const cart = await this.db.query(
        `DELETE FROM cart_items ci
         USING carts c
         WHERE ci.cart_id = c.id
         AND c.user_id = $1
         RETURNING ci.*`,
        [id]
    );

    return cart.rows ?? [];
}
}
export default CartRepository;