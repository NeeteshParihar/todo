import { type FC } from "react";

const Footer: FC = () => {
  return (
    <footer className="w-full py-6 mt-auto border-t border-gray-100 bg-white">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} TodoApp. Built for productivity.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
