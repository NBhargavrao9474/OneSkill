import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Search, Compass, Clock, Code2, Database, Layout } from 'lucide-react';

const API_BASE_URL = 'http://localhost:8090/api';

export default function SkillSearchPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchSkills();
  }, []);

  const fetchSkills = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/skills`);
      setSkills(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching skills:', error);
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      fetchSkills();
      return;
    }
    try {
      const response = await axios.get(`${API_BASE_URL}/skills/search?query=${searchQuery}`);
      setSkills(response.data);
    } catch (error) {
      console.error('Error searching skills:', error);
    }
  };

  const getCategoryIcon = (category) => {
    if (category.includes('Frontend')) return <Layout className="w-5 h-5 text-pink-500" />;
    if (category.includes('Backend')) return <Database className="w-5 h-5 text-blue-500" />;
    if (category.includes('Computer Science')) return <Code2 className="w-5 h-5 text-green-500" />;
    return <Compass className="w-5 h-5 text-purple-500" />;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">What do you want to learn?</h1>
        <p className="mt-4 text-lg text-gray-600">Search from our curated library of roadmaps.</p>
        
        <form onSubmit={handleSearch} className="mt-8 max-w-2xl mx-auto relative">
          <div className="relative">
            <input
              type="text"
              className="block w-full rounded-full border-0 py-4 pl-14 pr-6 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-lg shadow-sm"
              placeholder="e.g. Spring Boot, React, DSA..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <div className="absolute inset-y-0 left-0 flex items-center pl-5 pointer-events-none">
              <Search className="h-6 w-6 text-gray-400" />
            </div>
            <button
              type="submit"
              className="absolute inset-y-2 right-2 flex items-center bg-blue-600 text-white px-6 rounded-full hover:bg-blue-700 transition-colors font-medium"
            >
              Search
            </button>
          </div>
        </form>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      ) : (
        <div>
          {skills.length === 0 ? (
            <div className="text-center py-20 bg-gray-50 rounded-2xl border border-gray-100">
              <Compass className="mx-auto h-12 w-12 text-gray-400 mb-4" />
              <h3 className="text-lg font-medium text-gray-900">Skill not currently available</h3>
              <p className="mt-2 text-gray-500">We couldn't find a roadmap for that exact skill. Try searching for something else like "Java" or "React".</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {skills.map((skill) => (
                <div 
                  key={skill.id} 
                  className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow cursor-pointer flex flex-col"
                  onClick={() => navigate(`/setup/${skill.id}`)}
                >
                  <div className="p-6 flex-grow">
                    <div className="flex items-center gap-2 mb-4">
                      {getCategoryIcon(skill.category)}
                      <span className="text-sm font-medium text-gray-500 uppercase tracking-wider">{skill.category}</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{skill.name}</h3>
                    <p className="text-gray-600 line-clamp-2">{skill.description}</p>
                  </div>
                  <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
                    <div className="flex items-center text-gray-500 text-sm font-medium">
                      <Clock className="w-4 h-4 mr-1" />
                      {skill.estimatedWeeks} weeks
                    </div>
                    <span className="inline-flex items-center rounded-md bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10">
                      {skill.difficulty}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
