# Sample data seed script for MongoDB

## Projects Collection

```json
[
  {
    "title": "Bitcoin Payment Gateway",
    "description": "A decentralized payment gateway for accepting Bitcoin payments with Lightning Network support.",
    "technologies": ["React", "Node.js", "Bitcoin Core", "Lightning Network"],
    "githubUrl": "https://github.com/username/bitcoin-gateway",
    "category": "bitcoin",
    "featured": true
  },
  {
    "title": "Blockchain Explorer",
    "description": "Real-time blockchain explorer for Bitcoin network with advanced analytics and transaction tracking.",
    "technologies": ["Next.js", "TypeScript", "Bitcoin RPC", "TailwindCSS"],
    "githubUrl": "https://github.com/username/blockchain-explorer",
    "category": "blockchain",
    "featured": true
  },
  {
    "title": "DeFi Portfolio Tracker",
    "description": "Track your cryptocurrency portfolio across multiple wallets and exchanges.",
    "technologies": ["React", "MongoDB", "Express", "Web3.js"],
    "githubUrl": "https://github.com/username/defi-tracker",
    "liveUrl": "https://defi-tracker.example.com",
    "category": "web",
    "featured": false
  }
]
```

## Contributions Collection

```json
[
  {
    "project": "BTCPay Server",
    "title": "Implement Lightning Network Support",
    "description": "Added support for Lightning Network payments to improve transaction speed and reduce fees for merchants.",
    "type": "feature",
    "prUrl": "https://github.com/btcpayserver/btcpayserver/pull/1234",
    "status": "merged",
    "linesAdded": 250,
    "linesDeleted": 30,
    "date": "2025-01-15"
  },
  {
    "project": "BTCPay Server",
    "title": "Fix Payment Confirmation Bug",
    "description": "Resolved issue with payment confirmation not showing up correctly in the merchant dashboard.",
    "type": "bugfix",
    "prUrl": "https://github.com/btcpayserver/btcpayserver/pull/1223",
    "status": "merged",
    "linesAdded": 50,
    "linesDeleted": 20,
    "date": "2025-01-10"
  },
  {
    "project": "BTCPay Server",
    "title": "Update API Documentation",
    "description": "Improved API documentation for payment webhook endpoints with examples and best practices.",
    "type": "documentation",
    "prUrl": "https://github.com/btcpayserver/btcpayserver/pull/1200",
    "status": "merged",
    "linesAdded": 120,
    "linesDeleted": 45,
    "date": "2025-01-05"
  }
]
```

## Achievements Collection

```json
[
  {
    "title": "Summer of Bitcoin 2025",
    "description": "Selected as a contributor for Summer of Bitcoin program to work on BTCPay Server and contribute to Bitcoin ecosystem.",
    "organization": "Summer of Bitcoin",
    "date": "2025-01-01",
    "category": "award",
    "link": "https://summerofbitcoin.org"
  },
  {
    "title": "Blockchain Hackathon Winner",
    "description": "First place in university-level blockchain hackathon for building a decentralized payment solution using Bitcoin.",
    "organization": "IIIT Lucknow",
    "date": "2024-11-15",
    "category": "hackathon"
  },
  {
    "title": "Bitcoin Developer Certification",
    "description": "Completed comprehensive Bitcoin development course covering protocol, scripting, and Lightning Network.",
    "organization": "Bitcoin Academy",
    "date": "2024-10-01",
    "category": "certification",
    "link": "https://bitcoin-academy.example.com/cert/12345"
  }
]
```

## How to Import Sample Data

### Method 1: Using MongoDB Compass
1. Open MongoDB Compass
2. Connect to your database
3. Create collections: `projects`, `contributions`, `achievements`
4. Import the JSON data into respective collections

### Method 2: Using mongoimport (CLI)
```bash
# Import projects
mongoimport --db portfolio --collection projects --file projects.json --jsonArray

# Import contributions
mongoimport --db portfolio --collection contributions --file contributions.json --jsonArray

# Import achievements
mongoimport --db portfolio --collection achievements --file achievements.json --jsonArray
```

### Method 3: Using Node.js Script
Create a file `backend/seed.js`:

```javascript
const mongoose = require('mongoose');
const Project = require('./models/Project');
const Contribution = require('./models/Contribution');
const Achievement = require('./models/Achievement');
require('dotenv').config();

const sampleData = {
  projects: [ /* paste projects JSON here */ ],
  contributions: [ /* paste contributions JSON here */ ],
  achievements: [ /* paste achievements JSON here */ ]
};

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    
    await Project.deleteMany({});
    await Contribution.deleteMany({});
    await Achievement.deleteMany({});
    
    await Project.insertMany(sampleData.projects);
    await Contribution.insertMany(sampleData.contributions);
    await Achievement.insertMany(sampleData.achievements);
    
    console.log('✅ Database seeded successfully');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
```

Run it with: `node backend/seed.js`
