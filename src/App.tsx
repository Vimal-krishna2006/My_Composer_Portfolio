import { usePage } from "./hooks/usePage";
import { About } from "./pages/About";
import { Enquire } from "./pages/Enquire";
import { Home } from "./pages/Home";
import { Works } from "./pages/Works";

const pages = { home: Home, works: Works, enquire: Enquire, about: About };

export default function App() {
  const Page = pages[usePage()];
  return <Page />;
}
