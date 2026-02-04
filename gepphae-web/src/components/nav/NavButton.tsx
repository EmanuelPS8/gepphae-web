interface NavButtonProps {
  icon: String;
  text?: String;
}

export function NavButton({ icon, text }: NavButtonProps) {
  function handleOnClick() {
    alert('Contact TODO');
  }
  return (
    <button type="button" className="bg-gray-50 flex items-center gap-2 px-3 py-1 rounded" onClick={handleOnClick}>
      <i className={`${icon}`}></i>
      {text}
    </button>
  );
}
