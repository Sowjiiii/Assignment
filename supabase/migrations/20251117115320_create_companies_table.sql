/*
  # Create Companies Directory Schema

  ## Overview
  Creates a comprehensive companies table for storing business information with filtering and search capabilities.

  ## New Tables
  
  ### `companies`
  - `id` (uuid, primary key) - Unique identifier for each company
  - `name` (text, required) - Company name
  - `industry` (text, required) - Industry sector (Technology, Finance, Healthcare, etc.)
  - `location` (text, required) - Company location/city
  - `country` (text, required) - Country where company is based
  - `employees` (integer) - Number of employees
  - `founded_year` (integer) - Year the company was founded
  - `revenue` (text) - Annual revenue range
  - `website` (text) - Company website URL
  - `description` (text) - Brief company description
  - `logo_url` (text) - URL to company logo
  - `created_at` (timestamptz) - Record creation timestamp

  ## Security
  - Enable RLS on `companies` table
  - Add policy for public read access (directory is publicly viewable)

  ## Sample Data
  Includes 15+ diverse companies across different industries and locations for demonstration.
*/

CREATE TABLE IF NOT EXISTS companies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  industry text NOT NULL,
  location text NOT NULL,
  country text NOT NULL,
  employees integer DEFAULT 0,
  founded_year integer,
  revenue text,
  website text,
  description text,
  logo_url text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE companies ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view companies"
  ON companies
  FOR SELECT
  TO anon, authenticated
  USING (true);

INSERT INTO companies (name, industry, location, country, employees, founded_year, revenue, website, description, logo_url) VALUES
('TechVision Labs', 'Technology', 'San Francisco', 'USA', 450, 2015, '$50M - $100M', 'https://techvision.example.com', 'Leading AI and machine learning solutions provider for enterprise clients.', 'https://images.pexels.com/photos/1181373/pexels-photo-1181373.jpeg'),
('Global Finance Corp', 'Finance', 'New York', 'USA', 1200, 2008, '$500M+', 'https://globalfinance.example.com', 'International investment banking and wealth management services.', 'https://images.pexels.com/photos/259027/pexels-photo-259027.jpeg'),
('HealthCare Plus', 'Healthcare', 'Boston', 'USA', 850, 2012, '$100M - $250M', 'https://healthcareplus.example.com', 'Innovative healthcare technology and patient management systems.', 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg'),
('EcoEnergy Solutions', 'Energy', 'Berlin', 'Germany', 320, 2016, '$25M - $50M', 'https://ecoenergy.example.com', 'Renewable energy solutions and sustainable power systems.', 'https://images.pexels.com/photos/414837/pexels-photo-414837.jpeg'),
('Digital Marketing Pro', 'Marketing', 'London', 'UK', 180, 2018, '$10M - $25M', 'https://digitalmarketing.example.com', 'Full-service digital marketing agency specializing in social media and SEO.', 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg'),
('AutoTech Industries', 'Automotive', 'Tokyo', 'Japan', 2500, 2005, '$1B+', 'https://autotech.example.com', 'Automotive technology and electric vehicle manufacturing.', 'https://images.pexels.com/photos/3964341/pexels-photo-3964341.jpeg'),
('FoodChain Logistics', 'Logistics', 'Singapore', 'Singapore', 680, 2014, '$100M - $250M', 'https://foodchain.example.com', 'Supply chain management and cold storage solutions for food industry.', 'https://images.pexels.com/photos/1797428/pexels-photo-1797428.jpeg'),
('EduTech Learning', 'Education', 'Toronto', 'Canada', 240, 2017, '$25M - $50M', 'https://edutech.example.com', 'Online learning platforms and educational software development.', 'https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg'),
('CloudNet Systems', 'Technology', 'Seattle', 'USA', 890, 2011, '$250M - $500M', 'https://cloudnet.example.com', 'Cloud infrastructure and enterprise software solutions.', 'https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg'),
('Retail Innovation Co', 'Retail', 'Sydney', 'Australia', 540, 2013, '$50M - $100M', 'https://retailinnovation.example.com', 'E-commerce platforms and retail technology solutions.', 'https://images.pexels.com/photos/264636/pexels-photo-264636.jpeg'),
('BioPharm Research', 'Pharmaceutical', 'Zurich', 'Switzerland', 420, 2010, '$100M - $250M', 'https://biopharm.example.com', 'Biotechnology research and pharmaceutical development.', 'https://images.pexels.com/photos/3825527/pexels-photo-3825527.jpeg'),
('Smart Home Tech', 'Technology', 'Seoul', 'South Korea', 310, 2019, '$25M - $50M', 'https://smarthome.example.com', 'IoT devices and smart home automation systems.', 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg'),
('Green Agriculture', 'Agriculture', 'Amsterdam', 'Netherlands', 150, 2016, '$10M - $25M', 'https://greenagriculture.example.com', 'Sustainable farming technology and precision agriculture solutions.', 'https://images.pexels.com/photos/2132180/pexels-photo-2132180.jpeg'),
('FinTech Innovations', 'Finance', 'Hong Kong', 'China', 380, 2015, '$50M - $100M', 'https://fintech.example.com', 'Digital payment solutions and blockchain technology services.', 'https://images.pexels.com/photos/730547/pexels-photo-730547.jpeg'),
('Media Streaming Plus', 'Media', 'Los Angeles', 'USA', 620, 2014, '$250M - $500M', 'https://mediastreaming.example.com', 'Video streaming platform and content distribution network.', 'https://images.pexels.com/photos/1813466/pexels-photo-1813466.jpeg'),
('Quantum Computing Labs', 'Technology', 'Cambridge', 'UK', 95, 2020, '$5M - $10M', 'https://quantumcomputing.example.com', 'Cutting-edge quantum computing research and development.', 'https://images.pexels.com/photos/2599244/pexels-photo-2599244.jpeg'),
('Travel Tech Global', 'Travel', 'Dubai', 'UAE', 280, 2017, '$25M - $50M', 'https://traveltech.example.com', 'Travel booking platform and hospitality management software.', 'https://images.pexels.com/photos/1008155/pexels-photo-1008155.jpeg'),
('Cyber Security Pro', 'Technology', 'Tel Aviv', 'Israel', 190, 2018, '$10M - $25M', 'https://cybersecurity.example.com', 'Enterprise cybersecurity solutions and threat intelligence.', 'https://images.pexels.com/photos/5380642/pexels-photo-5380642.jpeg');