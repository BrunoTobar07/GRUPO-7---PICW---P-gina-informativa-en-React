function Header({ darkMode, onToggleTheme }) {
  return (
    <header>
      <h1>Página React – PICW - Grupo 7</h1>
      <button onClick={onToggleTheme}>
        {darkMode ? "Modo Claro" : "Modo Oscuro"}
      </button>
    </header>
  );
}

export default Header;
