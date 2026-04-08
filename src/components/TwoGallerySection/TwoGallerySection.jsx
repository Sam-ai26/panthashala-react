import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./TwoGallerySection.css";
import {
  ChevronLeft,
  ChevronRight,
  X,
  ZoomIn,
  ArrowRight,
} from "lucide-react";

/* ===== Images ===== */
const shantiniketanImages = [
  "https://images.unsplash.com/photo-1597047084897-51e81819a499",
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
];

const dooarsImages = [
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  "https://images.unsplash.com/photo-1441974231531-c6227db76b6e",
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
];

/* ===== Column Component ===== */
const GalleryColumn = ({ title, images, onImageClick, type }) => {
  return (
    <div className="flex flex-col">
      
      {/* Title */}
      <div className="flex items-center gap-3 mb-4">
        <div className="flex-1 h-px bg-gray-300"></div>
        <h3 className="text-xl font-semibold text-gray-800 whitespace-nowrap">
          {title}
        </h3>
        <div className="flex-1 h-px bg-gray-300"></div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 gap-2">
        {images.slice(0, 4).map((img, index) => (
          <div
            key={index}
            onClick={() => onImageClick(type, index)}
            className="relative overflow-hidden rounded-md cursor-pointer group aspect-4/3"
          >
            <img
              src={`${img}?auto=format&fit=crop&w=700&q=80`}
              alt="gallery"
              className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
              <ZoomIn className="text-white w-6 h-6" />
            </div>
          </div>
        ))}
      </div>

      {/* CTA (Dynamic) */}
      <div className="mt-5 mx-auto">
        <Link
          to={`/gallery/${type}`}
          className="inline-flex items-center gap-2 bg-[#027e48] text-white px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 hover:bg-[#025f36] hover:gap-3"
        >
          {type === "shantiniketan"
            ? "Explore Shantiniketan"
            : "Explore Dooars"}
          <ArrowRight size={18} />
        </Link>
      </div>
    </div>
  );
};

/* ===== Main Section ===== */
const TwoGallerySection = () => {
  const [lightbox, setLightbox] = useState({
    open: false,
    images: [],
    index: 0,
  });

  const openLightbox = (type, index) => {
    const images =
      type === "shantiniketan"
        ? shantiniketanImages
        : dooarsImages;

    setLightbox({
      open: true,
      images,
      index,
    });
  };

  const closeLightbox = () => {
    setLightbox({ open: false, images: [], index: 0 });
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setLightbox((prev) => ({
      ...prev,
      index:
        prev.index === 0
          ? prev.images.length - 1
          : prev.index - 1,
    }));
  };

  const nextImage = (e) => {
    e.stopPropagation();
    setLightbox((prev) => ({
      ...prev,
      index:
        prev.index === prev.images.length - 1
          ? 0
          : prev.index + 1,
    }));
  };

  return (
    <section className="w-full py-25 bg-white glry-section">

      {/* Heading */}
      <div className="px-6 md:px-12 mb-8">
        <h2 className="glry-heading text-2xl md:text-3xl font-semibold">
          Gallery
        </h2>
      </div>

      {/* Layout */}
      <div className="px-2 md:px-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <GalleryColumn
          title="Shantiniketan"
          images={shantiniketanImages}
          type="shantiniketan"
          onImageClick={openLightbox}
        />

        <GalleryColumn
          title="Dooars"
          images={dooarsImages}
          type="dooars"
          onImageClick={openLightbox}
        />
      </div>

      {/* ===== Lightbox ===== */}
      {lightbox.open && (
        <div
          onClick={closeLightbox}
          className="fixed inset-0 bg-black/90 flex items-center justify-center z-50"
        >
          {/* Close */}
          <button
            onClick={closeLightbox}
            className="absolute top-5 right-5 text-white cursor-pointer z-10"
          >
            <X size={28} />
          </button>

          {/* Prev */}
          <button
            onClick={prevImage}
            className="absolute left-5 text-white cursor-pointer z-10"
          >
            <ChevronLeft size={40} />
          </button>

          {/* Image Slider */}
          <div className="w-full max-w-4xl overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(-${lightbox.index * 100}%)`,
              }}
            >
              {lightbox.images.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt="preview"
                  className="w-full shrink-0 object-contain max-h-[80vh]"
                />
              ))}
            </div>
          </div>

          {/* Next */}
          <button
            onClick={nextImage}
            className="absolute right-5 text-white cursor-pointer z-10"
          >
            <ChevronRight size={40} />
          </button>
        </div>
      )}
    </section>
  );
};

export default TwoGallerySection;