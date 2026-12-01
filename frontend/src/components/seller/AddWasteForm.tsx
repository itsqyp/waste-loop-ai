import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import wasteFormData from "../../data/addWasteForm.json";

function AddWasteForm() {
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState("");
  const [isScanned, setIsScanned] = useState(false);

  const [category, setCategory] = useState("");
  const [weight, setWeight] = useState("");
  const [primaryFiber, setPrimaryFiber] = useState("");
  const [primaryPercentage, setPrimaryPercentage] = useState("95");
  const [secondaryFiber, setSecondaryFiber] = useState("");
  const [secondaryPercentage, setSecondaryPercentage] = useState("5");

  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setImage(file);
    setImagePreview(URL.createObjectURL(file));
    setIsScanned(false);
    setCategory("");
  };

  const handleAIScan = () => {
    if (!image) return;

    const result = wasteFormData.aiDemoResult;

    setCategory(result.category);
    setPrimaryFiber(result.composition[0].fiber);
    setPrimaryPercentage(String(result.composition[0].percentage));
    setSecondaryFiber(result.composition[1].fiber);
    setSecondaryPercentage(String(result.composition[1].percentage));
    setIsScanned(true);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // UI demonstration only.
    // Listing submission will be connected to the backend later.
  };

  const totalComposition =
    Number(primaryPercentage || 0) + Number(secondaryPercentage || 0);

  return (
    <div className="space-y-8">
      {/* Page Heading */}
      <div>
        <h1 className="text-2xl font-bold text-jet-black">Add New Waste</h1>
        <p className="mt-2 text-sm text-jet-black/60">
          Upload your waste material, scan it with AI, and provide listing
          details.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Photo Upload and AI Scan */}
        <section className="border border-jet-black/10 bg-white p-6">
          <div className="mb-5">
            <h2 className="text-lg font-semibold text-jet-black">
              Waste Photo & AI Identification
            </h2>
            <p className="mt-1 text-sm text-jet-black/50">
              Upload a clear photo of your waste material for category
              prediction.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Upload Area */}
            <div>
              <label
                htmlFor="wasteImage"
                className="flex min-h-64 cursor-pointer flex-col items-center justify-center border-2 border-dashed border-jet-black/20 bg-porcelain p-6 text-center transition-colors hover:border-dusty-olive"
              >
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="Waste material preview"
                    className="max-h-56 w-full object-contain"
                  />
                ) : (
                  <>
                    <i className="ri-image-add-line text-5xl text-dusty-olive" />
                    <p className="mt-4 text-sm font-semibold text-jet-black">
                      Upload Waste Photo
                    </p>
                    <p className="mt-2 text-xs text-jet-black/50">
                      Click to browse JPG, PNG or WEBP
                    </p>
                  </>
                )}
              </label>

              <input
                id="wasteImage"
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleImageChange}
                className="hidden"
              />

              {image && (
                <div className="mt-3 flex items-center justify-between gap-3">
                  <p className="truncate text-xs text-jet-black/60">
                    <i className="ri-image-line mr-1" />
                    {image.name}
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      setImage(null);
                      setImagePreview("");
                      setIsScanned(false);
                      setCategory("");
                    }}
                    className="shrink-0 text-xs font-semibold text-red-600 hover:text-red-800"
                  >
                    Remove
                  </button>
                </div>
              )}
            </div>

            {/* AI Scan */}
            <div className="flex flex-col justify-center border border-jet-black/10 p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center bg-dusty-olive/10 text-dusty-olive">
                  <i className="ri-scan-2-line text-2xl" />
                </div>

                <div>
                  <h3 className="font-semibold text-jet-black">
                    AI Material Scanner
                  </h3>
                  <p className="text-xs text-jet-black/50">
                    Automatic category and composition prediction
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleAIScan}
                disabled={!image}
                className="mt-6 flex w-full items-center justify-center gap-2 bg-dusty-olive px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-jet-black disabled:cursor-not-allowed disabled:opacity-40"
              >
                <i className="ri-sparkling-2-line text-lg" />
                Scan Photo with AI
              </button>

              {isScanned ? (
                <div className="mt-5 border border-dusty-olive/30 bg-dusty-olive/5 p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-jet-black">
                      Scan Completed
                    </span>
                    <span className="text-xs font-semibold text-dusty-olive">
                      <i className="ri-checkbox-circle-fill mr-1" />
                      Demo Result
                    </span>
                  </div>

                  <p className="mt-3 text-sm text-jet-black/60">
                    Predicted Category
                  </p>
                  <p className="text-lg font-bold text-jet-black">
                    {wasteFormData.aiDemoResult.category}
                  </p>

                  <div className="mt-3 flex items-center justify-between text-sm">
                    <span className="text-jet-black/60">Confidence Score</span>
                    <span className="font-bold text-dusty-olive">
                      {wasteFormData.aiDemoResult.confidence}%
                    </span>
                  </div>

                  <div className="mt-2 h-2 w-full bg-jet-black/10">
                    <div
                      className="h-full bg-dusty-olive"
                      style={{
                        width: `${wasteFormData.aiDemoResult.confidence}%`,
                      }}
                    />
                  </div>
                </div>
              ) : (
                <p className="mt-4 text-xs leading-5 text-jet-black/50">
                  Upload a photo and click Scan Photo with AI to see a sample
                  prediction and confidence score.
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Material Details */}
        <section className="border border-jet-black/10 bg-white p-6">
          <div className="mb-5">
            <h2 className="text-lg font-semibold text-jet-black">
              Material Details
            </h2>
            <p className="mt-1 text-sm text-jet-black/50">
              Review the AI result or manually select the correct category.
            </p>
          </div>

          <div>
            <label
              htmlFor="category"
              className="mb-2 block text-sm font-semibold text-jet-black"
            >
              Waste Category
            </label>

            <div className="relative">
              <select
                id="category"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                required
                className="w-full appearance-none border border-jet-black/20 bg-white px-4 py-3 pr-10 text-sm outline-none focus:border-dusty-olive"
              >
                <option value="" disabled>
                  Select waste category
                </option>

                {wasteFormData.categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>

              <i className="ri-arrow-down-s-line pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-lg text-dusty-olive" />
            </div>

            <p className="mt-2 text-xs text-jet-black/50">
              You can manually change the AI-predicted category if it is
              incorrect.
            </p>
          </div>
        </section>

        {/* Fibre Composition */}
        <section className="border border-jet-black/10 bg-white p-6">
          <div className="mb-5">
            <h2 className="text-lg font-semibold text-jet-black">
              Fibre Composition
            </h2>
            <p className="mt-1 text-sm text-jet-black/50">
              Specify the estimated fibre content of your waste material.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* Primary Fibre */}
            <div>
              <label
                htmlFor="primaryFiber"
                className="mb-2 block text-sm font-semibold"
              >
                Primary Fibre
              </label>

              <select
                id="primaryFiber"
                value={primaryFiber}
                onChange={(event) => setPrimaryFiber(event.target.value)}
                required
                className="w-full border border-jet-black/20 bg-white px-4 py-3 text-sm outline-none focus:border-dusty-olive"
              >
                <option value="">Select primary fibre</option>
                {wasteFormData.fiberTypes.map((fiber) => (
                  <option key={fiber} value={fiber}>
                    {fiber}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="primaryPercentage"
                className="mb-2 block text-sm font-semibold"
              >
                Primary Fibre Percentage (%)
              </label>

              <input
                id="primaryPercentage"
                type="number"
                min="0"
                max="100"
                value={primaryPercentage}
                onChange={(event) => setPrimaryPercentage(event.target.value)}
                required
                className="w-full border border-jet-black/20 bg-white px-4 py-3 text-sm outline-none focus:border-dusty-olive"
              />
            </div>

            {/* Secondary Fibre */}
            <div>
              <label
                htmlFor="secondaryFiber"
                className="mb-2 block text-sm font-semibold"
              >
                Secondary Fibre
              </label>

              <select
                id="secondaryFiber"
                value={secondaryFiber}
                onChange={(event) => setSecondaryFiber(event.target.value)}
                className="w-full border border-jet-black/20 bg-white px-4 py-3 text-sm outline-none focus:border-dusty-olive"
              >
                <option value="">Select secondary fibre (optional)</option>
                {wasteFormData.fiberTypes.map((fiber) => (
                  <option key={fiber} value={fiber}>
                    {fiber}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="secondaryPercentage"
                className="mb-2 block text-sm font-semibold"
              >
                Secondary Fibre Percentage (%)
              </label>

              <input
                id="secondaryPercentage"
                type="number"
                min="0"
                max="100"
                value={secondaryPercentage}
                onChange={(event) => setSecondaryPercentage(event.target.value)}
                className="w-full border border-jet-black/20 bg-white px-4 py-3 text-sm outline-none focus:border-dusty-olive"
              />
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-jet-black/10 pt-4">
            <span className="text-sm text-jet-black/60">Total Composition</span>

            <span
              className={`text-sm font-bold ${
                totalComposition === 100 ? "text-dusty-olive" : "text-red-600"
              }`}
            >
              {totalComposition}%
              {totalComposition === 100 ? " — Complete" : " — Must equal 100%"}
            </span>
          </div>
        </section>

        {/* Weight */}
        <section className="border border-jet-black/10 bg-white p-6">
          <div className="mb-5">
            <h2 className="text-lg font-semibold text-jet-black">
              Waste Quantity
            </h2>
            <p className="mt-1 text-sm text-jet-black/50">
              Enter the total available weight of this material.
            </p>
          </div>

          <div className="max-w-md">
            <label
              htmlFor="weight"
              className="mb-2 block text-sm font-semibold"
            >
              Total Weight
            </label>

            <div className="flex border border-jet-black/20 bg-white focus-within:border-dusty-olive">
              <input
                id="weight"
                type="number"
                min="0.01"
                step="0.01"
                value={weight}
                onChange={(event) => setWeight(event.target.value)}
                placeholder="Enter waste weight"
                required
                className="w-full px-4 py-3 text-sm outline-none"
              />

              <span className="flex items-center border-l border-jet-black/10 bg-porcelain px-5 text-sm font-semibold text-jet-black/60">
                kg
              </span>
            </div>
          </div>
        </section>

        {/* Submit */}
        <div className="flex flex-col justify-end gap-3 sm:flex-row">
          <button
            type="reset"
            onClick={() => {
              setImage(null);
              setImagePreview("");
              setIsScanned(false);
              setCategory("");
              setWeight("");
              setPrimaryFiber("");
              setPrimaryPercentage("95");
              setSecondaryFiber("");
              setSecondaryPercentage("5");
            }}
            className="border border-jet-black/20 px-6 py-3 text-sm font-semibold text-jet-black transition-colors hover:bg-porcelain"
          >
            Reset Form
          </button>

          <button
            type="submit"
            disabled={
              !image || !category || !weight || totalComposition !== 100
            }
            className="flex items-center justify-center gap-2 bg-dusty-olive px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-jet-black disabled:cursor-not-allowed disabled:opacity-40"
          >
            <i className="ri-save-line text-lg" />
            Save Waste Listing
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddWasteForm;
