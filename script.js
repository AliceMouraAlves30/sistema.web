/* style.css */

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background-color: #fdfdfd;
  color: #333;
  margin: 0;
  padding: 0;
  font-size: 18px;
  line-height: 1.6;
}

.menu-fixo {
  position: fixed;
  width: 100%;
  background-color: #0f4c81;
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  top: 0;
  z-index: 1000;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
}

.logo {
  font-size: 1.8rem;
  font-weight: bold;
  color: #fff;
}

nav ul {
  list-style: none;
  display: flex;
  gap: 1.5rem;
  margin: 0;
  padding: 0;
}

nav a {
  text-decoration: none;
  color: #fff;
  font-weight: 600;
  transition: color 0.3s ease;
  font-size: 1.1rem;
}

nav a:hover {
  color: #ffd700;
}

.home {
  padding: 6rem 2rem 4rem;
  text-align: center;
  background: #f4f7fa;
  border-bottom: 1px solid #ddd;
}

.apresentacao {
  max-width: 800px;
  margin: 0 auto;
}

.apresentacao h2 {
  font-size: 2.2rem;
  margin-bottom: 1rem;
  color: #0f4c81;
}

.apresentacao p {
  font-size: 1.25rem;
  margin-bottom: 2rem;
}

.botao {
  padding: 0.8rem 2rem;
  background-color: #0f4c81;
  color: #fff;
  text-decoration: none;
  font-weight: bold;
  border: none;
  border-radius: 8px;
  font-size: 1.1rem;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.botao:hover {
  background-color: #09345a;
}

form {
  background-color: #fff;
  padding: 2rem;
  border-radius: 10px;
  max-width: 600px;
  margin: 0 auto;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.05);
}

form input, form textarea {
  width: 100%;
  padding: 0.75rem;
  margin: 0.5rem 0 1rem;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 1rem;
  resize: vertical;
}

footer {
  background-color: #0f4c81;
  color: #fff;
  text-align: center;
  padding: 1.5rem;
  font-size: 1rem;
  margin-top: 2rem;
}

@media screen and (max-width: 768px) {
  nav ul {
    flex-direction: column;
    gap: 1rem;
  }

  .menu-fixo {
    flex-direction: column;
    align-items: flex-start;
  }

  .apresentacao h2 {
    font-size: 1.8rem;
  }

  .apresentacao p, nav a {
    font-size: 1rem;
  }
}
