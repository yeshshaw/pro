import mnistImage from '../assets/pexels-thisisengineering-3861969.jpg';
import spotifyImage from '../assets/pexels-julio-lopez-75309646-13688501.jpg';
import bankingImage from '../assets/pexels-pavel-danilyuk-7654426.jpg';
import ecommerceImage from '../assets/pexels-shoper-pl-550490863-16675632.jpg';
import aiInterview from '../assets/pexels-peaky-29459444.jpg'

const projectsData = [
    {
    id: 'Inter prep',
    title: 'AI-Interview Preparation Website',
    description: 'A functional website experience with product listings, cart flow, and checkout UI.',
    image: aiInterview,
    tech: ['REACT', 'SCSS' , 'NODE.JS' , 'MONGODB'],
    demoUrl: 'https://interview-ai-full-stack-1.onrender.com/',
    sourceUrl: '',
    status: 'Live Demo Available',
    role: 'Implemented responsive  UI patterns'
  },
  {
    id: 'mnist-digit-predictor',
    title: 'A Number Prediction',
    description: 'A web application that predicts handwritten digits using machine learning.',
    image: mnistImage,
    tech: ['HTML', 'CSS', 'JavaScript', 'Python', 'ANN'],
    demoUrl: 'https://mnist-app-rmsj.onrender.com',
    sourceUrl: '',
    status: 'Live Demo Available',
    role: 'Built end-to-end ML web experience'
  },
  {
    id: 'spotify-clone',
    title: 'Spotify Clone',
    description: 'A full-stack Spotify clone with music streaming UI and backend integration.',
    image: spotifyImage,
    tech: ['React', 'Node.js', 'MongoDB', 'JavaScript'],
    demoUrl: '',
    sourceUrl: 'https://github.com/yeshshaw/spotify_fullstack/tree/main',
    status: 'Source Available',
    role: 'Designed frontend and integrated backend APIs'
  },
  {
    id: 'banking-ledger-system',
    title: 'Banking Ledger System',
    description: 'A backend system to manage transactions, accounts, and balances using ledger logic.',
    image: bankingImage,
    tech: ['Node.js', 'MongoDB', 'Express'],
    demoUrl: '',
    sourceUrl: 'https://github.com/yeshshaw/Banking_Ledger_System/tree/main',
    status: 'Source Available',
    role: 'Implemented ledger-first backend architecture'
  },
  {
    id: 'ecommerce-website',
    title: 'E-commerce Website',
    description: 'A functional e-commerce experience with product listings, cart flow, and checkout UI.',
    image: ecommerceImage,
    tech: ['HTML', 'CSS'],
    demoUrl: '',
    sourceUrl: '',
    status: 'Case Study in Progress',
    role: 'Implemented responsive commerce UI patterns'
  } 

];

export default projectsData;
