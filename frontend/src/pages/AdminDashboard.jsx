import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import {
    Container,
    Grid,
    Card,
    CardContent,
    Typography,
    Box,
    Button,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    IconButton,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    MenuItem,
    Chip,
    Tabs,
    Tab,
} from '@mui/material';
import {
    Add,
    Edit,
    Delete,
    Inventory,
    TrendingUp,
    ShoppingBag,
    Category,
} from '@mui/icons-material';
import { sweetService } from '../services/api';
import { toast } from 'react-toastify';

const categories = ['Chocolates', 'Candies', 'Pastries', 'Cookies', 'Desserts', 'Traditional'];

const AdminDashboard = () => {
    const navigate = useNavigate();
    const { isAdmin } = useAuth();
    const [sweets, setSweets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [tabValue, setTabValue] = useState(0);

    // Add Sweet Dialog
    const [addDialog, setAddDialog] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        category: '',
        description: '',
        price: '',
        quantity: '',
    });

    // Edit Sweet Dialog
    const [editDialog, setEditDialog] = useState(false);
    const [editSweet, setEditSweet] = useState(null);

    // Restock Dialog
    const [restockDialog, setRestockDialog] = useState(false);
    const [restockSweet, setRestockSweet] = useState(null);
    const [restockQuantity, setRestockQuantity] = useState('');

    // Delete Dialog
    const [deleteDialog, setDeleteDialog] = useState(false);
    const [deleteSweet, setDeleteSweet] = useState(null);

    useEffect(() => {
        if (!isAdmin()) {
            navigate('/dashboard');
            toast.error('Access denied. Admin only.');
        } else {
            fetchSweets();
        }
    }, []);

    const fetchSweets = async () => {
        try {
            const response = await sweetService.getAllSweets();
            setSweets(response.data.data);
            setLoading(false);
        } catch (error) {
            toast.error('Failed to fetch sweets');
            setLoading(false);
        }
    };

    const handleAddSweet = async () => {
        try {
            await sweetService.createSweet(formData);
            toast.success('Sweet added successfully');
            setAddDialog(false);
            setFormData({ name: '', category: '', description: '', price: '', quantity: '' });
            fetchSweets();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to add sweet');
        }
    };

    const handleUpdateSweet = async () => {
        try {
            await sweetService.updateSweet(editSweet._id, editSweet);
            toast.success('Sweet updated successfully');
            setEditDialog(false);
            setEditSweet(null);
            fetchSweets();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to update sweet');
        }
    };

    const handleDeleteSweet = async () => {
        try {
            await sweetService.deleteSweet(deleteSweet._id);
            toast.success('Sweet deleted successfully');
            setDeleteDialog(false);
            setDeleteSweet(null);
            fetchSweets();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to delete sweet');
        }
    };

    const handleRestockSweet = async () => {
        try {
            await sweetService.restockSweet(restockSweet._id, parseInt(restockQuantity));
            toast.success('Sweet restocked successfully');
            setRestockDialog(false);
            setRestockSweet(null);
            setRestockQuantity('');
            fetchSweets();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to restock sweet');
        }
    };

    const totalSweets = sweets.length;
    const totalStock = sweets.reduce((sum, sweet) => sum + sweet.quantity, 0);
    const lowStock = sweets.filter((sweet) => sweet.quantity < 10).length;
    const totalValue = sweets.reduce((sum, sweet) => sum + sweet.price * sweet.quantity, 0);

    return (
        <Container maxWidth={false} sx={{ px: { xs: 2, sm: 3, md: 4 }, py: 4 }}>
            {/* Header */}
            <Box sx={{ mb: 4 }}>
                <Typography variant="h3" fontWeight="bold" gutterBottom>
                    Admin Dashboard
                </Typography>
                <Typography variant="subtitle1" color="text.secondary">
                    Manage your sweet shop inventory
                </Typography>
            </Box>

            {/* Stats Cards */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
                <Grid item xs={12} sm={6} md={3}>
                    <Card sx={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
                        <CardContent>
                            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                <Box>
                                    <Typography variant="h4" fontWeight="bold">
                                        {totalSweets}
                                    </Typography>
                                    <Typography variant="body2">Total Products</Typography>
                                </Box>
                                <Category sx={{ fontSize: 48, opacity: 0.7 }} />
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Card sx={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', color: 'white' }}>
                        <CardContent>
                            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                <Box>
                                    <Typography variant="h4" fontWeight="bold">
                                        {totalStock}
                                    </Typography>
                                    <Typography variant="body2">Total Stock</Typography>
                                </Box>
                                <Inventory sx={{ fontSize: 48, opacity: 0.7 }} />
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Card sx={{ background: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)', color: '#444' }}>
                        <CardContent>
                            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                <Box>
                                    <Typography variant="h4" fontWeight="bold">
                                        {lowStock}
                                    </Typography>
                                    <Typography variant="body2">Low Stock Items</Typography>
                                </Box>
                                <TrendingUp sx={{ fontSize: 48, opacity: 0.7 }} />
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Card sx={{ background: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)', color: '#444' }}>
                        <CardContent>
                            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                <Box>
                                    <Typography variant="h4" fontWeight="bold">
                                        ${totalValue.toFixed(2)}
                                    </Typography>
                                    <Typography variant="body2">Inventory Value</Typography>
                                </Box>
                                <ShoppingBag sx={{ fontSize: 48, opacity: 0.7 }} />
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            {/* Actions */}
            <Box sx={{ mb: 3 }}>
                <Button
                    variant="contained"
                    startIcon={<Add />}
                    onClick={() => setAddDialog(true)}
                    sx={{
                        background: 'linear-gradient(45deg, #667eea 30%, #764ba2 90%)',
                        '&:hover': {
                            background: 'linear-gradient(45deg, #764ba2 30%, #667eea 90%)',
                        },
                    }}
                >
                    Add New Sweet
                </Button>
            </Box>

            {/* Sweets Table */}
            <TableContainer component={Paper} elevation={3}>
                <Table>
                    <TableHead sx={{ bgcolor: 'grey.100' }}>
                        <TableRow>
                            <TableCell><strong>Name</strong></TableCell>
                            <TableCell><strong>Category</strong></TableCell>
                            <TableCell><strong>Price</strong></TableCell>
                            <TableCell><strong>Quantity</strong></TableCell>
                            <TableCell><strong>Value</strong></TableCell>
                            <TableCell align="right"><strong>Actions</strong></TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {sweets.map((sweet) => (
                            <TableRow key={sweet._id} hover>
                                <TableCell>{sweet.name}</TableCell>
                                <TableCell>
                                    <Chip label={sweet.category} size="small" color="primary" variant="outlined" />
                                </TableCell>
                                <TableCell>${sweet.price.toFixed(2)}</TableCell>
                                <TableCell>
                                    <Chip
                                        label={sweet.quantity}
                                        size="small"
                                        color={sweet.quantity < 10 ? 'error' : 'success'}
                                    />
                                </TableCell>
                                <TableCell>${(sweet.price * sweet.quantity).toFixed(2)}</TableCell>
                                <TableCell align="right">
                                    <IconButton
                                        color="primary"
                                        onClick={() => {
                                            setEditSweet(sweet);
                                            setEditDialog(true);
                                        }}
                                    >
                                        <Edit />
                                    </IconButton>
                                    <IconButton
                                        color="success"
                                        onClick={() => {
                                            setRestockSweet(sweet);
                                            setRestockDialog(true);
                                        }}
                                    >
                                        <Inventory />
                                    </IconButton>
                                    <IconButton
                                        color="error"
                                        onClick={() => {
                                            setDeleteSweet(sweet);
                                            setDeleteDialog(true);
                                        }}
                                    >
                                        <Delete />
                                    </IconButton>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

            {/* Add Sweet Dialog */}
            <Dialog open={addDialog} onClose={() => setAddDialog(false)} maxWidth="sm" fullWidth>
                <DialogTitle>Add New Sweet</DialogTitle>
                <DialogContent>
                    <TextField
                        fullWidth
                        margin="normal"
                        label="Name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                    <TextField
                        fullWidth
                        margin="normal"
                        select
                        label="Category"
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    >
                        {categories.map((cat) => (
                            <MenuItem key={cat} value={cat}>
                                {cat}
                            </MenuItem>
                        ))}
                    </TextField>
                    <TextField
                        fullWidth
                        margin="normal"
                        label="Description"
                        multiline
                        rows={3}
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    />
                    <TextField
                        fullWidth
                        margin="normal"
                        type="number"
                        label="Price"
                        value={formData.price}
                        onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                        inputProps={{ min: 0, step: 0.01 }}
                    />
                    <TextField
                        fullWidth
                        margin="normal"
                        type="number"
                        label="Quantity"
                        value={formData.quantity}
                        onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                        inputProps={{ min: 0 }}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setAddDialog(false)}>Cancel</Button>
                    <Button variant="contained" onClick={handleAddSweet}>
                        Add Sweet
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Edit Sweet Dialog */}
            <Dialog open={editDialog} onClose={() => setEditDialog(false)} maxWidth="sm" fullWidth>
                <DialogTitle>Edit Sweet</DialogTitle>
                <DialogContent>
                    {editSweet && (
                        <>
                            <TextField
                                fullWidth
                                margin="normal"
                                label="Name"
                                value={editSweet.name}
                                onChange={(e) => setEditSweet({ ...editSweet, name: e.target.value })}
                            />
                            <TextField
                                fullWidth
                                margin="normal"
                                select
                                label="Category"
                                value={editSweet.category}
                                onChange={(e) => setEditSweet({ ...editSweet, category: e.target.value })}
                            >
                                {categories.map((cat) => (
                                    <MenuItem key={cat} value={cat}>
                                        {cat}
                                    </MenuItem>
                                ))}
                            </TextField>
                            <TextField
                                fullWidth
                                margin="normal"
                                label="Description"
                                multiline
                                rows={3}
                                value={editSweet.description || ''}
                                onChange={(e) => setEditSweet({ ...editSweet, description: e.target.value })}
                            />
                            <TextField
                                fullWidth
                                margin="normal"
                                type="number"
                                label="Price"
                                value={editSweet.price}
                                onChange={(e) => setEditSweet({ ...editSweet, price: e.target.value })}
                                inputProps={{ min: 0, step: 0.01 }}
                            />
                        </>
                    )}
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setEditDialog(false)}>Cancel</Button>
                    <Button variant="contained" onClick={handleUpdateSweet}>
                        Update Sweet
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Restock Dialog */}
            <Dialog open={restockDialog} onClose={() => setRestockDialog(false)}>
                <DialogTitle>Restock Sweet</DialogTitle>
                <DialogContent>
                    <Typography variant="body1" sx={{ mb: 2 }}>
                        Restock: <strong>{restockSweet?.name}</strong>
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                        Current Stock: {restockSweet?.quantity}
                    </Typography>
                    <TextField
                        fullWidth
                        type="number"
                        label="Quantity to Add"
                        value={restockQuantity}
                        onChange={(e) => setRestockQuantity(e.target.value)}
                        inputProps={{ min: 1 }}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setRestockDialog(false)}>Cancel</Button>
                    <Button variant="contained" color="success" onClick={handleRestockSweet}>
                        Restock
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Delete Confirmation Dialog */}
            <Dialog open={deleteDialog} onClose={() => setDeleteDialog(false)}>
                <DialogTitle>Confirm Delete</DialogTitle>
                <DialogContent>
                    <Typography>
                        Are you sure you want to delete <strong>{deleteSweet?.name}</strong>?
                    </Typography>
                    <Typography variant="body2" color="error" sx={{ mt: 1 }}>
                        This action cannot be undone.
                    </Typography>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setDeleteDialog(false)}>Cancel</Button>
                    <Button variant="contained" color="error" onClick={handleDeleteSweet}>
                        Delete
                    </Button>
                </DialogActions>
            </Dialog>
        </Container>
    );
};

export default AdminDashboard;
