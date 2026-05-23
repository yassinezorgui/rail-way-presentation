import SlideContainer from './components/SlideContainer';
import Slide1Problem from './slides/Slide1Problem';
import Slide2Solution from './slides/Slide2Solution';
import Slide3Product from './slides/Slide3Product';
import Slide4Riley from './slides/Slide4Riley';
import Slide5TechPrivacy from './slides/Slide5TechPrivacy';
import Slide6Market from './slides/Slide6Market';
import Slide7Business from './slides/Slide7Business';
import Slide8Impact from './slides/Slide8Impact';
import Slide9Closing from './slides/Slide9Closing';

const slides = [
  Slide1Problem,
  Slide2Solution,
  Slide3Product,
  Slide4Riley,
  Slide5TechPrivacy,
  Slide6Market,
  Slide7Business,
  Slide8Impact,
  Slide9Closing,
];

export default function App() {
  return (
    <div className="w-screen min-h-screen bg-slate-900 overflow-hidden">
      <SlideContainer slides={slides} />
    </div>
  );
}
