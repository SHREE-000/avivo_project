const { pool } = require("../db/connection");

/**
 * GET /users
 * Fetches all users from the database with optional search filtering.
 *
 * Query params:
 *   - search (string): filters by first_name, last_name, company_name, role, or country
 *   - limit  (number): page size (default 30)
 *   - skip   (number): offset (default 0)
 */
const getUsers = async (req, res) => {
  try {
    const { search = "", limit = 30, skip = 0 } = req.query;

    const pageSize = Math.min(Math.max(parseInt(limit, 10) || 30, 1), 100);
    const offset = Math.max(parseInt(skip, 10) || 0, 0);

    let whereClauses = [];
    let params = [];

    if (search.trim()) {
      const term = `%${search.trim()}%`;
      whereClauses.push(
        "(first_name LIKE ? OR last_name LIKE ? OR company_name LIKE ? OR role LIKE ? OR country LIKE ?)"
      );
      params.push(term, term, term, term, term);
    }

    const whereSQL = whereClauses.length ? `WHERE ${whereClauses.join(" AND ")}` : "";

    // Count total for pagination metadata
    const [[{ total }]] = await pool.execute(
      `SELECT COUNT(*) AS total FROM users ${whereSQL}`,
      params
    );

    // Fetch paginated rows — use parameterized query to prevent SQL injection
    const [rows] = await pool.execute(
      `SELECT
         id, first_name, last_name, email, phone,
         age, gender, image_url,
         company_name, company_department, role,
         address_line, city, state, country, postal_code,
         created_at
       FROM users
       ${whereSQL}
       ORDER BY id ASC
       LIMIT ? OFFSET ?`,
      [...params, pageSize, offset]
    );

    const users = rows.map((r) => ({
      id: r.id,
      firstName: r.first_name,
      lastName: r.last_name,
      email: r.email,
      phone: r.phone,
      age: r.age,
      gender: r.gender,
      image: r.image_url,
      company: {
        name: r.company_name,
        department: r.company_department,
        title: r.role,
      },
      address: {
        address: r.address_line,
        city: r.city,
        state: r.state,
        country: r.country,
        postalCode: r.postal_code,
      },
    }));

    return res.json({
      users,
      total: Number(total),
      skip: offset,
      limit: pageSize,
    });
  } catch (err) {
    console.error("[getUsers] Error:", err.message);
    return res.status(500).json({ error: "Internal server error. Please try again later." });
  }
};

/**
 * GET /users/:id
 */
const getUserById = async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id) || id < 1) {
      return res.status(400).json({ error: "Invalid user ID." });
    }

    const [rows] = await pool.execute("SELECT * FROM users WHERE id = ? LIMIT 1", [id]);

    if (rows.length === 0) {
      return res.status(404).json({ error: "User not found." });
    }

    const r = rows[0];
    return res.json({
      id: r.id,
      firstName: r.first_name,
      lastName: r.last_name,
      email: r.email,
      phone: r.phone,
      age: r.age,
      gender: r.gender,
      image: r.image_url,
      company: {
        name: r.company_name,
        department: r.company_department,
        title: r.role,
      },
      address: {
        address: r.address_line,
        city: r.city,
        state: r.state,
        country: r.country,
        postalCode: r.postal_code,
      },
    });
  } catch (err) {
    console.error("[getUserById] Error:", err.message);
    return res.status(500).json({ error: "Internal server error." });
  }
};

module.exports = { getUsers, getUserById };
