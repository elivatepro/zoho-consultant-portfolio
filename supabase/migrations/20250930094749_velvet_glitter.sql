/*
  # Create testimonials and services tables

  1. New Tables
    - `testimonials`
      - `id` (uuid, primary key)
      - `client_name` (text)
      - `company` (text)
      - `content` (text)
      - `rating` (integer)
      - `created_at` (timestamp)
    - `services`
      - `id` (uuid, primary key)
      - `title` (text)
      - `description` (text)
      - `icon` (text)
      - `features` (text array)
      - `detailed_description` (text)
      - `benefits` (text array)
      - `process` (text array)
      - `timeline` (text)
      - `pricing` (text)
      - `order_index` (integer)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on both tables
    - Add policies for public read access
    - Add policies for authenticated users to manage content
*/

-- Create testimonials table
CREATE TABLE IF NOT EXISTS testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  client_name text NOT NULL,
  company text NOT NULL,
  content text NOT NULL,
  rating integer NOT NULL DEFAULT 5 CHECK (rating >= 1 AND rating <= 5),
  created_at timestamptz DEFAULT now()
);

-- Create services table
CREATE TABLE IF NOT EXISTS services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  icon text NOT NULL DEFAULT 'Settings',
  features text[] NOT NULL DEFAULT '{}',
  detailed_description text NOT NULL,
  benefits text[] NOT NULL DEFAULT '{}',
  process text[] NOT NULL DEFAULT '{}',
  timeline text NOT NULL,
  pricing text NOT NULL,
  order_index integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;

-- Create policies for testimonials
CREATE POLICY "Anyone can view testimonials"
  ON testimonials
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authenticated users can manage testimonials"
  ON testimonials
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Create policies for services
CREATE POLICY "Anyone can view services"
  ON services
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authenticated users can manage services"
  ON services
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS testimonials_created_at_idx ON testimonials (created_at DESC);
CREATE INDEX IF NOT EXISTS services_order_index_idx ON services (order_index ASC);

-- Insert sample testimonials
INSERT INTO testimonials (client_name, company, content, rating) VALUES
('Sarah Johnson', 'TechStart Solutions', 'Working with this Zoho consultant transformed our entire sales process. The CRM implementation was flawless, and our team productivity increased by 40%. The level of expertise and attention to detail was exceptional.', 5),
('Michael Chen', 'Global Manufacturing Corp', 'The automation workflows created for our production processes have saved us countless hours of manual work. ROI was achieved within 3 months. Highly recommend for any serious Zoho implementation.', 5),
('Emily Rodriguez', 'Digital Marketing Agency', 'Fantastic integration work connecting our Zoho CRM with multiple marketing platforms. The seamless data flow has given us insights we never had before. Outstanding communication throughout the project.', 5),
('David Thompson', 'Healthcare Innovations LLC', 'Professional, knowledgeable, and reliable. The custom Zoho Creator applications developed for our workflow management have streamlined our operations significantly. Worth every penny.', 5);

-- Insert sample services
INSERT INTO services (title, description, icon, features, detailed_description, benefits, process, timeline, pricing, order_index) VALUES
('Zoho CRM Setup & Optimization', 'Complete CRM implementation with custom fields, workflows, and automation rules tailored to your sales process.', 'Settings', 
ARRAY['Custom module design', 'Sales pipeline optimization', 'Lead scoring automation', 'Reporting dashboards'],
'Transform your sales process with a fully customized Zoho CRM implementation. I design and configure every aspect of your CRM to match your unique business requirements, from custom fields and modules to advanced automation workflows.',
ARRAY['Increase sales productivity by 40-60%', 'Reduce manual data entry by 80%', 'Improve lead conversion rates by 35%', 'Get real-time sales insights and forecasting'],
ARRAY['Business requirements analysis and current system audit', 'Custom CRM design and module configuration', 'Sales pipeline optimization and automation setup', 'Data migration and integration with existing tools', 'Team training and ongoing support'],
'2-4 weeks', 'Starting from $2,500', 1),

