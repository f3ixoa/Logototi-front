function Header() {
  return (
    <div className="header">
      <input placeholder="Поиск..." />

      <div className="user">
        <div className="avatar">AC</div>
        <div>
          <div className="name">Алексей С.</div>
          <div className="role">Администратор</div>
        </div>
      </div>
    </div>
  );
}
export default Header