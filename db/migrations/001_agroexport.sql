-- AgroExport moduli — Neon PostgreSQL migratsiyasi (qo'shimcha, mavjud jadvallarni o'zgartirmaydi).
-- DIQQAT: yuklangan arxivda backend/DB sxemasi yo'q edi. Quyidagi FK'lar `users(id)` mavjud va
-- id ustuni BIGINT/INT ekaniga tayanadi. Ishga tushirishdan oldin haqiqiy sxema bilan solishtiring.
-- Rol nomi: users.role qiymati 'farmer' → 'exporter' (pastdagi 0-bo'lim, ehtiyotkorlik bilan).

BEGIN;

-- 0) Rol qayta nomlash (users.role TEXT/CHECK bo'lsa moslang; enum bo'lsa ALTER TYPE kerak)
-- UPDATE users SET role = 'exporter' WHERE role = 'farmer';

-- 1) Farmer ID: F-0001, F-0002 … avtomatik, takrorlanmas, o'zgarmas
CREATE SEQUENCE IF NOT EXISTS farmer_code_seq START 1;

CREATE TABLE IF NOT EXISTS farmers (
  id                     BIGSERIAL PRIMARY KEY,
  farmer_code            TEXT NOT NULL UNIQUE
                           DEFAULT 'F-' || lpad(nextval('farmer_code_seq')::text, 4, '0'),
  user_id                BIGINT REFERENCES users(id) ON DELETE SET NULL,
  full_name              TEXT NOT NULL,
  company_name           TEXT,
  phone                  TEXT,
  region                 TEXT NOT NULL,
  district               TEXT NOT NULL,
  address                TEXT,
  latitude               NUMERIC(9,6) CHECK (latitude  BETWEEN -90  AND 90),
  longitude              NUMERIC(9,6) CHECK (longitude BETWEEN -180 AND 180),
  export_readiness_score SMALLINT CHECK (export_readiness_score BETWEEN 0 AND 100),
  created_at             TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at             TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (user_id)                       -- bitta foydalanuvchi — bitta fermer profili
);

-- farmer_code o'zgarmasligi
CREATE OR REPLACE FUNCTION farmers_lock_code() RETURNS trigger AS $$
BEGIN
  IF NEW.farmer_code IS DISTINCT FROM OLD.farmer_code THEN
    RAISE EXCEPTION 'farmer_code o''zgartirib bo''lmaydi';
  END IF;
  RETURN NEW;
END $$ LANGUAGE plpgsql;
DROP TRIGGER IF EXISTS trg_farmers_lock_code ON farmers;
CREATE TRIGGER trg_farmers_lock_code BEFORE UPDATE ON farmers
  FOR EACH ROW EXECUTE FUNCTION farmers_lock_code();

CREATE TABLE IF NOT EXISTS farmer_products (
  id                 BIGSERIAL PRIMARY KEY,
  farmer_id          BIGINT NOT NULL REFERENCES farmers(id) ON DELETE CASCADE,
  product_name       TEXT NOT NULL,
  category           TEXT,
  variety            TEXT,
  quality_grade      TEXT CHECK (quality_grade IN ('export','first','second')),
  harvest_year       SMALLINT,
  total_quantity     NUMERIC(12,3) NOT NULL CHECK (total_quantity    >= 0),
  export_quantity    NUMERIC(12,3) NOT NULL CHECK (export_quantity   >= 0),  -- eksportga ajratilgan
  reserved_quantity  NUMERIC(12,3) NOT NULL DEFAULT 0 CHECK (reserved_quantity >= 0),
  available_quantity NUMERIC(12,3) GENERATED ALWAYS AS
                       (GREATEST(0, LEAST(total_quantity, export_quantity) - reserved_quantity)) STORED,
  unit               TEXT NOT NULL DEFAULT 'tonna',
  price              NUMERIC(12,2),
  currency           TEXT DEFAULT 'USD',
  storage_status     TEXT,
  export_status      TEXT,
  created_at         TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at         TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT reserved_within_stock CHECK (reserved_quantity <= LEAST(total_quantity, export_quantity)),
  UNIQUE (farmer_id, product_name, variety, harvest_year)
);
CREATE INDEX IF NOT EXISTS idx_fp_lookup ON farmer_products (lower(product_name), farmer_id);

