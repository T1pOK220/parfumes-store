class CartItemRepository {
    constructor(db) {
        this.db = db;
    }
    async addCartItem(cartId, parfumeId, quantity = 1) {
  try {
    const result = await this.db.query(
      `INSERT INTO cart_items (cart_id, parfume_id, quantity)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [cartId, parfumeId, quantity]
    );
    console.log(result.rows,"ADDTOCART");
    return result.rows[0] ?? null;
  } catch (err) {
    console.log(err.column, err.table, err.detail);
    throw err;
  }
}
    async deleteFromCartItem(cartId, cartItemId) {
       const result = await this.db.query(
  `DELETE FROM cart_items WHERE id = $1 AND cart_id = $2 RETURNING *`,
  [cartItemId, cartId]
);
        return result.rows ?? null;
    }
    async changeItemQuantity(quantity,cartItemId,userId) {
        console.log(quantity,cartItemId,userId,"Change Params")
        const result = await this.db.query(`UPDATE cart_items ci SET quantity = $1 FROM carts c WHERE ci.cart_id = c.id AND c.user_id = $2 AND ci.id = $3 RETURNING ci.*;`, [quantity,userId,cartItemId]);
        return result.rows ?? null;
    }
}
export default CartItemRepository;