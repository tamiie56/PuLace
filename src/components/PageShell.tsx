import Header from "./Header";
import Footer from "./Footer";
import CartDrawer from "./CartDrawer";

export default function PageShell({ children, overlay = false }: { children: React.ReactNode; overlay?: boolean }) {
  return (
    <>
      <Header />
      <main className={overlay ? "" : "pt-24"}>{children}</main>
      <Footer />
      <CartDrawer />
    </>
  );
}
