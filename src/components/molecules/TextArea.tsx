import type { FieldError } from "react-hook-form";

interface TextareaFieldProps {
  placeholder: string;
  register: any;
  name: string;
  error?: FieldError;
  rows?: number;
}

const TextareaField = ({
  placeholder,
  register,
  name,
  error,
  rows = 4,
}: TextareaFieldProps) => {
  return (
    <div>
      <textarea
        placeholder={placeholder}
        rows={rows}
        {...register(name)}
        className="w-full border border-[#00000050] p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00919350]"
      />
      {error && <p className="text-red-500 text-sm mt-1">{error.message}</p>}
    </div>
  );
};

export { TextareaField };
