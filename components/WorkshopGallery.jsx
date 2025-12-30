import Image from "next/image";
import React from "react";

const WorkshopGallery = () => {
  const images = [
    "/images/workshops/WhatsApp Image 2025-12-29 at 3.02.31 PM.jpeg",
    "/images/workshops/WhatsApp Image 2025-12-29 at 3.02.32 PM (1).jpeg",
    "/images/workshops/WhatsApp Image 2025-12-29 at 3.02.32 PM.jpeg",
    "/images/workshops/WhatsApp Image 2025-12-29 at 3.02.33 PM (1).jpeg",
    "/images/workshops/WhatsApp Image 2025-12-29 at 3.02.33 PM (2).jpeg",
    "/images/workshops/WhatsApp Image 2025-12-29 at 3.02.33 PM (3).jpeg",
    "/images/workshops/WhatsApp Image 2025-12-29 at 3.02.33 PM (4).jpeg",
    "/images/workshops/WhatsApp Image 2025-12-29 at 3.02.33 PM (5).jpeg",
    "/images/workshops/WhatsApp Image 2025-12-29 at 3.02.33 PM (6).jpeg",
    "/images/workshops/WhatsApp Image 2025-12-29 at 3.02.33 PM.jpeg",
  ];

  return (
    <div className="flex flex-col justify-center items-center mt-12">
      <div className="text-center font-bold font-deca text-2xl text-indigo-500 dark:text-[#4cc9f0] mb-8">
        Workshops & Public Speaking
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-[90%] max-w-6xl mx-auto">
        {images.map((src, index) => (
          <div key={index} className="relative h-64 w-full overflow-hidden rounded-lg shadow-lg hover:scale-105 transition-transform duration-300">
            <Image
              src={src}
              alt={`Harsh Agarwal Indianmusk workshop Poornima College web development session ${index + 1}`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
        ))}
      </div>
      <p className="mt-6 text-center text-gray-600 dark:text-gray-400 max-w-2xl px-4">
        Glimpses from my workshops with college students.
      </p>
    </div>
  );
};

export default WorkshopGallery;
