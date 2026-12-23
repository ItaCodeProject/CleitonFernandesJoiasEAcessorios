// Layout da loja (páginas públicas). A área /admin usa o próprio layout.
export default function StoreLayout({ children }) {
  return (
    <>
      <nav className='flex w-full justify-center'>
        NavBar Layout padrão
      </nav>
      <main>{children}</main>
      <footer className='flex w-full justify-center'>
        Footer Layout padrão
      </footer>
    </>
  );
}
