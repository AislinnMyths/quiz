import { categories } from "./quizData";
import CategoryCard from "./categoryCard";
import { useState } from "react";

export default function Categories({ onSelect }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <section className=" flex flex-col items-center justify-around min-h-screen pb-110">
      <div>
        <h1 className="text-mint text-6xl font-bold mb-20">Quizzes</h1>
      </div>

      <div className={`stack ${isOpen ? "open" : ""}`}>
        {categories.map((cat) => (
          <CategoryCard
            key={cat.id}
            cat={cat}
            onSelect={onSelect}
            isOpen={isOpen}
            onOpen={() => setIsOpen(true)}
          />
        ))}
      </div>
    </section>
  );
}
