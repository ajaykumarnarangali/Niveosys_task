import { createContext, useState, useEffect, useContext } from "react";
import { getAllProducts } from "../services/productService";
import convertTosalesFormat from "../utils/convertTosalesFormat";

export const ProductContext = createContext();

export const useProduct = () => useContext(ProductContext);

export const ProductProvider = ({ children }) => {

    const [products, setProducts] = useState([]);
    const [sproducts, setSproducts] = useState([]);
    const [loading, setLoading] = useState(false);

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const data = await getAllProducts();
            const salesdata = convertTosalesFormat(data);
            setProducts(data);
            setSproducts(salesdata);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        fetchProducts();
    }, []);

    return (
        <ProductContext.Provider value={{ products, setProducts, sproducts, loading, setSproducts, fetchProducts }}>
            {children}
        </ProductContext.Provider>
    );
};
