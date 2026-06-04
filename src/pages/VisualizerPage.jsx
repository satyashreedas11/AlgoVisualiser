import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { VisualizerView } from '../components/visualizer/VisualizerView';

export function VisualizerPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <motion.div
      key="visualizer"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="p-6 max-w-[1600px] mx-auto"
    >
      <VisualizerView 
        algorithmId={id} 
        onBack={() => navigate('/')} 
      />
    </motion.div>
  );
}