CREATE TABLE IF NOT EXISTS farmer_logistics (
  id                      BIGSERIAL PRIMARY KEY,
  farmer_id               BIGINT NOT NULL UNIQUE REFERENCES farmers(id) ON DELETE CASCADE,
  warehouse_address       TEXT,
  transport_type          TEXT,
  transport_capacity      NUMERIC(10,2),
  delivery_available      BOOLEAN,
  estimated_delivery_days SMALLINT,
  logistics_notes         TEXT,
  created_at              TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at              TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS farmer_certificates (
  id          BIGSERIAL PRIMARY KEY,
  farmer_id   BIGINT NOT NULL REFERENCES farmers(id) ON DELETE CASCADE,
  name        TEXT NOT NULL,
  valid_until DATE,
  UNIQUE (farmer_id, name)
);

CREATE TABLE IF NOT EXISTS export_requests (
  id                      BIGSERIAL PRIMARY KEY,
  buyer_id                BIGINT NOT NULL REFERENCES users(id),
  product_name            TEXT NOT NULL,
  requested_quantity      NUMERIC(12,3) NOT NULL CHECK (requested_quantity > 0),
  destination_country     TEXT NOT NULL,
  quality_requirements    TEXT,
  certificate_requirements TEXT,
  target_price            NUMERIC(12,2),
  delivery_deadline       DATE,
  status                  TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open','confirmed','cancelled','fulfilled')),
  created_at              TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at              TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS export_request_matches (
  id                BIGSERIAL PRIMARY KEY,
  export_request_id BIGINT NOT NULL REFERENCES export_requests(id) ON DELETE CASCADE,
  farmer_id         BIGINT NOT NULL REFERENCES farmers(id),
  farmer_product_id BIGINT NOT NULL REFERENCES farmer_products(id),
  selected_quantity NUMERIC(12,3) NOT NULL CHECK (selected_quantity > 0),
  readiness_score   SMALLINT CHECK (readiness_score BETWEEN 0 AND 100),
  match_status      TEXT NOT NULL DEFAULT 'proposed' CHECK (match_status IN ('proposed','reserved','released')),
  created_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (export_request_id, farmer_product_id)
);

CREATE OR REPLACE FUNCTION confirm_export_request(p_request_id BIGINT) RETURNS void AS $$
DECLARE m RECORD; cur RECORD;
BEGIN
  PERFORM 1 FROM export_requests WHERE id = p_request_id AND status = 'open' FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'So''rov topilmadi yoki allaqachon tasdiqlangan'; END IF;

  FOR m IN
    SELECT * FROM export_request_matches
    WHERE export_request_id = p_request_id AND match_status = 'proposed'
    ORDER BY farmer_product_id
  LOOP
    SELECT * INTO cur FROM farmer_products WHERE id = m.farmer_product_id FOR UPDATE;
    IF cur.available_quantity < m.selected_quantity THEN
      RAISE EXCEPTION 'Mahsulot % uchun bo''sh miqdor yetarli emas (%, kerak %)',
        m.farmer_product_id, cur.available_quantity, m.selected_quantity;
    END IF;
    UPDATE farmer_products
       SET reserved_quantity = reserved_quantity + m.selected_quantity, updated_at = now()
     WHERE id = m.farmer_product_id;
    UPDATE export_request_matches SET match_status = 'reserved', updated_at = now() WHERE id = m.id;
  END LOOP;

  UPDATE export_requests SET status = 'confirmed', updated_at = now() WHERE id = p_request_id;
END $$ LANGUAGE plpgsql;

COMMIT;
