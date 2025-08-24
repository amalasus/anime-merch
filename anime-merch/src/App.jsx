import { useState } from "react";
import {
  AppBar,
  Toolbar,
  Button,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  TextField
} from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { motion } from "framer-motion";

function App() {
  // State for products
  const [products, setProducts] = useState([
    {
      id: 1,
      title: "Naruto Hoodie",
      price: 29.99,
      img: "https://assets.ajio.com/medias/sys_master/root/20231101/y4ke/65422b0eddf779151967ba40/-1117Wx1400H-466763387-black-MODEL3.jpg"
    },
    {
      id: 2,
      title: "One Piece T-Shirt",
      price: 19.99,
      img: "https://images.meesho.com/images/products/440972832/uo4fs_512.jpg"
    },
    {
      id: 3,
      title: "Attack on Titan Poster",
      price: 9.99,
      img: "https://images-cdn.ubuy.co.in/6364cc877086c4752674d4a9-fkopy-anime-posters-attack-on-titan.jpg"
    }
  ]);

  // State for new product form
  const [newProduct, setNewProduct] = useState({ title: "", price: "", img: "" });

  // Add product
  const handleAdd = () => {
    if (!newProduct.title || !newProduct.price) return;
    setProducts([
      ...products,
      { id: Date.now(), ...newProduct, price: parseFloat(newProduct.price) }
    ]);
    setNewProduct({ title: "", price: "", img: "" });
  };

  // Update product
  const handleUpdate = (id) => {
    const updatedTitle = prompt("Enter new product name:");
    const updatedPrice = prompt("Enter new price:");
    if (updatedTitle || updatedPrice) {
      setProducts(
        products.map((p) =>
          p.id === id
            ? {
                ...p,
                title: updatedTitle || p.title,
                price: updatedPrice ? parseFloat(updatedPrice) : p.price
              }
            : p
        )
      );
    }
  };

  // Delete product
  const handleDelete = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <>
      {/* Navbar */}
      <AppBar position="static" color="primary">
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography variant="h5" sx={{ fontWeight: "bold" }}>
            Anime<span style={{ color: "#FFD700" }}>Store</span>
          </Typography>
          <div>
            <Button color="inherit">Home</Button>
            <Button color="inherit">Shop</Button>
            <Button color="inherit">Contact</Button>
            <Button color="inherit">
              <ShoppingCartIcon />
            </Button>
          </div>
        </Toolbar>
      </AppBar>

      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        style={{
          height: "80vh",
          backgroundImage:
            "url('https://cdn.wallpapersafari.com/98/15/A9OdSK.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          textShadow: "2px 2px 10px black"
        }}
      >
        <h1 style={{ fontSize: "4rem" }}>Anime Merch Heaven</h1>
        <p style={{ fontSize: "1.5rem", marginBottom: "20px" }}>
          Get your favorite anime-themed products
        </p>
        <Button variant="contained" color="secondary" size="large">
          Shop Now
        </Button>
      </motion.div>

      {/* Add Product Form */}
      <div style={{ textAlign: "center", margin: "40px 20px" }}>
        <Typography variant="h5" sx={{ mb: 2 }}>
          Add a New Product
        </Typography>
        <TextField
          label="Title"
          variant="outlined"
          size="small"
          sx={{ mr: 1 }}
          value={newProduct.title}
          onChange={(e) =>
            setNewProduct({ ...newProduct, title: e.target.value })
          }
        />
        <TextField
          label="Price"
          variant="outlined"
          size="small"
          type="number"
          sx={{ mr: 1 }}
          value={newProduct.price}
          onChange={(e) =>
            setNewProduct({ ...newProduct, price: e.target.value })
          }
        />
        <TextField
          label="Image URL"
          variant="outlined"
          size="small"
          sx={{ mr: 1, width: "300px" }}
          value={newProduct.img}
          onChange={(e) => setNewProduct({ ...newProduct, img: e.target.value })}
        />
        <Button
          variant="contained"
          color="success"
          sx={{ mt: 1 }}
          onClick={handleAdd}
        >
          Add Product
        </Button>
      </div>

      {/* Products Section with gradient background */}
      <div
        style={{
          background: "linear-gradient(135deg, #1e3c72, #2a5298)",
          padding: "60px 20px"
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "40px", color: "white" }}>
          Featured Products
        </h2>

        <Grid container spacing={4} justifyContent="center">
          {products.map((p, i) => (
            <Grid item key={p.id} xs={12} sm={6} md={4} lg={3}>
              <motion.div
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <Card
                  sx={{
                    maxWidth: 250,
                    mx: "auto",
                    boxShadow: 5,
                    borderRadius: 3,
                    transition: "transform 0.3s, box-shadow 0.3s",
                    "&:hover": {
                      boxShadow: 10
                    }
                  }}
                >
                  <CardMedia
                    component="img"
                    height="200"
                    image={p.img}
                    alt={p.title}
                    sx={{
                      transition: "transform 0.3s",
                      "&:hover": { transform: "scale(1.05)" }
                    }}
                  />
                  <CardContent>
                    <Typography variant="h6">{p.title}</Typography>
                    <Typography variant="body1" color="text.secondary">
                      ${p.price}
                    </Typography>
                    <Button variant="contained" sx={{ mt: 1 }} fullWidth>
                      Add to Cart
                    </Button>
                    <Button
                      variant="outlined"
                      sx={{ mt: 1 }}
                      fullWidth
                      onClick={() => handleUpdate(p.id)}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="outlined"
                      color="error"
                      sx={{ mt: 1 }}
                      fullWidth
                      onClick={() => handleDelete(p.id)}
                    >
                      Delete
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </div>

      {/* Footer */}
      <footer
        style={{
          background: "#222",
          color: "#fff",
          padding: "40px 20px",
          marginTop: "50px"
        }}
      >
        <Typography variant="h6" align="center">
          © 2025 AnimeStore. All rights reserved.
        </Typography>
        <Typography variant="body2" align="center" sx={{ mt: 1 }}>
          Made with ❤️ by Anime Fans
        </Typography>
      </footer>
    </>
  );
}

export default App;
