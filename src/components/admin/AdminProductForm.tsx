import React, { useState } from 'react';
import {
  ArrowLeft,
  Save,
  Plus,
  Trash2,
  Image as ImageIcon,
  CheckCircle,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { Product, ProductVariant, FragranceFamily, Gender } from '../../types';

interface AdminProductFormProps {
  productId?: string;
  onBack: () => void;
}

const FAMILIES: FragranceFamily[] = [
  'Oud',
  'Musk',
  'Amber',
  'Floral',
  'Woody',
  'Fresh',
  'Oriental',
  'Spicy',
];

const GENDERS: Gender[] = ['Unisex', 'Men', 'Women'];

export const AdminProductForm: React.FC<AdminProductFormProps> = ({ productId, onBack }) => {
  const { productsList, addProduct, updateProduct, storeConfig, showToast } = useStore();

  const existingProduct = productId ? productsList.find((p) => p.id === productId) : null;
  const isEditing = Boolean(existingProduct);

  // Form states initialized with existing values or sane defaults
  const [name, setName] = useState(existingProduct?.name || '');
  const [nameUrdu, setNameUrdu] = useState(existingProduct?.nameUrdu || '');
  const [subtitle, setSubtitle] = useState(existingProduct?.subtitle || '');
  const [slug, setSlug] = useState(existingProduct?.slug || '');
  const [fragranceFamily, setFragranceFamily] = useState<FragranceFamily>(
    existingProduct?.fragranceFamily || 'Oud'
  );
  const [gender, setGender] = useState<Gender>(existingProduct?.gender || 'Unisex');
  const [image, setImage] = useState(
    existingProduct?.image || '/src/assets/images/product_royal_oud_1790280156360.jpg'
  );
  const [description, setDescription] = useState(existingProduct?.description || '');
  const [urduDescription, setUrduDescription] = useState(
    existingProduct?.urduDescription || ''
  );
  const [topNotes, setTopNotes] = useState(existingProduct?.topNotes?.join(', ') || '');
  const [heartNotes, setHeartNotes] = useState(existingProduct?.heartNotes?.join(', ') || '');
  const [baseNotes, setBaseNotes] = useState(existingProduct?.baseNotes?.join(', ') || '');
  const [longevity, setLongevity] = useState(
    existingProduct?.longevity || '12+ Hours on Skin / 24+ Hours on Fabric'
  );
  const [projection, setProjection] = useState(
    existingProduct?.projection || 'Regal & Captivating'
  );
  const [scentCharacter, setScentCharacter] = useState(existingProduct?.scentCharacter || '');

  // Badges
  const [featured, setFeatured] = useState(existingProduct?.featured || false);
  const [bestSeller, setBestSeller] = useState(existingProduct?.bestSeller || false);
  const [isNewArrival, setIsNewArrival] = useState(existingProduct?.isNewArrival || false);

  // Variants
  const [variants, setVariants] = useState<ProductVariant[]>(
    existingProduct?.variants || [
      { size: '3ml', price: 1850, originalPrice: 2200, inStock: true },
      { size: '6ml', price: 3400, originalPrice: 3950, inStock: true },
      { size: '12ml', price: 6500, originalPrice: 7500, inStock: true },
    ]
  );

  const handleNameChange = (val: string) => {
    setName(val);
    if (!isEditing && !slug) {
      setSlug(
        val
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '')
      );
    }
  };

  const handleAddVariant = () => {
    const allSizes: ProductVariant['size'][] = ['3ml', '6ml', '12ml', '30ml', 'Discovery Set'];
    const usedSizes = new Set(variants.map((v) => v.size));
    const nextSize = allSizes.find((s) => !usedSizes.has(s));
    if (!nextSize) {
      showToast('All available vial sizes have already been added.', 'info');
      return;
    }
    setVariants((prev) => [
      ...prev,
      { size: nextSize, price: 2500, originalPrice: 3000, inStock: true },
    ]);
  };

  const handleRemoveVariant = (index: number) => {
    if (variants.length <= 1) {
      showToast('A product must contain at least one size variant.', 'error');
      return;
    }
    setVariants((prev) => prev.filter((_, i) => i !== index));
  };

  const handleVariantChange = (
    index: number,
    field: keyof ProductVariant,
    value: string | number | boolean
  ) => {
    setVariants((prev) =>
      prev.map((v, i) => (i === index ? { ...v, [field]: value } : v))
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      showToast('Attar title is required.', 'error');
      return;
    }

    const sizeSet = new Set(variants.map((v) => v.size));
    if (sizeSet.size !== variants.length) {
      showToast('Each variant must have a unique vial size.', 'error');
      return;
    }

    const payload: Product = {
      id: existingProduct?.id || `prod-${Date.now()}`,
      slug:
        slug.trim() ||
        name
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, ''),
      name: name.trim(),
      nameUrdu: nameUrdu.trim(),
      subtitle: subtitle.trim(),
      fragranceFamily,
      gender,
      rating: existingProduct?.rating || 5.0,
      reviewCount: existingProduct?.reviewCount || 0,
      image: image.trim(),
      galleryImages: existingProduct?.galleryImages || [image.trim()],
      variants,
      featured,
      bestSeller,
      isNewArrival,
      profiles: [fragranceFamily, gender],
      topNotes: topNotes
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      heartNotes: heartNotes
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      baseNotes: baseNotes
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      description: description.trim(),
      urduDescription: urduDescription.trim(),
      scentCharacter: scentCharacter.trim() || 'Warm, regal, and deep olfactory presence.',
      suitableFor: existingProduct?.suitableFor || 'Artisanal attar enthusiasts and evening occasions.',
      whenToWear: existingProduct?.whenToWear || 'All seasons, especially evening gatherings and Jummah.',
      howToApply:
        existingProduct?.howToApply ||
        'Dip glass wand lightly onto inner wrists and collar points without rubbing.',
      ingredients:
        existingProduct?.ingredients ||
        '100% Pure Non-Alcoholic Concentrated Perfume Oil (Attar). 0% Alcohol.',
      longevity,
      projection,
      reviews: existingProduct?.reviews || [],
    };

    if (isEditing) {
      updateProduct(payload);
      showToast(`Updated "${payload.name}" successfully!`, 'success');
    } else {
      addProduct(payload);
      showToast(`Added new fragrance "${payload.name}" to storefront!`, 'success');
    }
    onBack();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Action Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="p-2 bg-white hover:bg-[#FAF9F5] border border-[#DDD7C9] rounded-xl text-[#141414] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="font-serif text-2xl font-bold text-[#141414]">
              {isEditing ? `Edit "${existingProduct?.name}"` : 'Add New Artisanal Attar'}
            </h1>
            <p className="text-xs text-[#7A705E] mt-0.5">
              Live updates directly sync to customer storefront and search filters
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onBack}
            className="px-3.5 py-2 bg-white hover:bg-[#FAF9F5] border border-[#DDD7C9] text-xs font-semibold text-[#141414] rounded-xl transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-[#8C6D2C] hover:bg-[#A07C32] text-white text-xs font-semibold rounded-xl transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            <span>{isEditing ? 'Save Changes' : 'Publish Fragrance'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Details (2 cols) */}
        <div className="lg:col-span-2 space-y-6">
          {/* General Info */}
          <div className="bg-white border border-[#E8E4DA] rounded-2xl p-5 shadow-xs space-y-4">
            <h3 className="font-serif text-base font-bold text-[#141414]">Title & Identity</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#141414] block">
                  English Title *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => handleNameChange(e.target.value)}
                  placeholder="e.g. Royal Amber Taifi"
                  className="w-full bg-[#FAF9F5] border border-[#DDD7C9] rounded-xl px-3 py-2 text-xs text-[#141414] focus:outline-none focus:border-[#8C6D2C]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#141414] block">
                  Urdu Title (نستعلیق / عربی)
                </label>
                <input
                  type="text"
                  dir="rtl"
                  value={nameUrdu}
                  onChange={(e) => setNameUrdu(e.target.value)}
                  placeholder="مثال: رائل عنبر طائفی"
                  className="w-full bg-[#FAF9F5] border border-[#DDD7C9] rounded-xl px-3 py-2 text-xs text-[#141414] font-urdu focus:outline-none focus:border-[#8C6D2C]"
                />
              </div>

              <div className="space-y-1 sm:col-span-2">
                <label className="text-xs font-semibold text-[#141414] block">
                  Subtitle / Distillation Tagline
                </label>
                <input
                  type="text"
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  placeholder="e.g. Aged Wild Aquilaria Distillation / Pure White Musk"
                  className="w-full bg-[#FAF9F5] border border-[#DDD7C9] rounded-xl px-3 py-2 text-xs text-[#141414] focus:outline-none focus:border-[#8C6D2C]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#141414] block">
                  Fragrance Family *
                </label>
                <select
                  value={fragranceFamily}
                  onChange={(e) => setFragranceFamily(e.target.value as FragranceFamily)}
                  className="w-full bg-[#FAF9F5] border border-[#DDD7C9] rounded-xl px-3 py-2 text-xs text-[#141414] focus:outline-none focus:border-[#8C6D2C] cursor-pointer"
                >
                  {FAMILIES.map((fam) => (
                    <option key={fam} value={fam}>
                      {fam}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#141414] block">Gender *</label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value as Gender)}
                  className="w-full bg-[#FAF9F5] border border-[#DDD7C9] rounded-xl px-3 py-2 text-xs text-[#141414] focus:outline-none focus:border-[#8C6D2C] cursor-pointer"
                >
                  {GENDERS.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Descriptions */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#141414] block">
                Artisanal Story & Description (English)
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe distillation source, pulse point aroma, and maturity..."
                className="w-full bg-[#FAF9F5] border border-[#DDD7C9] rounded-xl p-3 text-xs text-[#141414] focus:outline-none focus:border-[#8C6D2C]"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#141414] block">
                Urdu Description (اردو تفصیل)
              </label>
              <textarea
                rows={2}
                dir="rtl"
                value={urduDescription}
                onChange={(e) => setUrduDescription(e.target.value)}
                placeholder="اردو زبان میں عطر کی تفصیل لکھیں..."
                className="w-full bg-[#FAF9F5] border border-[#DDD7C9] rounded-xl p-3 text-xs text-[#141414] font-urdu focus:outline-none focus:border-[#8C6D2C]"
              />
            </div>
          </div>

          {/* Olfactory Notes */}
          <div className="bg-white border border-[#E8E4DA] rounded-2xl p-5 shadow-xs space-y-4">
            <h3 className="font-serif text-base font-bold text-[#141414]">Olfactory Pyramid Notes</h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#141414] block">
                  Top Notes (Comma separated)
                </label>
                <input
                  type="text"
                  value={topNotes}
                  onChange={(e) => setTopNotes(e.target.value)}
                  placeholder="e.g. Cardamom, Birch"
                  className="w-full bg-[#FAF9F5] border border-[#DDD7C9] rounded-xl px-3 py-2 text-xs text-[#141414] focus:outline-none focus:border-[#8C6D2C]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#141414] block">
                  Heart Notes (Comma separated)
                </label>
                <input
                  type="text"
                  value={heartNotes}
                  onChange={(e) => setHeartNotes(e.target.value)}
                  placeholder="e.g. Cambodian Oud, Leather"
                  className="w-full bg-[#FAF9F5] border border-[#DDD7C9] rounded-xl px-3 py-2 text-xs text-[#141414] focus:outline-none focus:border-[#8C6D2C]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#141414] block">
                  Base Notes (Comma separated)
                </label>
                <input
                  type="text"
                  value={baseNotes}
                  onChange={(e) => setBaseNotes(e.target.value)}
                  placeholder="e.g. Ambergris, Oakmoss"
                  className="w-full bg-[#FAF9F5] border border-[#DDD7C9] rounded-xl px-3 py-2 text-xs text-[#141414] focus:outline-none focus:border-[#8C6D2C]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#141414] block">
                  Longevity Rating
                </label>
                <input
                  type="text"
                  value={longevity}
                  onChange={(e) => setLongevity(e.target.value)}
                  placeholder="e.g. 14+ Hours on Skin / 36+ Hours on Fabric"
                  className="w-full bg-[#FAF9F5] border border-[#DDD7C9] rounded-xl px-3 py-2 text-xs text-[#141414] focus:outline-none focus:border-[#8C6D2C]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#141414] block">
                  Projection / Sillage
                </label>
                <input
                  type="text"
                  value={projection}
                  onChange={(e) => setProjection(e.target.value)}
                  placeholder="e.g. Regal and commanding with 2-meter trail"
                  className="w-full bg-[#FAF9F5] border border-[#DDD7C9] rounded-xl px-3 py-2 text-xs text-[#141414] focus:outline-none focus:border-[#8C6D2C]"
                />
              </div>
            </div>
          </div>

          {/* Pricing & Size Variants */}
          <div className="bg-white border border-[#E8E4DA] rounded-2xl p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-serif text-base font-bold text-[#141414]">Size Variants & Pricing</h3>
                <p className="text-xs text-[#7A705E]">
                  Configure bottle sizes, selling prices, and in-stock toggles
                </p>
              </div>
              <button
                type="button"
                onClick={handleAddVariant}
                className="px-3 py-1.5 bg-[#FAF6EE] hover:bg-[#8C6D2C] hover:text-white text-[#8C6D2C] border border-[#E5DEC9] text-xs font-semibold rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Variant</span>
              </button>
            </div>

            <div className="space-y-3">
              {variants.map((v, i) => (
                <div
                  key={i}
                  className="p-3 bg-[#FAF9F5] border border-[#EFECE5] rounded-xl grid grid-cols-1 sm:grid-cols-5 gap-3 items-center"
                >
                  <div className="space-y-1">
                    <span className="text-[10px] text-[#7A705E] block">Size</span>
                    <select
                      value={v.size}
                      onChange={(e) =>
                        handleVariantChange(i, 'size', e.target.value as ProductVariant['size'])
                      }
                      className="w-full bg-white border border-[#DDD7C9] rounded-lg px-2 py-1.5 text-xs text-[#141414] cursor-pointer"
                    >
                      <option value="3ml">3ml</option>
                      <option value="6ml">6ml</option>
                      <option value="12ml">12ml</option>
                      <option value="30ml">30ml</option>
                      <option value="Discovery Set">Discovery Set</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] text-[#7A705E] block">
                      Price ({storeConfig.currency})
                    </span>
                    <input
                      type="number"
                      min={0}
                      value={v.price}
                      onChange={(e) =>
                        handleVariantChange(i, 'price', parseInt(e.target.value) || 0)
                      }
                      className="w-full bg-white border border-[#DDD7C9] rounded-lg px-2 py-1.5 text-xs text-[#141414]"
                    />
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] text-[#7A705E] block">Original Price (Strike)</span>
                    <input
                      type="number"
                      min={0}
                      value={v.originalPrice || ''}
                      onChange={(e) =>
                        handleVariantChange(i, 'originalPrice', parseInt(e.target.value) || 0)
                      }
                      placeholder="Optional"
                      className="w-full bg-white border border-[#DDD7C9] rounded-lg px-2 py-1.5 text-xs text-[#141414]"
                    />
                  </div>

                  <div className="space-y-1 flex items-center pt-3">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={v.inStock}
                        onChange={(e) => handleVariantChange(i, 'inStock', e.target.checked)}
                        className="rounded text-[#8C6D2C] focus:ring-[#8C6D2C]"
                      />
                      <span className="text-xs font-medium text-[#141414]">In Stock</span>
                    </label>
                  </div>

                  <div className="flex justify-end pt-3">
                    <button
                      type="button"
                      onClick={() => handleRemoveVariant(i)}
                      className="p-1.5 text-[#888] hover:text-rose-600 transition-colors cursor-pointer"
                      title="Remove variant"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Media, Badges, URL Slug (1 col) */}
        <div className="space-y-6">
          {/* Main Product Image */}
          <div className="bg-white border border-[#E8E4DA] rounded-2xl p-5 shadow-xs space-y-3">
            <h3 className="font-serif text-base font-bold text-[#141414]">Attar Visual Asset</h3>

            <div className="aspect-square bg-[#FAF9F5] border border-[#DDD7C9] rounded-xl overflow-hidden flex items-center justify-center relative group">
              <img
                src={image}
                alt={name || 'Preview'}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    '/src/assets/images/product_royal_oud_1790280156360.jpg';
                }}
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#141414] block">Image URL Path</label>
              <input
                type="text"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                placeholder="/src/assets/images/..."
                className="w-full bg-[#FAF9F5] border border-[#DDD7C9] rounded-xl px-3 py-2 text-xs text-[#141414] focus:outline-none focus:border-[#8C6D2C]"
              />
              <p className="text-[10px] text-[#888]">
                Can use local image assets or hosted HTTPS URLs.
              </p>
            </div>
          </div>

          {/* Badges & Marketing */}
          <div className="bg-white border border-[#E8E4DA] rounded-2xl p-5 shadow-xs space-y-3">
            <h3 className="font-serif text-base font-bold text-[#141414]">Merchandising Badges</h3>

            <div className="space-y-2.5">
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={featured}
                  onChange={(e) => setFeatured(e.target.checked)}
                  className="rounded text-[#8C6D2C] focus:ring-[#8C6D2C]"
                />
                <div>
                  <span className="text-xs font-semibold text-[#141414] block">Featured Product</span>
                  <span className="text-[10px] text-[#7A705E]">Display in homepage masterpieces</span>
                </div>
              </label>

              <label className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={bestSeller}
                  onChange={(e) => setBestSeller(e.target.checked)}
                  className="rounded text-[#8C6D2C] focus:ring-[#8C6D2C]"
                />
                <div>
                  <span className="text-xs font-semibold text-[#141414] block">Best Seller</span>
                  <span className="text-[10px] text-[#7A705E]">Highlight with gold bestseller badge</span>
                </div>
              </label>

              <label className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isNewArrival}
                  onChange={(e) => setIsNewArrival(e.target.checked)}
                  className="rounded text-[#8C6D2C] focus:ring-[#8C6D2C]"
                />
                <div>
                  <span className="text-xs font-semibold text-[#141414] block">New Arrival</span>
                  <span className="text-[10px] text-[#7A705E]">Flag in new creations filter</span>
                </div>
              </label>
            </div>
          </div>

          {/* URL Slug */}
          <div className="bg-white border border-[#E8E4DA] rounded-2xl p-5 shadow-xs space-y-2">
            <label className="text-xs font-semibold text-[#141414] block">Storefront URL Slug</label>
            <input
              type="text"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="e.g. royal-amber-taifi"
              className="w-full bg-[#FAF9F5] border border-[#DDD7C9] rounded-xl px-3 py-2 text-xs font-mono text-[#141414] focus:outline-none focus:border-[#8C6D2C]"
            />
            <p className="text-[10px] text-[#888]">
              Public link: <code>/product/{slug || '...'}</code>
            </p>
          </div>
        </div>
      </div>
    </form>
  );
};
