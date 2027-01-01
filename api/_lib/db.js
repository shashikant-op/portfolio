import mysql from "mysql2/promise";

const cached = globalThis._shashiMysql || { pool: null, schemaReady: false };
globalThis._shashiMysql = cached;

export function isDbConfigured() {
  return Boolean(
    process.env.DATABASE_URL ||
      process.env.connection_string ||
      (process.env.DB_HOST && process.env.DB_USERNAME && process.env.DB_PASSWORD)
  );
}

function getPoolConfig() {
  const ssl = {
    minVersion: "TLSv1.2",
    rejectUnauthorized: true,
  };

  if (process.env.DB_HOST && process.env.DB_USERNAME && process.env.DB_PASSWORD) {
    return {
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT || 4000),
      user: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_DATABASE || "test",
      ssl,
      waitForConnections: true,
      connectionLimit: 5,
      queueLimit: 0,
    };
  }

  const uri = process.env.DATABASE_URL || process.env.connection_string;
  return {
    uri,
    ssl,
    waitForConnections: true,
    connectionLimit: 5,
    queueLimit: 0,
  };
}

export async function getPool() {
  if (!isDbConfigured()) {
    throw new Error("Database env vars (DB_HOST/DB_USERNAME/DB_PASSWORD or DATABASE_URL) are not configured.");
  }

  if (!cached.pool) {
    const cfg = getPoolConfig();
    cached.pool = cfg.uri ? mysql.createPool(cfg.uri) : mysql.createPool(cfg);
  }

  if (!cached.schemaReady) {
    await ensureSchema(cached.pool);
    cached.schemaReady = true;
  }

  return cached.pool;
}

async function ensureSchema(pool) {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS letters (
      id VARCHAR(64) PRIMARY KEY,
      slug VARCHAR(120) NOT NULL UNIQUE,
      title VARCHAR(500) NOT NULL,
      subtitle TEXT,
      excerpt TEXT,
      category VARCHAR(120) DEFAULT 'Essays',
      author VARCHAR(160) DEFAULT 'Shashikant Sharma',
      date VARCHAR(20) NOT NULL,
      read_time VARCHAR(40) DEFAULT '3 min read',
      cover_image MEDIUMTEXT,
      cover_public_id VARCHAR(255) DEFAULT '',
      is_featured TINYINT(1) DEFAULT 0,
      is_popular TINYINT(1) DEFAULT 0,
      status ENUM('published', 'draft') DEFAULT 'published',
      likes INT DEFAULT 0,
      views INT DEFAULT 0,
      comments LONGTEXT,
      content LONGTEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS subscribers (
      id VARCHAR(64) PRIMARY KEY,
      email VARCHAR(255) NOT NULL UNIQUE,
      joined_at VARCHAR(20) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS settings (
      setting_key VARCHAR(120) PRIMARY KEY,
      setting_value LONGTEXT NOT NULL,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);
}

export function formatLetterRow(row) {
  let comments = [];
  if (row.comments) {
    try {
      comments = Array.isArray(row.comments)
        ? row.comments
        : JSON.parse(row.comments);
    } catch {
      comments = [];
    }
  }
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    subtitle: row.subtitle || "",
    excerpt: row.excerpt || "",
    category: row.category || "Essays",
    author: row.author || "Shashikant Sharma",
    date: row.date,
    readTime: row.read_time || "3 min read",
    coverImage: row.cover_image || "",
    coverPublicId: row.cover_public_id || "",
    isFeatured: Boolean(row.is_featured),
    isPopular: Boolean(row.is_popular),
    status: row.status === "draft" ? "draft" : "published",
    likes: Number(row.likes || 0),
    views: Number(row.views || 0),
    comments,
    content: row.content || "",
  };
}
