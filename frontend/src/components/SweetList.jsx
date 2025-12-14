import React, { useState, useEffect } from 'react';
import {
  Grid,
  Card,
  CardContent,
  CardMedia,
  CardActions,
  Typography,
  Button,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Box,
  Chip,
  CircularProgress,
  Snackbar,
  Alert,
  Pagination,
} from '@mui/material';
import { sweetService } from '../services/api';
import { useAuth } from '../context/AuthContext';

const categories = ['All', 'Chocolates', 'Candies', 'Pastries', 'Cookies', 'Desserts', 'Traditional'];

const SweetList = () => {
  const [sweets, setSweets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const { user } = useAuth();

  const itemsPerPage = 8;

  useEffect(() => {
    fetchSweets();
  }, [page, searchTerm, selectedCategory, minPrice, maxPrice]);

  const fetchSweets = async () => {
    setLoading(true);
    try {
      const params = {};
      if (searchTerm) params.name = searchTerm;
      if (selectedCategory !== 'All') params.category = selectedCategory;
      if (minPrice) params.minPrice = minPrice;
      if (maxPrice) params.maxPrice = maxPrice;

      const response = await sweetService.searchSweets(params);
      if (response.data.success) {
        setSweets(response.data.data);
        setTotalPages(Math.ceil(response.data.data.length / itemsPerPage));
      }
    } catch (error) {
      setSnackbar({
        open: true,
        message: 'Failed to fetch sweets',
        severity: 'error'
      });
    } finally {
      setLoading(false);
    }
  };

  const handlePurchase = async (sweetId, sweetName) => {
    try {
      const response = await sweetService.purchaseSweet(sweetId, 1);
      if (response.data.success) {
        setSnackbar({
          open: true,
          message: `Successfully purchased ${sweetName}`,
          severity: 'success'
        });
        fetchSweets();
      }
    } catch (error) {
      setSnackbar({
        open: true,
        message: error.response?.data?.message || 'Purchase failed',
        severity: 'error'
      });
    }
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const paginatedSweets = sweets.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Box sx={{ mb: 4, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
        <TextField
          label="Search by name"
          variant="outlined"
          size="small"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <FormControl size="small" sx={{ minWidth: 120 }}>
          <InputLabel>Category</InputLabel>
          <Select
            value={selectedCategory}
            label="Category"
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map((category) => (
              <MenuItem key={category} value={category}>
                {category}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <TextField
          label="Min Price"
          variant="outlined"
          size="small"
          type="number"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
          sx={{ width: 100 }}
        />
        <TextField
          label="Max Price"
          variant="outlined"
          size="small"
          type="number"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          sx={{ width: 100 }}
        />
        <Button variant="contained" onClick={fetchSweets}>
          Search
        </Button>
        <Button variant="outlined" onClick={() => {
          setSearchTerm('');
          setSelectedCategory('All');
          setMinPrice('');
          setMaxPrice('');
        }}>
          Clear
        </Button>
      </Box>

      {sweets.length === 0 ? (
        <Typography variant="h6" align="center" color="textSecondary">
          No sweets found
        </Typography>
      ) : (
        <>
          <Grid container spacing={3}>
            {paginatedSweets.map((sweet) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={sweet._id}>
                <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <CardMedia
                    component="img"
                    height="200"
                    image={`/images/${sweet.imageUrl}`}
                    alt={sweet.name}
                    sx={{ objectFit: 'cover' }}
                  />
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Typography gutterBottom variant="h6" component="h2">
                      {sweet.name}
                    </Typography>
                    <Chip
                      label={sweet.category}
                      size="small"
                      sx={{ mb: 1 }}
                      color="primary"
                      variant="outlined"
                    />
                    <Typography variant="body2" color="text.secondary" paragraph>
                      {sweet.description}
                    </Typography>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 'auto' }}>
                      <Typography variant="h6" color="primary">
                        ${sweet.price.toFixed(2)}
                      </Typography>
                      <Chip
                        label={`Stock: ${sweet.quantity}`}
                        color={sweet.quantity > 10 ? 'success' : sweet.quantity > 0 ? 'warning' : 'error'}
                        size="small"
                      />
                    </Box>
                  </CardContent>
                  <CardActions>
                    <Button
                      fullWidth
                      variant="contained"
                      color="primary"
                      disabled={sweet.quantity === 0 || !user}
                      onClick={() => handlePurchase(sweet._id, sweet.name)}
                    >
                      {sweet.quantity === 0 ? 'Out of Stock' : 'Purchase'}
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>
          <Box display="flex" justifyContent="center" mt={4}>
            <Pagination
              count={totalPages}
              page={page}
              onChange={(event, value) => setPage(value)}
              color="primary"
            />
          </Box>
        </>
      )}

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default SweetList;