class FavouritesRepository {
    constructor(db) {
        this.db = db;
    }

    async getAllByUser(userId) {
    const result = await this.db.query(
        `SELECT 
            p.*,
            f.id AS favorite_id,
            f.created_at AS favorite_created_at
         FROM parfumes AS p
         INNER JOIN favourites AS f ON p.id = f.parfume_id
         WHERE f.user_id = $1`,
        [userId]
    );

    console.log(result.rows);
    return result.rows;
}

    async addToFavourite(userId, parfumeId) {
        console.log("INSERT виконано")
        const result = await this.db.query(
            `INSERT INTO favourites (user_id, parfume_id)
             VALUES ($1, $2)
             RETURNING *`,
            [userId, parfumeId]
        );
        return result.rows ?? null;
    }

    async deleteFromFavourite(userId,perfumeId) {
        const result = await this.db.query(
            "DELETE FROM favourites WHERE user_id = $1 AND parfume_id = $2 RETURNING *",
            [userId,perfumeId]
        );
        return result.rows[0] ?? null;
    }
    async clearFavouritesByUser(userId){
        await this.db.query("DELETE FROM favourites WHERE user_id = $1",[userId]);
        return []; 
    }
}

export default FavouritesRepository;