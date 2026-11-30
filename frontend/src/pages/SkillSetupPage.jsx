import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';

const API_BASE_URL = 'http://localhost:8090/api';

export default function SkillSetupPage() {
  const { skillId } = useParams();
  const navigate = useNavigate();
  const [skill, setSkill] = useState(null);
  const [loading, setLoading] = useState(true);

  // Form State
  const [level, setLevel] = useState('');
  const [goal, setGoal] = useState('');
  const [time, setTime] = useState('');

  useEffect(() => {
    const fetchSkill = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/skills/${skillId}`);
        setSkill(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching skill:', error);
        setLoading(false);
      }
    };
    fetchSkill();
  }, [skillId]);

  const handleStartRoadmap = (e) => {
    e.preventDefault();
    if (!level || !goal || !time) return;
    
    // In a real app, we would save these preferences to the user's profile in the DB here
    // For MVP, we pass them as state or just navigate to the roadmap
    navigate(`/roadmap/${skillId}`);
  };

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!skill) {
    return <div className="text-center py-20 text-gray-500">Skill not found</div>;
  }

  const OptionCard = ({ label, value, current, setter }) => (
    <div 
      onClick={() => setter(value)}
      className={`border-2 rounded-xl p-4 cursor-pointer transition-all flex items-center justify-between ${current === value ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-blue-300'}`}
    >
      <span className={`font-medium ${current === value ? 'text-blue-900' : 'text-gray-700'}`}>{label}</span>
      {current === value && <CheckCircle2 className="w-5 h-5 text-blue-600" />}
    </div>
  );

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center text-gray-500 hover:text-gray-900 mb-8 transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-2" /> Back
      </button>

      <div className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Personalize your {skill.name} journey</h1>
        <p className="text-gray-600">Tell us a bit about yourself so we can adapt the roadmap to your needs.</p>
      </div>

      <form onSubmit={handleStartRoadmap} className="space-y-10">
        
        {/* Question 1 */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">What is your current level?</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <OptionCard label="Beginner" value="beginner" current={level} setter={setLevel} />
            <OptionCard label="Intermediate" value="intermediate" current={level} setter={setLevel} />
            <OptionCard label="Advanced" value="advanced" current={level} setter={setLevel} />
          </div>
        </div>

        {/* Question 2 */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Why are you learning this?</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <OptionCard label="College / University" value="college" current={goal} setter={setGoal} />
            <OptionCard label="Placement / Interview" value="interview" current={goal} setter={setGoal} />
            <OptionCard label="Career Growth" value="career" current={goal} setter={setGoal} />
            <OptionCard label="Personal Project" value="project" current={goal} setter={setGoal} />
          </div>
        </div>

        {/* Question 3 */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">How much time can you study each day?</h3>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <OptionCard label="30 mins" value="30" current={time} setter={setTime} />
            <OptionCard label="1 hour" value="60" current={time} setter={setTime} />
            <OptionCard label="2 hours" value="120" current={time} setter={setTime} />
            <OptionCard label="3+ hours" value="180" current={time} setter={setTime} />
          </div>
        </div>

        <div className="pt-6 border-t border-gray-200 flex justify-end">
          <button
            type="submit"
            disabled={!level || !goal || !time}
            className={`px-8 py-3 rounded-full font-semibold text-white transition-all ${(!level || !goal || !time) ? 'bg-blue-300 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 shadow-md hover:shadow-lg'}`}
          >
            Generate Roadmap
          </button>
        </div>

      </form>
    </div>
  );
}
