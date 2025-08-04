import { CiSearch } from 'react-icons/ci';
const ImageGalleryInput = ({
  className = '',
  onChange,
  value,
}: {
  className: string;
  onChange: () => void;
  value: string;
}) => {
  return (
    <div className="relative border border-gray-700 bg-gray-100 rounded-full dark:bg-white/10 dark:border-white/10">
      <CiSearch
        className="absolute left-2 top-1/2 transform -translate-y-1/2 dark:text-white"
        size={20}
      />
      <input
        type="text"
        className={`ml-6 text-black px-4 py-2 font-semibold rounded-full dark:text-white appearance-none outline-none ${className}`}
        onChange={onChange}
        value={value}
      />
    </div>
  );
};

export default ImageGalleryInput;
