class Parfumes {
  constructor(db) {
    this.db = db;
  }
  async getParfumes() {
    const result = await this.db.query("SELECT * FROM parfumes");

    return result.rows ?? null;
  }
  toArray = (v) => {
  const arr = [v].flat().filter(Boolean);
  return arr.length ? arr : null;
  };
  async getFiltredParfumes(values){
    const {brand,category,gender,min_price,max_price}=values;
    const result = await this.db.query(
       `SELECT * FROM parfumes
       WHERE ($1::text[] IS NULL OR brand = ANY($1))
       AND ($2::text[] IS NULL OR category::text = ANY($2))
       AND ($3::text[] IS NULL OR gender::text = ANY($3))
       AND ($4::numeric IS NULL OR price >= $4)
       AND ($5::numeric IS NULL OR price <= $5)`,
       [
        this.toArray(brand),
        this.toArray(category),
        this.toArray(gender),
         min_price ?? null,
          max_price ?? null,
        ]
      );
      return result.rows ?? null;
  }
  async createParfume(data) {
    const {
      name,
      brand,
      description,
      price,
      volume,
      gender,
      category,
      imageUrl,
      stock,
    } = data;

    const result = await this.db.query(
      `INSERT INTO parfumes
        (name, brand, description, price, volume, gender, category, image_url, stock)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING *`,
      [
        name,
        brand,
        description,
        price,
        volume,
        gender,
        category,
        imageUrl,
        stock,
      ],
    );

    return result.rows[0] ?? null;
  }

  async updateParfume(id, data) {
    const {
      name,
      brand,
      description,
      price,
      volume,
      gender,
      category,
      imageUrl,
      stock,
    } = data;

    const result = await this.db.query(
      `UPDATE parfumes
     SET name = $1,
         brand = $2,
         description = $3,
         price = $4,
         volume = $5,
         gender = $6,
         category = $7,
         image_url = $8,
         stock = $9
     WHERE id = $10
     RETURNING *`,
      [
        name,
        brand,
        description,
        price,
        volume,
        gender,
        category,
        imageUrl,
        stock,
        id,
      ],
    );

    return result.rows[0];
  }

  async deleteParfume(id) {
    const result = await this.db.query(
      `DELETE FROM parfumes
     WHERE id = $1
     RETURNING *`,
      [id],
    );

    return result.rows[0];
  }
  async getParfumeById(id) {
    const result = await this.db.query(`SELECT * FROM parfumes WHERE id = $1`, [id])
    return result.rows[0] ?? null;
  }
}
export default Parfumes;
