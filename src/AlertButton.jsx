function AlertButton() {
  const handleClick = () => {
    alert("Hello React");
  };

  return (
    <button type="button" onClick={handleClick}>
      Klik Saya
    </button>
  );
}

export default AlertButton;
