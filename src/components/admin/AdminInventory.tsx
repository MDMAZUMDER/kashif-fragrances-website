import React, { useState } from 'react';
import {
  Boxes,
  Search,
  AlertTriangle,
  CheckCircle,
  Save,
  RefreshCw,
  TrendingDown,
  ArrowUpDown,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { ProductVariant } from '../../types';

export const AdminInventory: React.FC = () => {
  const { productsList, updateProduct, storeConfig, showToast } = useStore();

  const [searchTerm, setSearchTerm] = useState('');
  const [stockStatusFilter, setStockStatusFilter] = useState<'All' | 'inStock' | 'outOfStock'>('All');

  // Flatten products into SKU variant rows
  const inventoryItems = productsList.flatMap((product) =>
    product.variants.map((variant, vIdx) => ({
      productId: product.id,
      productName: product.name,
      productUrdu: product.nameUrdu,
      productImage: product.image,
      fragranceFamily: product.fragranceFamily,
      variantIndex: vIdx,
      size: variant.size,
      price: variant.price,
      inStock: variant.inStock,
    }))
  );

  const filteredItems = inventoryItems.filter((item) => {
    if (stockStatusFilter === 'inStock' && !item.inStock) return false;
    if (stockStatusFilter === 'outOfStock' && item.inStock) return false;
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      return (
        item.productName.toLowerCase().includes(q) ||
        item.size.toLowerCase().includes(q) ||
        item.fragranceFamily.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleToggleStock = (productId: string, variantIndex: number) => {
    const targetProduct = productsList.find((p) => p.id === productId);
    if (!targetProduct) return;

    const updatedVariants = targetProduct.variants.map((v, i) =>
      i === variantIndex ? { ...v, inStock: !v.inStock } : v
    );

    updateProduct({
      ...targetProduct,
      variants: updatedVariants,
    });

    const newStockState = updatedVariants[variantIndex].inStock;
    showToast(
      `${targetProduct.name} (${targetProduct.variants[variantIndex].size}) is now ${
        newStockState ? 'IN STOCK' : 'OUT OF STOCK'
      }.`,
      'info'
    );
  };

  const handleUpdatePrice = (productId: string, variantIndex: number, newPrice: number) => {
    if (newPrice < 0) return;
    const targetProduct = productsList.find((p) => p.id === productId);
    if (!targetProduct) return;

    const updatedVariants = targetProduct.variants.map((v, i) =>
      i === variantIndex ? { ...v, price: newPrice } : v
    );

    updateProduct({
      ...targetProduct,
      variants: updatedVariants,
    });

    showToast(`Price updated for ${targetProduct.name} (${updatedVariants[variantIndex].size}).`, 'success');
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl font-bold text-[#141414]">Atelier Inventory & Pricing</h1>
          <p className="text-xs text-[#7A705E] mt-0.5">
            Real-time stock controls and unit pricing across all vial sizes and discovery flacons
          </p>
        </div>
      </div>

      {/* Filter and stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-[#E8E4DA] rounded-2xl p-4 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs text-[#7A705E] font-medium block">Total Tracked SKUs</span>
            <span className="text-xl font-serif font-bold text-[#141414]">
              {inventoryItems.length}
            </span>
          </div>
          <Boxes className="w-8 h-8 text-[#8C6D2C]" />
        </div>

        <div className="bg-white border border-[#E8E4DA] rounded-2xl p-4 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs text-[#7A705E] font-medium block">Available In Stock</span>
            <span className="text-xl font-serif font-bold text-emerald-700">
              {inventoryItems.filter((i) => i.inStock).length}
            </span>
          </div>
          <CheckCircle className="w-8 h-8 text-emerald-600" />
        </div>

        <div className="bg-white border border-[#E8E4DA] rounded-2xl p-4 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs text-[#7A705E] font-medium block">Out of Stock Alert</span>
            <span className="text-xl font-serif font-bold text-rose-600">
              {inventoryItems.filter((i) => !i.inStock).length}
            </span>
          </div>
          <AlertTriangle className="w-8 h-8 text-rose-500" />
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white border border-[#E8E4DA] rounded-2xl p-4 shadow-xs flex flex-col md:flex-row gap-3">
        <div className="flex-1 relative">
          <Search className="w-4 h-4 text-[#888] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Filter by fragrance name or size (3ml, 6ml, 12ml)..."
            className="w-full bg-[#FAF9F5] border border-[#DDD7C9] rounded-xl pl-9 pr-4 py-2 text-xs text-[#141414] focus:outline-none focus:border-[#8C6D2C]"
          />
        </div>

        <div className="flex items-center gap-2">
          <select
            value={stockStatusFilter}
            onChange={(e) =>
              setStockStatusFilter(e.target.value as 'All' | 'inStock' | 'outOfStock')
            }
            className="bg-[#FAF9F5] border border-[#DDD7C9] rounded-xl px-3 py-2 text-xs text-[#141414] focus:outline-none focus:border-[#8C6D2C] cursor-pointer"
          >
            <option value="All">All Stock Statuses</option>
            <option value="inStock">In Stock Only</option>
            <option value="outOfStock">Out of Stock Only</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border border-[#E8E4DA] rounded-2xl shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[#FAF8F5] text-[#7A705E] uppercase text-[10px] tracking-wider font-semibold border-b border-[#EFECE5]">
                <th className="py-3 px-4">Fragrance Masterpiece</th>
                <th className="py-3 px-4">Family</th>
                <th className="py-3 px-4">Vial Size</th>
                <th className="py-3 px-4">Unit Price (PKR)</th>
                <th className="py-3 px-4">Availability</th>
                <th className="py-3 px-4 text-right">Quick Toggle</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0EDE6]">
              {filteredItems.map((item, idx) => (
                <tr key={`${item.productId}-${item.variantIndex}`} className="hover:bg-[#FAF9F6]">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={item.productImage}
                        alt={item.productName}
                        className="w-10 h-10 rounded-lg object-cover border border-[#E8E4DA] shrink-0"
                      />
                      <div>
                        <div className="font-semibold text-[#141414]">{item.productName}</div>
                        <div className="font-urdu text-[11px] text-[#8C6D2C]">{item.productUrdu}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-[#666]">{item.fragranceFamily}</td>
                  <td className="py-3.5 px-4">
                    <span className="font-mono font-semibold px-2 py-0.5 rounded bg-[#FAF6EE] text-[#8C6D2C] border border-[#E5DEC9]">
                      {item.size}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-1.5 max-w-[130px]">
                      <span className="text-[11px] text-[#888]">₨</span>
                      <input
                        type="number"
                        min={0}
                        defaultValue={item.price}
                        onBlur={(e) =>
                          handleUpdatePrice(
                            item.productId,
                            item.variantIndex,
                            parseInt(e.target.value) || 0
                          )
                        }
                        className="w-full bg-[#FAF9F5] border border-[#DDD7C9] rounded px-2 py-1 text-xs font-bold text-[#141414] focus:bg-white focus:outline-none focus:border-[#8C6D2C]"
                      />
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    {item.inStock ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <CheckCircle className="w-3 h-3" />
                        <span>In Stock</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-rose-50 text-rose-700 border border-rose-200">
                        <AlertTriangle className="w-3 h-3" />
                        <span>Out of Stock</span>
                      </span>
                    )}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => handleToggleStock(item.productId, item.variantIndex)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                        item.inStock
                          ? 'bg-rose-50 hover:bg-rose-100 text-rose-700 border-rose-200'
                          : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border-emerald-200'
                      }`}
                    >
                      {item.inStock ? 'Mark Out of Stock' : 'Mark In Stock'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
