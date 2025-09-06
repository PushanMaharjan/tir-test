import type { FieldError } from "react-hook-form";

interface InputFieldProps {
  type?: string;
  placeholder: string;
  register: any;
  name: string;
  error?: FieldError;
}

const InputField = ({
  type = "text",
  placeholder,
  register,
  name,
  error,
}: InputFieldProps) => {
  return (
    <div>
      <input
        type={type}
        placeholder={placeholder}
        {...register(name)}
        className="w-full border border-[#00000050] p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00919350]"
      />
      {error && <p className="text-red-500 text-sm mt-1">{error.message}</p>}
    </div>
  );
};

export { InputField };
