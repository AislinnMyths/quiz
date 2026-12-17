import "./home.css";

export default function CategoryCard({ cat, onSelect, isOpen, onOpen }) {
  function handleClick(e) {
    const isTouch = e.nativeEvent.pointerType === "touch";
    if (isTouch && !isOpen) {
      onOpen();
    } else {
      onSelect(cat.id);
    }
  }

  return (
    <div
      className={`card flex items-center justify-center text-white text-center whitespace-pre-line font-bold ${cat.cardClass}`}
      onClick={handleClick}
    >
      {cat.name}
    </div>
  );
}
