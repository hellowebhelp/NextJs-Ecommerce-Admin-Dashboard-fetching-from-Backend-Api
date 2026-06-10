"use client";

import { useState, useEffect } from "react";
import { Plus, Edit2, Trash2, Search } from "lucide-react";
import Modal from "@/src/components/Modal";


const initialProducts: Product[] = []

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: "active" | "inactive" | "low_stock";
}

export default function ProductsPage() {
  const [products, setProducts] = useState(initialProducts);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
  });

  /**
   * ✅ ALL Products 
   */
  useEffect(() => {
    fetch('http://localhost:5000/api/products/all')
      .then(res => res.json())
      .then(data => {
        setProducts(data.data);
      })
      .catch(err => console.error('Fetch error:', err));
  }, [products]);

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  
  const handleOpenModal = (product?: Product) => {
    if (product) {
      setEditingId(product._id);
      setFormData({
        name: product.name,
        category: product.category,
        price: product.price.toString(),
        stock: product.stock.toString(),
      });
    } else {
      setEditingId(null);
      setFormData({ name: "", category: "", price: "", stock: "" });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.category || !formData.price || !formData.stock) {
      alert("Please fill all fields");
      return;
    }
    // console.log("ID:", editingId);

    try {
      // ✅ CREATE PRODUCT
      if (!editingId) {
        const response = await fetch("http://localhost:5000/api/products/create", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: formData.name,
            category: formData.category,
            price: parseFloat(formData.price),
            stock: parseInt(formData.stock),
          }),
        });

        const data = await response.json();
        if (data.success) {
          setProducts([
            ...products,
            {
              id: Math.max(...products.map((p) => p.id), 0) + 1,
              name: formData.name,
              category: formData.category,
              price: parseFloat(formData.price),
              stock: parseInt(formData.stock),
              status: "active",
            },
          ]);
          alert("Product created successfully!");
        }
      } else {
        // ✅ UPDATE - NOW CALLS BACKEND
        const response = await fetch(
          `http://localhost:5000/api/products/update/${editingId}`,
          {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              name: formData.name,
              category: formData.category,
              price: parseFloat(formData.price),
              stock: parseInt(formData.stock),
            }),
          }
        );

        const data = await response.json();
        if (data.success) {
          // ✅ Update local state with server response
          setProducts(
            products.map((p) =>
              p.id === editingId ? { ...p, ...data.data } : p
            )
          );
          alert("Product updated successfully!");
        } else {
          alert(`Update failed: ${data.message}`);
        }
      }

      setFormData({ name: "", category: "", price: "", stock: "" });
      setEditingId(null);
      setIsModalOpen(false);
    } catch (error) {
      alert(`Error: ${error instanceof Error ? error.message : "Unknown error"}`);
    }
  };


  const handleDelete = async (id: string) => {
    console.log('Deleting ID:', id); // Check what ID is being sent

    if (confirm("Are you sure?")) {
      try {
        const res = await fetch(`http://localhost:5000/api/products/${id}`, {
          method: 'DELETE'
        });

        const result = await res.json();

        if (result.success) {
          setProducts(products.filter((p) => p._id !== id));
        } else {
          alert(result.message);
        }
      } catch (error) {
        console.error('Error:', error);
      }
    }
  };

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case "active":
        return "badge-success";
      case "low_stock":
        return "badge-warning";
      case "inactive":
        return "badge-danger";
      default:
        return "badge-success";
    }
  };

  return (
    <div className="flex-1 overflow-auto">
      {/* Header */}
      <div className="bg-white shadow-sm p-6 border-b border-gray-200">
        <h2 className="text-3xl font-bold text-gray-800">Products</h2>
        <p className="text-gray-500 mt-1">Manage your product inventory</p>
      </div>


      {/* Content */}
      <div className="p-6 overflow-auto">
        <div className="card">
          {/* Top Bar */}
          <div className="flex items-center justify-between mb-6 pb-6 border-b border-gray-200">
            <div className="flex-1 max-w-xs">
              <div className="relative">
                <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="input-field pl-10"
                />
              </div>
            </div>
            <button
              onClick={() => handleOpenModal()}
              className="btn-primary flex items-center space-x-2"
            >
              <Plus className="w-5 h-5" />
              <span>Add Product</span>
            </button>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="table-cell text-left text-sm font-semibold text-gray-700">
                    Product Name
                  </th>
                  <th className="table-cell text-left text-sm font-semibold text-gray-700">
                    Category
                  </th>
                  <th className="table-cell text-right text-sm font-semibold text-gray-700">
                    Price
                  </th>
                  <th className="table-cell text-right text-sm font-semibold text-gray-700">
                    Stock
                  </th>
                  <th className="table-cell text-center text-sm font-semibold text-gray-700">
                    Status
                  </th>
                  <th className="table-cell text-center text-sm font-semibold text-gray-700">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center py-8 text-gray-500">
                      No products found
                    </td>
                  </tr>
                ) : (
                  filteredProducts.map((product) => (
                    <tr key={product.id} className="hover:bg-gray-50 transition">
                      <td className="table-cell text-gray-900 font-medium">
                        {product.name}
                      </td>
                      <td className="table-cell text-gray-600">{product.category}</td>
                      <td className="table-cell text-right text-gray-900 font-semibold">
                        ${product.price.toFixed(2)}
                      </td>
                      <td className="table-cell text-right">
                        <span
                          className={`font-bold ${product.stock < 20 ? "text-red-600" : "text-green-600"
                            }`}
                        >
                          {product.stock}
                        </span>
                      </td>
                      <td className="table-cell text-center">
                        <span className={`badge ${getStatusBadgeClass(product.status)}`}>
                          {/* {product.status.replace("_", " ")} */}
                        </span>
                      </td>
                      <td className="table-cell text-center">
                        <div className="flex justify-center space-x-2">
                          <button
                            onClick={() => handleOpenModal(product)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded transition"
                          >
                            <Edit2 className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => handleDelete(product._id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded transition"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal */}
      <Modal
        title={editingId ? "Edit Product" : "Add New Product"}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Product Name
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="input-field"
              placeholder="Enter product name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Category
            </label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="input-field"
            >
              <option value="">Select category</option>
              <option value="Electronics">Electronics</option>
              <option value="Accessories">Accessories</option>
              <option value="Clothing">Clothing</option>
              <option value="Home">Home & Garden</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Price
              </label>
              <input
                type="number"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                className="input-field"
                placeholder="0.00"
                step="0.01"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Stock
              </label>
              <input
                type="number"
                value={formData.stock}
                onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                className="input-field"
                placeholder="0"
              />
            </div>
          </div>

          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="flex-1 btn-secondary"
            >
              Cancel
            </button>
            <button type="submit" className="flex-1 btn-primary">
              {editingId ? "Update" : "Add"} Product
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
