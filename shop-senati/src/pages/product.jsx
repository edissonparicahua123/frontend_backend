import React, { useState } from 'react';
import '../css/dashboard-pages.css';

export default function Product() {
    const [products, setProducts] = useState([
        { id: 1, name: "Laptop Gamer RTX 4060", category: "Laptops", price: 1299.99, stock: 15, image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=500&q=80" },
        { id: 2, name: "iPhone 15 Pro Max", category: "Smartphones", price: 1199.99, stock: 23, image: "https://images.unsplash.com/photo-1696446701796-da61225697cc?auto=format&fit=crop&w=500&q=80" },
        { id: 3, name: "Sony WH-1000XM5", category: "Audio", price: 349.99, stock: 45, image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=500&q=80" },
        { id: 4, name: "Monitor LG UltraGear", category: "Monitores", price: 399.99, stock: 8, image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=500&q=80" },
        { id: 5, name: "Keychron K2 Pro", category: "Periféricos", price: 129.99, stock: 12, image: "https://images.unsplash.com/photo-1587829741301-dc798b91add1?auto=format&fit=crop&w=500&q=80" },
        { id: 6, name: "Logitech MX Master 3S", category: "Periféricos", price: 99.99, stock: 30, image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=500&q=80" },
    ]);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newProduct, setNewProduct] = useState({
        name: '',
        category: '',
        price: '',
        stock: '',
        image: ''
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewProduct(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const product = {
            id: products.length + 1,
            ...newProduct,
            price: parseFloat(newProduct.price),
            stock: parseInt(newProduct.stock),
            image: newProduct.image || "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=500&q=80"
        };
        setProducts([product, ...products]);
        setIsModalOpen(false);
        setNewProduct({ name: '', category: '', price: '', stock: '', image: '' });
    };

    return (
        <div className="page-container">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Catálogo de Productos</h1>
                    <p style={{ color: '#718096', marginTop: '5px' }}>Gestiona tu inventario de manera eficiente</p>
                </div>
                <button className="btn-add" onClick={() => setIsModalOpen(true)}>
                    <span>+</span> Nuevo Producto
                </button>
            </div>

            <div className="products-grid">
                {products.map((product) => (
                    <div key={product.id} className="product-card">
                        <div className="product-image-container">
                            <img src={product.image} alt={product.name} className="product-image" />
                            <div className="product-overlay">
                                <button className="btn-add" style={{ padding: '8px 16px', fontSize: '12px' }}>Editar</button>
                            </div>
                        </div>
                        <div className="product-info">
                            <span className="product-category">{product.category}</span>
                            <h3 className="product-name">{product.name}</h3>
                            <div className="product-footer">
                                <span className="product-price">${product.price}</span>
                                <span className="product-stock">{product.stock} unid.</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Modal de Creación */}
            {isModalOpen && (
                <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>Agregar Nuevo Producto</h2>
                            <button className="close-btn" onClick={() => setIsModalOpen(false)}>×</button>
                        </div>
                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label>Nombre del Producto</label>
                                <input
                                    type="text"
                                    name="name"
                                    className="form-input"
                                    placeholder="Ej: Laptop HP Pavilion"
                                    value={newProduct.name}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Categoría</label>
                                <input
                                    type="text"
                                    name="category"
                                    className="form-input"
                                    placeholder="Ej: Laptops"
                                    value={newProduct.category}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                                <div className="form-group">
                                    <label>Precio</label>
                                    <input
                                        type="number"
                                        name="price"
                                        className="form-input"
                                        placeholder="0.00"
                                        step="0.01"
                                        value={newProduct.price}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Stock</label>
                                    <input
                                        type="number"
                                        name="stock"
                                        className="form-input"
                                        placeholder="0"
                                        value={newProduct.stock}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>
                            </div>
                            <div className="form-group">
                                <label>URL de Imagen</label>
                                <input
                                    type="url"
                                    name="image"
                                    className="form-input"
                                    placeholder="https://..."
                                    value={newProduct.image}
                                    onChange={handleInputChange}
                                />
                            </div>
                            <button type="submit" className="btn-add" style={{ width: '100%', justifyContent: 'center' }}>
                                Guardar Producto
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