('Process Automation', 'Streamline repetitive tasks and complex workflows with intelligent automation across all Zoho applications.', 'Workflow',
ARRAY['Workflow automation', 'Email campaigns', 'Document generation', 'Approval processes'],
'Eliminate manual work and reduce errors with intelligent process automation. I create custom workflows that handle everything from lead nurturing and document approvals to complex multi-step business processes.',
ARRAY['Save 20-30 hours per week on manual tasks', 'Reduce processing errors by 95%', 'Improve response times by 70%', 'Ensure consistent process execution'],
ARRAY['Process mapping and automation opportunity identification', 'Workflow design and logic development', 'Integration setup between Zoho applications', 'Testing and optimization of automated processes', 'Documentation and team training'],
'1-3 weeks', 'Starting from $1,800', 2),

('Third-Party Integrations', 'Seamlessly connect Zoho with your existing tools and platforms for unified business operations.', 'Link',
ARRAY['API development', 'Data synchronization', 'Custom connectors', 'Migration services'],
'Break down data silos by connecting Zoho with your existing business tools. I develop custom integrations that ensure seamless data flow between platforms, eliminating duplicate data entry and providing a unified view of your business.',
ARRAY['Eliminate data silos and duplicate entry', 'Achieve 100% data synchronization', 'Reduce integration maintenance by 60%', 'Get unified reporting across all platforms'],
ARRAY['Integration requirements analysis and API assessment', 'Custom connector development and testing', 'Data mapping and synchronization setup', 'Security implementation and compliance checks', 'Monitoring setup and ongoing maintenance'],
'2-5 weeks', 'Starting from $3,200', 3),

('Analytics & Reporting', 'Transform raw data into actionable insights with custom reports and real-time analytics dashboards.', 'BarChart3',
ARRAY['Custom reports', 'KPI dashboards', 'Data visualization', 'Performance tracking'],
'Make data-driven decisions with powerful analytics and reporting solutions. I create custom dashboards and reports that provide real-time insights into your business performance, helping you identify trends and opportunities.',
ARRAY['Improve decision-making speed by 50%', 'Identify revenue opportunities 3x faster', 'Reduce reporting time by 80%', 'Get predictive insights for better planning'],
ARRAY['Data analysis and KPI identification', 'Custom dashboard and report design', 'Data visualization and chart configuration', 'Automated reporting setup and scheduling', 'Training on report interpretation and usage'],
'1-2 weeks', 'Starting from $1,500', 4),

('Mobile Solutions', 'Optimize Zoho applications for mobile access and create custom mobile workflows for field teams.', 'Smartphone',
ARRAY['Mobile app configuration', 'Offline capabilities', 'Field service optimization', 'Mobile forms'],
'Empower your mobile workforce with optimized Zoho mobile solutions. I configure and customize Zoho mobile apps to work perfectly for field teams, sales representatives, and remote workers.',
ARRAY['Increase field team productivity by 45%', 'Enable offline work capabilities', 'Improve data accuracy with mobile forms', 'Reduce response times by 60%'],
ARRAY['Mobile workflow analysis and requirements gathering', 'Mobile app configuration and customization', 'Offline capability setup and testing', 'Mobile form design and deployment', 'Field team training and support'],
'1-3 weeks', 'Starting from $2,000', 5),

('Data Management', 'Comprehensive data cleanup, migration, and ongoing management to ensure data integrity and accessibility.', 'Database',
ARRAY['Data cleanup', 'Migration planning', 'Backup strategies', 'Data governance'],
'Ensure your business data is clean, organized, and accessible. I provide comprehensive data management services including cleanup, migration, backup strategies, and ongoing governance to maintain data quality.',
ARRAY['Improve data accuracy to 99.5%', 'Reduce data retrieval time by 70%', 'Ensure compliance with data regulations', 'Minimize risk of data loss'],
ARRAY['Data audit and quality assessment', 'Data cleanup and standardization', 'Migration planning and execution', 'Backup and recovery setup', 'Data governance policy implementation'],
'2-4 weeks', 'Starting from $2,200', 6);