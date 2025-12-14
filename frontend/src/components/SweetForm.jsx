import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  CircularProgress,
} from '@mui/material';
import { sweetService } from '../services/api';
import { toast } from 'react-toastify';

const categories = ['Chocolates', 'Candies', 'Pastries', 'Cookies', 'Desserts', 'Traditional'];

const SweetForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    category: 'Chocolates',
    description: '',
    price: '',
    quantity: '',
    imageUrl: 'default-sweet.jpg'
  });

  useEffect(() => {
    if (id) {
      fetchSweet();
    }
  }, [id]);

  const fetchSweet = async () => {
    setLoading(true);
    try {
      const response = await sweetService.getSweet(id);
      if (response.data.success) {
        setFormData({
          name: response.data.data.name,
          category: response.data.data.category,
          description: response.data.data.description || '',
          price: response.data.data.price.toString(),
          quantity: response.data.data.quantity.toString(),
          imageUrl: response.data.data.imageUrl || 'default-sweet.jpg'
        });
      }
    } catch (error) {
      toast.error('Failed to fetch sweet details');
      navigate('/admin');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = {
        ...formData,
        price: parseFloat(formData.price),
        quantity: parseInt(formData.quantity)
      };

      if (id) {
        await sweetService.updateSweet(id, data);
        toast.success('Sweet updated successfully!');
      } else {
        await sweetService.createSweet(data);
        toast.success('Sweet added successfully!');
      }
      navigate('/admin');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Operation failed');
    } finally {
      setLoading(false);
    }
  };

  if (loading && id) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="md">
      <Paper elevation={3} sx={{ p: 4, mt: 4 }}>
        <Typography variant="h5" gutterBottom>
          {id ? 'Edit Sweet' : 'Add New Sweet'}
        </Typography>
        <Box component="form" onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Sweet Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            margin="normal"
            required
          />
          <FormControl fullWidth margin="normal" required>
            <InputLabel>Category</InputLabel>
            <Select
              name="category"
              value={formData.category}
              onChange={handleChange}
              label="Category"
            >
              {categories.map((category) => (
                <MenuItem key={category} value={category}>
                  {category}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <TextField
            fullWidth
            label="Description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            margin="normal"
            multiline
            rows={3}
          />
          <TextField
            fullWidth
            label="Price"
            name="price"
            type="number"
            value={formData.price}
            onChange={handleChange}
            margin="normal"
            required
            inputProps={{ min: 0, step: 0.01 }}
          />
          <TextField
            fullWidth
            label="Quantity"
            name="quantity"
            type="number"
            value={formData.quantity}
            onChange={handleChange}
            margin="normal"
            required
            inputProps={{ min: 0 }}
          />
          <TextField
            fullWidth
            label="Image URL"
            name="imageUrl"
            value={formData.imageUrl}
            onChange={handleChange}
            margin="normal"
            placeholder="default-sweet.jpg"
          />
          <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
            <Button
              type="submit"
              variant="contained"
              color="primary"
              disabled={loading}
            >
              {loading ? 'Processing...' : id ? 'Update Sweet' : 'Add Sweet'}
            </Button>
            <Button
              variant="outlined"
              onClick={() => navigate('/admin')}
            >
              Cancel
            </Button>
          </Box>
        </Box>
      </Paper>
    </Container>
  );
};

export default SweetForm;