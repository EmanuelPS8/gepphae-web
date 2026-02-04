export function NavMenu() {
  function handleOnClick() {
    alert('Nav menu');
  }

  return (
    <div>
      <button type="button" onClick={handleOnClick}>
        <i className="bi bi-list text-4xl pl-3 "></i>
      </button>
    </div>
  );
}
