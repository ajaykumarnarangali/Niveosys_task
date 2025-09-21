import { useState, useCallback } from "react";

export const useForm = (initialValues = {}) => {
    const [formData, setFormData] = useState(initialValues);

    const handleAddItems = useCallback((item) => {
        setFormData((prev) => ([...prev, item]));
    }, []);

    const handleDeleteItem = useCallback((key, value) => {
        setFormData(prev => prev.filter(item => String(item[key]) !== String(value)));
    }, []);



    const handleChange = useCallback((e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    }, []);

    const addToArray = useCallback((arrayName, item) => {
        setFormData((prev) => ({
            ...prev,
            [arrayName]: [...(prev[arrayName] || []), item],
        }));
    }, [])

    const removeFromArray = (arrayName, key, id) => {
        setFormData((prev) => ({
            ...prev,
            [arrayName]: (prev[arrayName] || []).filter(item => item[key] !== id),
        }));
    };

    const resetForm = useCallback(() => setFormData(initialValues), [initialValues]);

    return {
        formData,
        handleChange,
        addToArray,
        resetForm,
        removeFromArray,
        setFormData,
        handleAddItems,
        handleDeleteItem
    };
};
