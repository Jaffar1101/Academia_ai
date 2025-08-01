import React, { useState, useEffect } from 'react';
import api, { NewsUpdate } from '../api';

const NewsCard: React.FC = () => {
  const [updates, setUpdates] = useState<NewsUpdate[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchUpdates = async () => {
      try {
        const data = await api.getNewsUpdates();
        setUpdates(data);
      } catch (error) {
        console.error('Error fetching news updates:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUpdates();
  }, []);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 h-full transition-colors duration-200">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-800 dark:text-white">News & Updates</h2>
        <div className="text-red-500 bg-red-100 dark:bg-red-900 dark:text-red-300 p-2 rounded-lg transition-colors duration-200">
          📰
        </div>
      </div>
      
      {loading ? (
        <div className="flex justify-center items-center h-40">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-500 dark:border-red-400"></div>
        </div>
      ) : (
        <>
          <div className="mb-6 rounded-lg overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1577896851231-70ef18881754?ixlib=rb-1.2.1&auto=format&fit=crop&w=1050&q=80" 
              alt="School News" 
              className="w-full h-40 object-cover"
            />
            <div className="bg-blue-500 dark:bg-blue-600 text-white p-3">
              <h3 className="font-medium">Annual Science Fair</h3>
              <p className="text-sm mt-1 text-blue-100 dark:text-blue-200">Registration open for all students. Exciting prizes to be won!</p>
            </div>
          </div>
          
          <h3 className="font-medium text-gray-800 dark:text-white mb-3">Recent Updates</h3>
          <div className="space-y-3">
            {updates.map((update) => (
              <div key={update.id} className="flex items-start">
                <div className="mt-1 mr-3 text-gray-400 dark:text-gray-500">
                  🔔
                </div>
                <div>
                  <div className="flex items-center">
                    <h4 className="text-sm font-medium text-gray-800 dark:text-white">{update.title}</h4>
                    {update.isNew && (
                      <span className="ml-2 px-1.5 py-0.5 bg-red-100 dark:bg-red-900 dark:bg-opacity-30 text-red-600 dark:text-red-300 text-xs rounded">New</span>
                    )}
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{update.date}</p>
                </div>
              </div>
            ))}
          </div>
          
          <button className="mt-4 w-full py-2 border border-blue-500 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900 dark:hover:bg-opacity-30 rounded-lg transition-colors duration-200">
            View All Updates
          </button>
        </>
      )}
    </div>
  );
};

export default NewsCard;