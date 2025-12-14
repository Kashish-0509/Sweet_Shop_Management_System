import React, { useState, useEffect } from 'react';
import {
    Container,
    Grid,
    Card,
    CardContent,
    CardMedia,
    CardActions,
    Typography,
    Button,
    Box,
    TextField,
    InputAdornment,
    Chip,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    IconButton,
    Fade,
    Paper,
} from '@mui/material';
import {
    Search,
    ShoppingCart,
    Close,
    TrendingUp,
} from '@mui/icons-material';
import { sweetService } from '../services/api';
import { toast } from 'react-toastify';

const categories = [
    'All',
    'Chocolates',
    'Candies',
    'Pastries',
    'Cookies',
    'Desserts',
    'Traditional',
];

const Dashboard = () => {
    const [sweets, setSweets] = useState([]);
    const [filteredSweets, setFilteredSweets] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [loading, setLoading] = useState(true);
    const [purchaseDialog, setPurchaseDialog] = useState(false);
    const [selectedSweet, setSelectedSweet] = useState(null);
    const [purchaseQuantity, setPurchaseQuantity] = useState(1);

    useEffect(() => {
        fetchSweets();
    }, []);

    useEffect(() => {
        filterSweets();
    }, [sweets, searchTerm, selectedCategory]);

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

    const filterSweets = () => {
        let filtered = [...sweets];

        if (selectedCategory !== 'All') {
            filtered = filtered.filter((sweet) => sweet.category === selectedCategory);
        }

        if (searchTerm) {
            filtered = filtered.filter((sweet) =>
                sweet.name.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        setFilteredSweets(filtered);
    };

    const handlePurchase = (sweet) => {
        setSelectedSweet(sweet);
        setPurchaseQuantity(1);
        setPurchaseDialog(true);
    };

    const confirmPurchase = async () => {
        try {
            await sweetService.purchaseSweet(selectedSweet._id, purchaseQuantity);
            toast.success(`Successfully purchased ${purchaseQuantity} ${selectedSweet.name}(s)`);
            setPurchaseDialog(false);
            fetchSweets();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Purchase failed');
        }
    };

    const getCategoryGradient = (category) => {
        const gradients = {
            Chocolates: 'linear-gradient(135deg, #8B4513 0%, #D2691E 100%)',
            Candies: 'linear-gradient(135deg, #FF69B4 0%, #FFB6C1 100%)',
            Pastries: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
            Cookies: 'linear-gradient(135deg, #CD853F 0%, #DEB887 100%)',
            Desserts: 'linear-gradient(135deg, #E6E6FA 0%, #D8BFD8 100%)',
            Traditional: 'linear-gradient(135deg, #98D8C8 0%, #6BCABA 100%)',
        };
        return gradients[category] || 'linear-gradient(135deg, #1976d2 0%, #1565c0 100%)';
    };

    return (
        <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', py: 4 }}>
            <Container maxWidth={false} sx={{ px: { xs: 2, sm: 3, md: 4 } }}>
                {/* Header with gradient */}
                <Paper
                    elevation={0}
                    sx={{
                        mb: 4,
                        p: 4,
                        textAlign: 'center',
                        background: 'linear-gradient(135deg, #1976d2 0%, #1565c0 100%)',
                        borderRadius: 4,
                        color: 'white',
                    }}
                >
                    <Typography
                        variant="h2"
                        fontWeight="bold"
                        sx={{ mb: 1 }}
                    >
                        Sweet Shop Collection
                    </Typography>
                    <Typography variant="h6">
                        Discover our delicious selection of sweets
                    </Typography>
                </Paper>

                {/* Search and Filter */}
                <Paper elevation={2} sx={{ p: 3, mb: 4, borderRadius: 3 }}>
                    <Grid container spacing={3} alignItems="center">
                        <Grid item xs={12} md={6}>
                            <TextField
                                fullWidth
                                placeholder="Search sweets..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <Search color="primary" />
                                        </InputAdornment>
                                    ),
                                }}
                            />
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', justifyContent: { xs: 'center', md: 'flex-start' } }}>
                                {categories.map((category) => (
                                    <Chip
                                        key={category}
                                        label={category}
                                        onClick={() => setSelectedCategory(category)}
                                        color={selectedCategory === category ? 'primary' : 'default'}
                                        sx={{
                                            fontWeight: selectedCategory === category ? 600 : 400,
                                            cursor: 'pointer',
                                            px: 1,
                                        }}
                                    />
                                ))}
                            </Box>
                        </Grid>
                    </Grid>
                </Paper>

                {/* Sweets Grid */}
                {loading ? (
                    <Box sx={{ textAlign: 'center', py: 8 }}>
                        <Typography variant="h6">Loading...</Typography>
                    </Box>
                ) : filteredSweets.length === 0 ? (
                    <Paper elevation={1} sx={{ textAlign: 'center', py: 8, borderRadius: 3 }}>
                        <Typography variant="h5" color="text.secondary" gutterBottom>
                            No sweets found
                        </Typography>
                        <Typography variant="body1" color="text.secondary">
                            Try adjusting your search or filter
                        </Typography>
                    </Paper>
                ) : (
                    <Grid container spacing={3}>
                        {filteredSweets.map((sweet) => (
                            <Grid item xs={12} sm={6} md={4} key={sweet._id}>
                                <Fade in timeout={500}>
                                    <Card>
                                        <CardMedia
                                            component="div"
                                            sx={{
                                                height: 200,
                                                background: getCategoryGradient(sweet.category),
                                                position: 'relative',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                            }}
                                        >
                                            <Chip
                                                label={sweet.category}
                                                size="small"
                                                sx={{
                                                    position: 'absolute',
                                                    top: 12,
                                                    right: 12,
                                                    fontWeight: 600,
                                                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                                                }}
                                            />
                                            <TrendingUp sx={{ fontSize: 80, color: 'rgba(255, 255, 255, 0.3)' }} />
                                        </CardMedia>
                                        <CardContent>
                                            <Typography gutterBottom variant="h5" component="h2" fontWeight={600}>
                                                {sweet.name}
                                            </Typography>
                                            <Typography variant="body2" color="text.secondary" sx={{ mb: 2, minHeight: 48 }}>
                                                {sweet.description || 'Delicious sweet treat'}
                                            </Typography>
                                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                <Typography variant="h6" color="primary" fontWeight="bold">
                                                    ${sweet.price.toFixed(2)}
                                                </Typography>
                                                <Chip
                                                    label={`Stock: ${sweet.quantity}`}
                                                    color={sweet.quantity > 10 ? 'success' : sweet.quantity > 0 ? 'warning' : 'error'}
                                                    size="small"
                                                />
                                            </Box>
                                        </CardContent>
                                        <CardActions sx={{ px: 2, pb: 2 }}>
                                            <Button
                                                fullWidth
                                                variant="contained"
                                                startIcon={<ShoppingCart />}
                                                onClick={() => handlePurchase(sweet)}
                                                disabled={sweet.quantity === 0}
                                            >
                                                {sweet.quantity > 0 ? 'Purchase' : 'Out of Stock'}
                                            </Button>
                                        </CardActions>
                                    </Card>
                                </Fade>
                            </Grid>
                        ))}
                    </Grid>
                )}

                {/* Purchase Dialog */}
                <Dialog
                    open={purchaseDialog}
                    onClose={() => setPurchaseDialog(false)}
                    PaperProps={{
                        sx: { borderRadius: 3, minWidth: { xs: '90%', sm: 400 } }
                    }}
                >
                    <DialogTitle>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Typography variant="h6" fontWeight={600}>Purchase {selectedSweet?.name}</Typography>
                            <IconButton onClick={() => setPurchaseDialog(false)} size="small">
                                <Close />
                            </IconButton>
                        </Box>
                    </DialogTitle>
                    <DialogContent>
                        <TextField
                            fullWidth
                            type="number"
                            label="Quantity"
                            value={purchaseQuantity}
                            onChange={(e) => setPurchaseQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                            inputProps={{
                                min: 1,
                                max: selectedSweet?.quantity || 1,
                            }}
                            sx={{ mt: 2 }}
                        />
                        <Box sx={{ mt: 3, p: 2, bgcolor: 'background.default', borderRadius: 2 }}>
                            <Typography variant="body2" color="text.secondary">
                                Available: {selectedSweet?.quantity}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                Price per unit: ${selectedSweet?.price.toFixed(2)}
                            </Typography>
                            <Typography variant="h6" sx={{ mt: 2 }} color="primary">
                                Total: ${((selectedSweet?.price || 0) * purchaseQuantity).toFixed(2)}
                            </Typography>
                        </Box>
                    </DialogContent>
                    <DialogActions sx={{ p: 3, pt: 0 }}>
                        <Button onClick={() => setPurchaseDialog(false)}>Cancel</Button>
                        <Button variant="contained" onClick={confirmPurchase}>
                            Confirm Purchase
                        </Button>
                    </DialogActions>
                </Dialog>
            </Container>
        </Box>
    );
};

export default Dashboard;
