// backend/seed-data.js
// Run with: node seed-data.js
// This file helps populate the database with sample deals for testing

require('dotenv').config();
const mongoose = require('mongoose');
const Deal = require('./src/models/Deal');

const sampleDeals = [
  {
    title: 'AWS Startup Credits',
    description: 'Get up to $5,000 in AWS credits to use for compute, storage, and database services. Valid for 2 years.',
    category: 'cloud-services',
    partner: {
      name: 'Amazon Web Services',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg',
      website: 'https://aws.amazon.com'
    },
    discount: 100,
    value: 'Up to $5,000',
    accessLevel: 'public',
    eligibilityRequirements: 'Founded in last 7 years, less than $100M funding',
    terms: 'Credits valid for 24 months. Cannot be transferred.',
    claimUrl: 'https://aws.amazon.com/activate',
    isActive: true
  },
  {
    title: 'DigitalOcean Credits',
    description: 'Receive $200 in platform credits for your first 60 days. Perfect for hosting and scaling apps.',
    category: 'cloud-services',
    partner: {
      name: 'DigitalOcean',
      logo: 'https://www.digitalocean.com/_next/static/media/DO_Logo_Horizontal_Blue-3LqRWIch_Z2CvzrSsvNHJO.svg',
      website: 'https://digitalocean.com'
    },
    discount: 100,
    value: '$200 in credits',
    accessLevel: 'public',
    eligibilityRequirements: 'Startup in early-stage',
    terms: 'Credits expire after 60 days if not used.',
    claimUrl: 'https://www.digitalocean.com/startup',
    isActive: true
  },
  {
    title: 'Stripe Premium Support',
    description: '50% discount on Stripe processing fees for 6 months plus dedicated support.',
    category: 'productivity',
    partner: {
      name: 'Stripe',
      logo: 'https://images.ctfassets.net/fzn2n1nzqd93/stripe-mark-blue/11ac4e4601311600488c71e9ef7dccd9/stripe-mark-blue.svg',
      website: 'https://stripe.com'
    },
    discount: 50,
    value: 'Up to 50% savings',
    accessLevel: 'verified-only',
    eligibilityRequirements: 'Verified founders only. Payment processing business.',
    terms: 'Discount applied for 6 months from activation date.',
    claimUrl: 'https://stripe.com/startup',
    isActive: true
  },
  {
    title: 'HubSpot Free CRM + Marketing Tools',
    description: 'Free HubSpot CRM suite including email, forms, and marketing automation for your sales team.',
    category: 'marketing',
    partner: {
      name: 'HubSpot',
      logo: 'https://www.hubspot.com/hubfs/IframeSrc/HubSpot-Logo-1.svg',
      website: 'https://hubspot.com'
    },
    discount: 100,
    value: 'Free tier access',
    accessLevel: 'public',
    eligibilityRequirements: 'No specific requirements',
    terms: 'Free tier limited to 3 users and basic features.',
    claimUrl: 'https://www.hubspot.com/startup',
    isActive: true
  },
  {
    title: 'Mixpanel Analytics Pro',
    description: 'Advanced analytics and product insights with up to $1,000 monthly event volume for free.',
    category: 'analytics',
    partner: {
      name: 'Mixpanel',
      logo: 'https://mixpanel.com/static/Mixpanel%20Icon.svg',
      website: 'https://mixpanel.com'
    },
    discount: 100,
    value: 'Pro plan discount',
    accessLevel: 'verified-only',
    eligibilityRequirements: 'Verified startup founders',
    terms: 'Limited to qualified startups. Review process required.',
    claimUrl: 'https://mixpanel.com/startups',
    isActive: true
  },
  {
    title: 'GitHub Pro for Teams',
    description: 'Free GitHub Pro for up to 5 team members including advanced CI/CD and security features.',
    category: 'productivity',
    partner: {
      name: 'GitHub',
      logo: 'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png',
      website: 'https://github.com'
    },
    discount: 100,
    value: 'Pro tier free',
    accessLevel: 'public',
    eligibilityRequirements: 'Valid GitHub account',
    terms: 'Free for 1 year, then renewal required.',
    claimUrl: 'https://github.com/nonprofit',
    isActive: true
  },
  {
    title: 'Figma Design Suite',
    description: 'Free Figma Professional tier with unlimited design projects and sharing for your team.',
    category: 'productivity',
    partner: {
      name: 'Figma',
      logo: 'https://www.figma.com/favicon.ico',
      website: 'https://figma.com'
    },
    discount: 100,
    value: 'Pro plan free',
    accessLevel: 'public',
    eligibilityRequirements: 'Startup team of up to 10 designers',
    terms: 'Free for 1 year. Team collaboration included.',
    claimUrl: 'https://figma.com/startups',
    isActive: true
  },
  {
    title: 'SendGrid Email API Credits',
    description: 'Get $500 in SendGrid email credits to send transactional and marketing emails at scale.',
    category: 'marketing',
    partner: {
      name: 'SendGrid',
      logo: 'https://sendgrid.com/brand/sendgrid-logo.png',
      website: 'https://sendgrid.com'
    },
    discount: 100,
    value: '$500 credits',
    accessLevel: 'public',
    eligibilityRequirements: 'Valid business email',
    terms: 'Credits valid for 12 months. Enough for ~250K emails.',
    claimUrl: 'https://sendgrid.com/startup',
    isActive: true
  },
  {
    title: 'Slack for Startups',
    description: '50% discount on Slack Pro for 1 year. Perfect for team communication and collaboration.',
    category: 'productivity',
    partner: {
      name: 'Slack',
      logo: 'https://a.slack-edge.com/80588/marketing/img/icons/icon_slack_hash_colored.png',
      website: 'https://slack.com'
    },
    discount: 50,
    value: 'Up to 50% off',
    accessLevel: 'verified-only',
    eligibilityRequirements: 'Verified founder accounts',
    terms: 'Discount for 1 year. Up to 50 team members.',
    claimUrl: 'https://slack.com/startups',
    isActive: true
  },
  {
    title: 'Intercom Customer Communication Platform',
    description: 'Free Intercom Pro plan for 6 months including live chat, email marketing, and automation.',
    category: 'marketing',
    partner: {
      name: 'Intercom',
      logo: 'https://www.intercom.com/favicon.ico',
      website: 'https://intercom.com'
    },
    discount: 100,
    value: 'Pro plan free',
    accessLevel: 'verified-only',
    eligibilityRequirements: 'Early-stage startup verification',
    terms: 'Free for 6 months. Full Pro features included.',
    claimUrl: 'https://intercom.com/startups',
    isActive: true
  }
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✓ Connected to MongoDB');

    // Clear existing deals
    await Deal.deleteMany({});
    console.log('✓ Cleared existing deals');

    // Insert sample deals
    const inserted = await Deal.insertMany(sampleDeals);
    console.log(`✓ Inserted ${inserted.length} sample deals`);

    console.log('\nSample deals created:');
    inserted.forEach(deal => {
      console.log(`  - ${deal.title} (${deal.accessLevel})`);
    });

    process.exit(0);
  } catch (error) {
    console.error('✗ Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
