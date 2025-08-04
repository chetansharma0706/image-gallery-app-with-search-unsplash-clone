type VariantType = 'grid' | 'masonry' | 'justified';

const Image = ({ image, variant }: { image: any; variant: VariantType }) => {
  const description = image?.description || 'No description available';
  console.log(variant);
  const finalDescription =
    description.split(/[\s,]+/).length <= 12
      ? description
      : description.split(' ').slice(0, 12).join(' ') + '…';

  const aspectRatio = image.width / image.height;
  return (
    <div
      className={`relative group overflow-hidden ${
        variant === 'masonry' ? 'mb-4' : 'mb-0'
      }`}
    >
      <img
        src={image.urls.regular}
        alt={image.description}
        loading="lazy"
        className={`${
          variant === 'masonry' || variant === 'justified'
            ? ''
            : 'w-full h-full'
        } object-cover transition-transform duration-300 group-hover:scale-110 rounded-lg`}
        style={
          variant === 'justified'
            ? { width: `${250 * aspectRatio}px`, height: '250px' }
            : undefined
        }
      />
      <div className="absolute bottom-0 w-full h-1/3  bg-gradient-to-t from-black via-black to-transparent to-transparent  bg-opacity-100 flex items-end p-4 justify-center opacity-0 group-hover:opacity-70 transition-opacity duration-300">
        <p className="text-white text-lg font-bold">{finalDescription}</p>
      </div>
    </div>
  );
};

export default Image;
