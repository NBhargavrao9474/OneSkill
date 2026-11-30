import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, PlayCircle, CheckCircle2, Circle, Lock, ExternalLink, Code, Lightbulb, FileText, LayoutList } from 'lucide-react';

const API_BASE_URL = 'http://localhost:8090/api';

export default function RoadmapPage() {
  const { skillId } = useParams();
  const navigate = useNavigate();
  
  const [skill, setSkill] = useState(null);
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTopic, setActiveTopic] = useState(null);
  
  // Topic Details State
  const [resources, setResources] = useState([]);
  const [practice, setPractice] = useState([]);
  const [detailsLoading, setDetailsLoading] = useState(false);

  const [completedTopicIds, setCompletedTopicIds] = useState([]); 
  const [currentTopicId, setCurrentTopicId] = useState(null);
  
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const fetchRoadmap = async () => {
      try {
        const [skillRes, topicsRes, progressRes] = await Promise.all([
          axios.get(`${API_BASE_URL}/skills/${skillId}`),
          axios.get(`${API_BASE_URL}/skills/${skillId}/roadmap`),
          axios.get(`${API_BASE_URL}/progress/${user.id}/skill/${skillId}`)
        ]);
        setSkill(skillRes.data);
        const fetchedTopics = topicsRes.data;
        setTopics(fetchedTopics);
        
        const completedIds = progressRes.data;
        setCompletedTopicIds(completedIds);
        
        // Find the first uncompleted topic
        let nextTopic = fetchedTopics.find(t => !completedIds.includes(t.id));
        if (!nextTopic && fetchedTopics.length > 0) {
            nextTopic = fetchedTopics[fetchedTopics.length - 1]; // All completed, select last
        }
        
        if (nextTopic) {
            setCurrentTopicId(nextTopic.id);
            setActiveTopic(nextTopic);
            fetchTopicDetails(nextTopic.id);
        }
        
        setLoading(false);
      } catch (error) {
        console.error('Error fetching roadmap:', error);
        setLoading(false);
      }
    };
    fetchRoadmap();
  }, [skillId]);

  const fetchTopicDetails = async (topicId) => {
    setDetailsLoading(true);
    try {
      const [resRes, pracRes] = await Promise.all([
        axios.get(`${API_BASE_URL}/topics/${topicId}/resources`),
        axios.get(`${API_BASE_URL}/topics/${topicId}/practice`)
      ]);
      setResources(resRes.data);
      setPractice(pracRes.data);
    } catch (error) {
      console.error('Error fetching topic details:', error);
    } finally {
      setDetailsLoading(false);
    }
  };

  const handleTopicClick = (topic) => {
    setActiveTopic(topic);
    fetchTopicDetails(topic.id);
  };

  const handleCompleteTopic = async () => {
    if (!activeTopic) return;
    try {
      await axios.post(`${API_BASE_URL}/progress/${user.id}/topic/${activeTopic.id}`);
      setCompletedTopicIds(prev => [...prev, activeTopic.id]);
      
      // Auto advance to next topic
      const currentIndex = topics.findIndex(t => t.id === activeTopic.id);
      if (currentIndex < topics.length - 1) {
          const nextTopic = topics[currentIndex + 1];
          setCurrentTopicId(nextTopic.id);
          setActiveTopic(nextTopic);
          fetchTopicDetails(nextTopic.id);
      }
    } catch (error) {
      console.error('Error marking topic as complete:', error);
    }
  };

  if (loading) return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div></div>;
  if (!skill) return <div className="text-center py-20">Skill not found</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row gap-8">
      
      {/* LEFT COLUMN: Visual Roadmap */}
      <div className="w-full md:w-1/3 flex-shrink-0">
        <button onClick={() => navigate('/explore')} className="flex items-center text-gray-500 hover:text-gray-900 mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Skills
        </button>
        
        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm mb-6">
          <h1 className="text-2xl font-bold text-gray-900">{skill.name}</h1>
          <div className="flex items-center gap-4 mt-3 text-sm text-gray-600">
            <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded font-medium">{skill.difficulty}</span>
            <span>~{skill.estimatedWeeks} weeks</span>
          </div>
        </div>

        <div className="relative pl-4 border-l-2 border-gray-100 ml-4 space-y-8 py-4">
          {topics.map((topic, index) => {
            const isCompleted = completedTopicIds.includes(topic.id);
            const isCurrent = topic.id === currentTopicId;
            const isLocked = !isCompleted && !isCurrent;
            const isActive = activeTopic?.id === topic.id;

            return (
              <div 
                key={topic.id}
                onClick={() => handleTopicClick(topic)}
                className={`relative cursor-pointer transition-all ${isLocked ? 'opacity-50' : 'hover:-translate-y-1'}`}
              >
                {/* Node Icon */}
                <div className={`absolute -left-[35px] bg-white p-1 rounded-full ${isCurrent ? 'ring-4 ring-blue-100' : ''}`}>
                  {isCompleted ? (
                    <CheckCircle2 className="w-7 h-7 text-green-500" />
                  ) : isCurrent ? (
                    <PlayCircle className="w-7 h-7 text-blue-600" />
                  ) : (
                    <Lock className="w-7 h-7 text-gray-300" />
                  )}
                </div>

                {/* Topic Card */}
                <div className={`rounded-xl border p-4 transition-colors ${isActive ? 'border-blue-500 bg-blue-50/50 shadow-sm' : 'border-gray-200 bg-white hover:border-gray-300'}`}>
                  <div className="text-xs font-bold text-gray-400 mb-1">MODULE {String(index + 1).padStart(2, '0')}</div>
                  <h3 className={`font-semibold ${isActive ? 'text-blue-900' : 'text-gray-900'}`}>{topic.name}</h3>
                  <div className="text-xs text-gray-500 mt-2 flex items-center gap-2">
                    <span>{topic.estimatedTimeMinutes} mins</span>
                    <span>•</span>
                    <span>{topic.difficulty}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* RIGHT COLUMN: Topic Content */}
      <div className="w-full md:w-2/3">
        {activeTopic ? (
          <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm min-h-[600px]">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">{activeTopic.name}</h2>
            <p className="text-gray-500 mb-8">Complete the learning materials and practice tasks below to unlock the next module.</p>

            {detailsLoading ? (
              <div className="animate-pulse space-y-4">
                <div className="h-24 bg-gray-100 rounded-xl"></div>
                <div className="h-24 bg-gray-100 rounded-xl"></div>
              </div>
            ) : (
              <div className="space-y-10">
                
                {/* Primary Resource */}
                <section>
                  <div className="flex items-center gap-2 mb-4">
                    <Lightbulb className="w-5 h-5 text-yellow-500" />
                    <h3 className="text-xl font-bold text-gray-900">Recommended Learning</h3>
                  </div>
                  
                  {resources.filter(r => r.isPrimary).map(resource => (
                    <a 
                      key={resource.id} 
                      href={resource.url} 
                      target="_blank" 
                      rel="noreferrer"
                      className="block border-2 border-blue-100 bg-blue-50 rounded-xl p-5 hover:border-blue-300 transition-colors group"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs font-bold uppercase text-blue-600 bg-blue-100 px-2 py-0.5 rounded">{resource.type}</span>
                            <span className="text-sm text-gray-500 font-medium">{resource.provider}</span>
                          </div>
                          <h4 className="text-lg font-bold text-blue-900 group-hover:text-blue-700">{resource.title}</h4>
                        </div>
                        <ExternalLink className="w-5 h-5 text-blue-400 group-hover:text-blue-600" />
                      </div>
                    </a>
                  ))}
                  
                  {/* Reference Resources */}
                  {resources.filter(r => !r.isPrimary).length > 0 && (
                    <div className="mt-4">
                      <h4 className="text-sm font-semibold text-gray-500 mb-3 uppercase tracking-wider">Additional References</h4>
                      <div className="space-y-3">
                        {resources.filter(r => !r.isPrimary).map(resource => (
                          <a key={resource.id} href={resource.url} target="_blank" rel="noreferrer" className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                            <div className="flex items-center gap-3">
                              {resource.type === 'VIDEO' ? <PlayCircle className="w-5 h-5 text-red-500"/> : <FileText className="w-5 h-5 text-gray-400"/>}
                              <span className="font-medium text-gray-700">{resource.title}</span>
                            </div>
                            <ExternalLink className="w-4 h-4 text-gray-400" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </section>

                {/* Practice Section */}
                <section>
                  <div className="flex items-center gap-2 mb-4">
                    <Code className="w-5 h-5 text-green-500" />
                    <h3 className="text-xl font-bold text-gray-900">Now Practice</h3>
                  </div>
                  
                  {practice.length > 0 ? (
                    <div className="space-y-4">
                      {practice.map((item, i) => (
                        <div key={item.id} className="border border-gray-200 rounded-xl p-5 bg-white">
                          <div className="flex gap-3">
                            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-700 font-bold">
                              {i + 1}
                            </div>
                            <div>
                              <p className="text-gray-900 font-medium leading-relaxed">{item.question}</p>
                              {item.options && (
                                <div className="mt-4 space-y-2">
                                  {JSON.parse(item.options).map((opt, idx) => (
                                    <label key={idx} className="flex items-center gap-3 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                                      <input type="radio" name={`question-${item.id}`} className="w-4 h-4 text-blue-600" />
                                      <span className="text-gray-700">{opt}</span>
                                    </label>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center p-8 border border-dashed border-gray-300 rounded-xl bg-gray-50 text-gray-500">
                      <LayoutList className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                      No practice questions available for this topic yet.
                    </div>
                  )}
                </section>
                
                {/* Action Buttons */}
                <div className="pt-6 border-t border-gray-200 flex justify-end gap-4">
                  <button className="px-6 py-2.5 rounded-full font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 transition-colors">
                    Need Help?
                  </button>
                  <button 
                    onClick={handleCompleteTopic}
                    className="px-8 py-2.5 rounded-full font-medium text-white bg-green-600 hover:bg-green-700 shadow-sm transition-colors flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-5 h-5" /> Mark as Complete
                  </button>
                </div>

              </div>
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
}
