// Layout compartilhado de toda a área /admin (login e painel).
export const metadata = {
  title: {
    default: "Painel do atendente",
    template: "%s · Painel Cleiton Fernandes",
  },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }) {
  return children;
}
