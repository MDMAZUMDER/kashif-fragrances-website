import React, { useState } from 'react';
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  Eye,
  Star,
  CheckCircle,
  XCircle,
  Tag,
  AlertTriangle,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { Product } from '../../types';

interface AdminProductsListProps {
  onAddProduct: () => void;
  onEditProduct: (productId: string) => void;
}

export const AdminProductsList: React.FC<AdminProductsListProps> = ({
  onAddProduct,
  onEditProduct,
}) => {
  const { productsList, deleteProduct, storeConfig, showToast } = useStore();

  const [searchTerm, setSearchTerm] = useState('');
  const [familyFilter, setFamilyFilter] = useState('All');
  const [genderFilter, setGenderFilter] = useState('All');
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);

  const filteredProducts = productsList.filter((p) => {
    if (familyFilter !== 'All' && p.fragranceFamily !== familyFilter) return false;
    if (genderFilter !== 'All' && p.gender !== genderFilter) return false;
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      const matchName = p.name.toLowerCase().includes(q);
      const matchUrdu = p.nameUrdu?.toLowerCase().includes(q) || false;
      const matchFamily = p.fragranceFamily.toLowerCase().includes(q);
      if (!matchName && !matchUrdu && !matchFamily) return false;
    }
    return true;
  });

  const handleDeleteConfirm = () => {
    if (!productToDelete) return;
    deleteProduct(productToDelete.id);
    showToast(`Attar "${productToDelete.name}" deleted from storefront.`, 'info');
    setProductToDelete(null);
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl font-bold text-[#141414]">Attar Catalog</h1>
          <p className="text-xs text-[#7A705E] mt-0.5">
            Manage fragrance families, pricing, variants, and storefront presentation
          </p>
        </div>

        <button
          onClick={onAddProduct}
          className="px-4 py-2.5 bg-[#8C6D2C] hover:bg-[#A07C32] text-white text-xs font-semibold rounded-xl transition-all shadow-sm flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Fragrance</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white border border-[#E8E4DA] rounded-2xl p-4 shadow-xs flex flex-col md:flex-row gap-3">
        <div className="flex-1 relative">
          <Search className="w-4 h-4 text-[#888] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by name, Urdu title, notes, or fragrance family..."
            className="w-full bg-[#FAF9F5] border border-[#DDD7C9] rounded-xl pl-9 pr-4 py-2 text-xs text-[#141414] focus:outline-none focus:border-[#8C6D2C]"
          />
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <select
            value={familyFilter}
            onChange={(e) => setFamilyFilter(e.target.value)}
            className="bg-[#FAF9F5] border border-[#DDD7C9] rounded-xl px-3 py-2 text-xs text-[#141414] focus:outline-none focus:border-[#8C6D2C] cursor-pointer"
          >
            <option value="All">All Families</option>
            <option value="Oud">Oud</option>
            <option value="Musk">Musk</option>
            <option value="Amber">Amber</option>
            <option value="Floral">Floral</option>
            <option value="Woody">Woody</option>
            <option value="Fresh">Fresh</option>
            <option value="Oriental">Oriental</option>
            <option value="Spicy">Spicy</option>
          </select>

          <select
            value={genderFilter}
            onChange={(e) => setGenderFilter(e.target.value)}
            className="bg-[#FAF9F5] border border-[#DDD7C9] rounded-xl px-3 py-2 text-xs text-[#141414] focus:outline-none focus:border-[#8C6D2C] cursor-pointer"
          >
            <option value="All">All Genders</option>
            <option value="Unisex">Unisex</option>
            <option value="Men">Men</option>
            <option value="Women">Women</option>
          </select>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white border border-[#E8E4DA] rounded-2xl shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[#FAF8F5] text-[#7A705E] uppercase text-[10px] tracking-wider font-semibold border-b border-[#EFECE5]">
                <th className="py-3 px-4">Attar / Masterpiece</th>
                <th className="py-3 px-4">Family & Gender</th>
                <th className="py-3 px-4">Base Starting Price</th>
                <th className="py-3 px-4">Available Variants</th>
                <th className="py-3 px-4">Rating & Reviews</th>
                <th className="py-3 px-4">Badges</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0EDE6]">
              {filteredProducts.map((p) => {
                const lowestPrice = Math.min(...p.variants.map((v) => v.price));
                const allInStock = p.variants.every((v) => v.inStock);

                return (
                  <tr key={p.id} className="hover:bg-[#FAF9F6] transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={p.image}
                          alt={p.name}
                          className="w-12 h-12 rounded-xl object-cover border border-[#E8E4DA] shrink-0"
                        />
                        <div>
                          <div className="font-semibold text-[#141414] text-sm">{p.name}</div>
                          <div className="font-urdu text-xs text-[#8C6D2C]">{p.nameUrdu}</div>
                          <div className="text-[11px] text-[#888] truncate max-w-[200px]">
                            {p.subtitle}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="font-medium text-[#141414]">{p.fragranceFamily}</span>
                      <div className="text-[11px] text-[#7A705E]">{p.gender}</div>
                    </td>
                    <td className="py-3.5 px-4 font-bold text-[#141414]">
                      {storeConfig.currencySymbol} {lowestPrice.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex flex-wrap gap-1">
                        {p.variants.map((v, i) => (
                          <span
                            key={i}
                            className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-medium ${
                              v.inStock
                                ? 'bg-[#FAF6EE] text-[#8C6D2C] border border-[#E5DEC9]'
                                : 'bg-rose-50 text-rose-600 line-through border border-rose-200'
                            }`}
                          >
                            {v.size}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-1 font-semibold text-[#141414]">
                        <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                        <span>{p.rating}</span>
                        <span className="text-[11px] text-[#888] font-normal">
                          ({p.reviews?.length || p.reviewCount})
                        </span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex flex-wrap gap-1">
                        {p.bestSeller && (
                          <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 text-[9px] font-semibold">
                            Bestseller
                          </span>
                        )}
                        {p.featured && (
                          <span className="px-1.5 py-0.5 rounded bg-purple-100 text-purple-800 text-[9px] font-semibold">
                            Featured
                          </span>
                        )}
                        {p.isNewArrival && (
                          <span className="px-1.5 py-0.5 rounded bg-blue-100 text-blue-800 text-[9px] font-semibold">
                            New
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => onEditProduct(p.id)}
                          className="p-1.5 text-[#555] hover:text-[#8C6D2C] hover:bg-[#FAF6EE] rounded-lg transition-colors cursor-pointer"
                          title="Edit Attar"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setProductToDelete(p)}
                          className="p-1.5 text-[#555] hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                          title="Delete Attar"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Confirmation Dialog for Delete */}
      {productToDelete && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-5 space-y-4 shadow-xl border border-[#DDD7C9]">
            <div className="w-10 h-10 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-base text-[#141414]">
                Confirm Delete Fragrance
              </h3>
              <p className="text-xs text-[#7A705E] mt-1">
                Are you sure you want to remove &ldquo;{productToDelete.name}&rdquo; from your
                active catalog?
              </p>
            </div>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setProductToDelete(null)}
                className="px-3.5 py-2 text-xs font-semibold text-[#555] hover:text-[#111] cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteConfirm}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold rounded-xl cursor-pointer"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
