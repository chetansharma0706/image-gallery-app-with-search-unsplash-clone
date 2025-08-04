// components/Spinner.jsx
const Loading = ({
  size = '40',
  color = 'text-gray-200',
  className = '',
}: {
  size?: string;
  color?: string;
  className?: string;
}) => {
  return (
    <div className={`flex justify-center items-center ${className}`}>
      <div
        className={`animate-spin rounded-full border-4 border-t-transparent ${color}`}
        style={{ width: `${size}px`, height: `${size}px` }}
      />
    </div>
  );
};

export default Loading;
