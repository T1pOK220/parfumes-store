class UserRepository {
    constructor(db){
        this.db = db;
    }
    async registerUser(userData){
        const {first_name, last_name, email, password} = userData;
        const result = await this.db.query(
            `INSERT INTO users (first_name, last_name, email, password_hash) VALUES ($1, $2, $3, $4) RETURNING *`,
            [first_name, last_name, email, password]
        );
        return result.rows[0] ?? null;
    }
    async getUserByEmail(email){
        const result = await this.db.query(
            `SELECT * FROM users WHERE email = $1`,
            [email]
        );
        return result.rows[0] ?? null;
    }
    async getUserById(id){
        const result = await this.db.query(
            `SELECT * FROM users WHERE id = $1`,
            [id]
        );
        return result.rows[0] ?? null;
    }
    async updateUser(id, userData){
        const {first_name, last_name, email, password_hash} = userData;
        const result = await this.db.query(
        `UPDATE users SET first_name = COALESCE($1, first_name), last_name = COALESCE($2, last_name), email = COALESCE($3, email), password_hash = COALESCE($4, password_hash) WHERE id = $5 RETURNING *`,
            [first_name, last_name, email, password_hash, id]
        );
        return result.rows[0] ?? null;
    }

}
export default UserRepository;