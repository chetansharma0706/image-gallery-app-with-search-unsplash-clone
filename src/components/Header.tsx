import ImageGalleryInput from './Input';

const ImageGalleryHeader = ({
  query,
  setQuery,
  setVariant,
  variant,
}: {
  query: string;
  setQuery: any;
  setVariant: any;
  variant: string;
}) => {
  return (
    <header className="py-4 border-b border-gray-200 dark:border-white/10">
      <div className="max-w-screen-2xl mx-auto">
        <div className="flex justify-around items-center px-4">
          <h1 className="flex items-center text-2xl font-bold text-black dark:text-white">
            Image Gallery <span className="text-xl mb-1 ml-1">📸 </span>
          </h1>
          <ImageGalleryInput
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            className="flex items-center gap-2 bg-gray-900 text-white px-4 py-2 rounded-full font-bold dark:bg-gray-100 dark:text-black"
            onClick={() =>
              setVariant(variant === 'masonry' ? 'grid' : 'masonry')
            }
          >
            Change to {variant === 'masonry' ? 'grid' : 'masonry'} style
          </button>
        </div>
      </div>
    </header>
  );
};

export default ImageGalleryHeader;
