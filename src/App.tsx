import ImageGalleryHeader from './components/Header';
import Image from './components/Image';
import { useState, useEffect } from 'react';
import Loading from './components/Loading';
import useDebounce from './hooks/debounce';
import JustifiedGallery from './components/justifiedImage';

const ACCESS_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;
type VariantType = 'grid' | 'masonry' | 'justified';

const App = ({ variant }: { variant: VariantType }) => {
  const [query, setQuery] = useState('nature');
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMess, setErrorMess] = useState('');
  const [variantValue, setVariantValue] = useState(variant);

  const debouncedQuery = useDebounce(query, 500);

  useEffect(() => {
    setLoading(true);
    setErrorMess('');
    const controller = new AbortController();
    const fetchPhotos = async (perPage = 40) => {
      try {
        if (!query) throw new Error('Search field is empty');
        const res = await fetch(
          `https://api.unsplash.com/search/photos?page=1&query=${debouncedQuery}&per_page=${perPage}&client_id=${ACCESS_KEY}`,
          { signal: controller.signal }
        );
        if (!res.ok) throw new Error('Failed to fetch photos');

        const data = await res.json();
        if (data.results.length === 0) throw new Error('No photos found');

        setImages(data.results);
      } catch (error: any) {
        if (error.name !== 'AbortError') {
          setErrorMess(error.message);
        }
      } finally {
        setLoading(false);
      }
    };

    // Optional: delay the fetch if you want
    fetchPhotos(50);

    return () => {
      controller.abort();
    };
  }, [debouncedQuery]);

  console.log(images.length);
  return (
    <div className="min-h-screen bg-gray-200 font-[poppins] dark:bg-black">
      <ImageGalleryHeader
        query={query}
        setQuery={setQuery}
        setVariant={setVariantValue}
        variant={variantValue}
      />

      <main className="max-w-screen-2xl mx-auto mt-16 px-4 flex justify-center">
        {loading ? (
          <Loading color="bg-gray-700 dark:bg-gray-200" />
        ) : errorMess ? (
          <p className="text-xl mx-auto text-red-500 dark:text-red-200">
            {errorMess}
          </p>
        ) : variantValue === 'justified' ? (
          <JustifiedGallery images={images} />
        ) : variantValue === 'masonry' ? (
          <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4">
            {images.map((image: any) => (
              <Image key={image.id} variant={variantValue} image={image} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((image: any) => (
              <Image key={image.id} variant={variantValue} image={image} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
