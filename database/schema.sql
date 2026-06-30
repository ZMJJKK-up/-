CREATE DATABASE IF NOT EXISTS furniture_studio
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_unicode_ci;

USE furniture_studio;

CREATE TABLE IF NOT EXISTS products (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  name VARCHAR(120) NOT NULL,
  category VARCHAR(60) NOT NULL,
  material VARCHAR(120) NOT NULL,
  price DECIMAL(10, 2) NOT NULL DEFAULT 0,
  image_url VARCHAR(600) NOT NULL,
  description TEXT,
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS projects (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  title VARCHAR(160) NOT NULL,
  client_name VARCHAR(120) NOT NULL,
  project_type VARCHAR(80) NOT NULL,
  location VARCHAR(120) NOT NULL,
  budget DECIMAL(12, 2) NOT NULL DEFAULT 0,
  status ENUM('planning', 'designing', 'producing', 'installing', 'completed') NOT NULL DEFAULT 'planning',
  due_date DATE NULL,
  notes TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS inquiries (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  customer_name VARCHAR(100) NOT NULL,
  phone VARCHAR(40) NOT NULL,
  email VARCHAR(120),
  interest VARCHAR(120) NOT NULL,
  message TEXT,
  status ENUM('new', 'contacted', 'quoted', 'closed') NOT NULL DEFAULT 'new',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id)
);

INSERT INTO products (name, category, material, price, image_url, description, featured) VALUES
('云隐三人沙发', '客厅', '亚麻面料 / 白蜡木', 12800.00, 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80', '低矮比例与柔和包裹感，适合现代客厅与样板间。', TRUE),
('序列餐桌', '餐厅', '烟熏橡木 / 哑光金属', 9600.00, 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80', '克制线条与稳定结构，可支持 6-8 人用餐。', TRUE),
('栖木 lounge chair', '休闲椅', '黑胡桃木 / 真皮', 6800.00, 'https://images.unsplash.com/photo-1501045661006-fcebe0257c3f?auto=format&fit=crop&w=1200&q=80', '以人体工学倾角和自然皮革呈现阅读角的安静质感。', TRUE),
('素格床架', '卧室', '橡木 / 棉麻软包', 11200.00, 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80', '轻薄床屏与悬浮底座，让卧室保留通透呼吸感。', FALSE);

INSERT INTO projects (title, client_name, project_type, location, budget, status, due_date, notes) VALUES
('杭州湖畔别墅全屋定制', '林女士', '住宅全案', '杭州', 286000.00, 'designing', '2026-08-20', '重点跟进玄关柜与主卧衣帽间尺寸确认。'),
('上海静安精品酒店公区家具', '森屿酒店', '商业空间', '上海', 428000.00, 'producing', '2026-09-15', '大堂休闲椅需提前出样，面料色卡待客户复核。'),
('苏州办公室会客区升级', '云筑科技', '办公空间', '苏州', 118000.00, 'planning', '2026-07-28', '客户希望控制交付周期，优先推荐标准模块。');

INSERT INTO inquiries (customer_name, phone, email, interest, message, status) VALUES
('陈先生', '13800000001', 'chen@example.com', '客厅系列', '想了解云隐沙发不同面料的报价。', 'new'),
('Mia Zhang', '13900000002', 'mia@example.com', '商业项目', '酒店 30 间客房家具需要初步方案。', 'contacted');
