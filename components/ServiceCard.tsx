import { Anton, Great_Vibes } from "next/font/google";

const anton = Anton({
    weight: "400",
    subsets: ["latin"],
  });
  
  const greatVibes = Great_Vibes({
    weight: "400",
    subsets: ["latin"],
  });

type ServiceCardProps = {
    title: string;
    price: string;
    description?: string;
    onSelect: () => void;
};


export default function ServiceCard({
    title,
    price,
    description,
    onSelect,
}: ServiceCardProps) {
    return (
        <div onClick={onSelect} className="cursor-pointer rounded-xl border p-6 shadow-md transition hover:shadow-xl text-center flex flex-col min-h-[180px]">
            <h3 className={`${anton.className} text-2xl`}>
                {title}
            </h3>

            <p className="mb-3 text-3xl font-semibold">
                {price}
            </p>
            {description && (
  <p className="text-gray-600">
    {description}
  </p>
)}
        </div>
    );
}