const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Read deals data
const getDeals = () => {
  const data = fs.readFileSync(path.join(__dirname, 'data', 'deals.json'), 'utf8');
  return JSON.parse(data);
};

// Routes
app.get('/api/deals', (req, res) => {
  try {
    const { page = 1, limit = 6, search = '', category = '', location = '' } = req.query;
    const data = getDeals();
    let filteredDeals = data.deals;

    // Apply filters
    if (search) {
      filteredDeals = filteredDeals.filter(deal => 
        deal.title.toLowerCase().includes(search.toLowerCase()) ||
        deal.description.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category) {
      filteredDeals = filteredDeals.filter(deal => 
        deal.category.toLowerCase() === category.toLowerCase()
      );
    }

    if (location) {
      filteredDeals = filteredDeals.filter(deal => 
        deal.location.toLowerCase() === location.toLowerCase()
      );
    }

    // Pagination
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    const paginatedDeals = filteredDeals.slice(startIndex, endIndex);

    res.json({
      deals: paginatedDeals,
      totalDeals: filteredDeals.length,
      totalPages: Math.ceil(filteredDeals.length / limit),
      currentPage: parseInt(page)
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

app.get('/api/deals/:id', (req, res) => {
  try {
    const data = getDeals();
    const deal = data.deals.find(d => d.id === parseInt(req.params.id));
    
    if (!deal) {
      return res.status(404).json({ error: 'Deal not found' });
    }
    
    res.json(deal);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});