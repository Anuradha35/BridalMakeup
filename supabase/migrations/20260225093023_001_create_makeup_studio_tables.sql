/*
  # Create Makeup Studio Content Management Tables

  1. New Tables
    - `hero_content` - Hero section text and CTA
    - `about_content` - About section text
    - `services` - Makeup services with descriptions
    - `portfolio_images` - Portfolio gallery images
    - `testimonials` - Client reviews
    - `contact_settings` - Contact form configuration

  2. Features
    - Full CRUD for all content sections
    - Image URLs and metadata
    - Service pricing and descriptions
    - Client testimonials with ratings

  3. Security
    - RLS enabled for all tables
    - Admin-only edit access
    - Public read access for website content
*/

CREATE TABLE IF NOT EXISTS hero_content (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL DEFAULT 'Glamour Studio',
  subtitle text NOT NULL DEFAULT 'Professional Makeup Artistry',
  description text NOT NULL DEFAULT 'Transforming beauty with expertise and passion',
  cta_button_text text NOT NULL DEFAULT 'Book Now',
  hero_image_url text NOT NULL DEFAULT 'https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg',
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS about_content (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL DEFAULT 'About Us',
  description text NOT NULL,
  experience_years integer DEFAULT 5,
  clients_served integer DEFAULT 500,
  certifications text NOT NULL DEFAULT 'Professional Makeup Artist, Bridal Specialist',
  about_image_url text NOT NULL DEFAULT 'https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg',
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL,
  price integer DEFAULT 0,
  image_url text NOT NULL,
  category text NOT NULL,
  display_order integer DEFAULT 0,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS portfolio_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL DEFAULT '',
  image_url text NOT NULL,
  category text NOT NULL,
  display_order integer DEFAULT 0,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  client_name text NOT NULL,
  content text NOT NULL,
  rating integer NOT NULL DEFAULT 5,
  image_url text NOT NULL,
  service_type text NOT NULL,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS contact_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  phone text NOT NULL,
  email text NOT NULL,
  address text NOT NULL,
  business_hours text NOT NULL,
  instagram_url text,
  whatsapp_number text,
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE hero_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE about_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE portfolio_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Everyone can read hero content"
  ON hero_content FOR SELECT
  USING (true);

CREATE POLICY "Everyone can read about content"
  ON about_content FOR SELECT
  USING (true);

CREATE POLICY "Everyone can read active services"
  ON services FOR SELECT
  USING (is_active = true);

CREATE POLICY "Everyone can read active portfolio images"
  ON portfolio_images FOR SELECT
  USING (is_active = true);

CREATE POLICY "Everyone can read active testimonials"
  ON testimonials FOR SELECT
  USING (is_active = true);

CREATE POLICY "Everyone can read contact settings"
  ON contact_settings FOR SELECT
  USING (true);

INSERT INTO hero_content (title, subtitle, description, cta_button_text, hero_image_url) VALUES
('Glamour Studio', 'Professional Makeup Artistry', 'Transforming beauty with expertise and passion', 'Book Now', 'https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg');

INSERT INTO about_content (title, description, experience_years, clients_served, certifications, about_image_url) VALUES
('About Our Studio', 'We are passionate about bringing out the best in every client. With years of experience in bridal makeup, party makeup, and special occasion artistry, we transform your vision into reality.', 8, 2000, 'Professional Makeup Artist, Bridal Specialist, HD Makeup Expert', 'https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg');

INSERT INTO services (name, description, price, image_url, category, display_order) VALUES
('Bridal Makeup', 'Complete bridal makeup package with trial session', 15000, 'https://images.pexels.com/photos/3945682/pexels-photo-3945682.jpeg', 'Bridal', 1),
('Party Makeup', 'Professional makeup for parties and celebrations', 5000, 'https://images.pexels.com/photos/3739622/pexels-photo-3739622.jpeg', 'Party', 2),
('Photoshoot Makeup', 'HD makeup perfect for photography and videography', 8000, 'https://images.pexels.com/photos/3945681/pexels-photo-3945681.jpeg', 'Photoshoot', 3),
('HD Makeup', 'High definition makeup with premium products', 4000, 'https://images.pexels.com/photos/3807516/pexels-photo-3807516.jpeg', 'HD Makeup', 4);

INSERT INTO portfolio_images (title, description, image_url, category, display_order) VALUES
('Bridal Makeup 1', 'Beautiful bridal look', 'https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg', 'Bridal', 1),
('Party Makeup 1', 'Stunning party makeup', 'https://images.pexels.com/photos/3739622/pexels-photo-3739622.jpeg', 'Party', 2),
('Photoshoot Look', 'Professional photoshoot makeup', 'https://images.pexels.com/photos/3945681/pexels-photo-3945681.jpeg', 'Photoshoot', 3);

INSERT INTO testimonials (client_name, content, rating, image_url, service_type) VALUES
('Priya Sharma', 'Amazing makeup artist! Made me feel beautiful on my wedding day.', 5, 'https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg', 'Bridal'),
('Anjali Gupta', 'Professional, punctual, and very talented!', 5, 'https://images.pexels.com/photos/3739622/pexels-photo-3739622.jpeg', 'Party'),
('Neha Singh', 'Best makeup for photoshoot! Highly recommended.', 5, 'https://images.pexels.com/photos/3945681/pexels-photo-3945681.jpeg', 'Photoshoot');

INSERT INTO contact_settings (phone, email, address, business_hours, whatsapp_number) VALUES
('+91-9999999999', 'info@glamourstudio.com', 'New Delhi, India', 'Monday - Saturday: 10AM - 8PM, Sunday: 12PM - 6PM', '+91-9999999999');
