function NameList() {
  const names = ["Budi", "Siti", "Andi", "Rina"];

  return (
    <ul>
      {names.map((name, index) => (
        <li key={index}>{name}</li>
      ))}
    </ul>
  );
}

export default NameList;
