import { useEffect, useState, useRef } from 'react';

// const images = [
//   { src: "/img1.jpg", width: 4, height: 3 },
//   { src: "/img2.jpg", width: 3, height: 4 },
//   { src: "/img3.jpg", width: 16, height: 9 },
//   { src: "/img4.jpg", width: 4, height: 3 },
//   { src: "/img5.jpg", width: 3, height: 2 },
//   // Add more
// ];

const JustifiedGallery = ({ images }: { images: any }) => {
  const [rows, setRows] = useState<any[][]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  const targetRowHeight = 250;
  const gap = 10;

  useEffect(() => {
    if (!containerRef.current) return;
    const containerWidth = containerRef.current.offsetWidth;

    let currentRow = [];
    let currentRowWidth = 0;
    const allRows = [];

    for (let i = 0; i < images.length; i++) {
      const img = images[i];
      const aspectRatio = img.width / img.height;
      const scaledWidth = aspectRatio * targetRowHeight;

      currentRow.push({ ...img, aspectRatio });
      currentRowWidth += scaledWidth + gap;

      if (currentRowWidth >= containerWidth) {
        // Scale down row
        const totalAspectRatio = currentRow.reduce(
          (sum, img) => sum + img.aspectRatio,
          0
        );

        const rowHeight =
          (containerWidth - (currentRow.length - 1) * gap) / totalAspectRatio;

        const newRow = currentRow.map((img) => ({
          ...img,
          width: rowHeight * img.aspectRatio,
          height: rowHeight,
        }));

        allRows.push(newRow);
        currentRow = [];
        currentRowWidth = 0;
      }
    }

    if (currentRow.length > 0) {
      const rowHeight = targetRowHeight;
      const newRow = currentRow.map((img) => ({
        ...img,
        width: rowHeight * img.aspectRatio,
        height: rowHeight,
      }));
      allRows.push(newRow);
    }

    setRows(allRows);
  }, []);

  return (
    <div ref={containerRef} className="w-full">
      {rows.map((row, rowIndex) => (
        <div key={rowIndex} className="flex mb-2 gap-2">
          {row.map((img, i) => (
            <div className="relative group overflow-hidden">
              <img
                key={i}
                src={img.urls.regular}
                alt={img.description}
                style={{
                  width: `${img.width}px`,
                  height: `${img.height}px`,
                }}
                className="object-cover transition-transform duration-300 group-hover:scale-110 rounded-lg"
              />
              <div className="absolute bottom-0 w-full h-1/3  bg-gradient-to-t from-black via-black to-transparent to-transparent  bg-opacity-100 flex items-end p-4 justify-center opacity-0 group-hover:opacity-70 transition-opacity duration-300">
                <p className="text-white text-lg font-bold">
                  {img.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default JustifiedGallery;
