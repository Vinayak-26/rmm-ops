import { FiChevronDown } from 'react-icons/fi';
import { useState } from 'react';

export function MenuItem({ icon: Icon, label, active = false, subItems = [] }) {
  const [expanded, setExpanded] = useState(false);
  const hasSubItems = subItems && subItems.length > 0;
  console.log('MenuItem props:', { label, active, subItems });
  return (
    <div>
      <button
        onClick={() => hasSubItems && setExpanded(!expanded)}
        className={`
          w-full flex items-center gap-3 px-4 py-2 rounded-lg
          transition-colors duration-200
          ${active 
            ? 'bg-blue-600 text-white' 
            : 'text-gray-400 hover:bg-gray-800 hover:text-gray-100'
          }
        `}
      >
        <Icon size={20} />
        <span className="text-sm font-medium flex-1 text-left">{label}</span>
        {hasSubItems && (
          <FiChevronDown 
            size={16} 
            className={`transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}
          />
        )}
      </button>
      
      {hasSubItems && expanded && (
        <div className="mt-2 ml-4 space-y-1 border-l border-gray-700 pl-3">
          {subItems.map((subItem, index) => (
            <button
              key={index}
              className="w-full flex items-center gap-3 px-3 py-2 rounded text-sm text-gray-400 hover:bg-gray-800 hover:text-gray-100 transition-colors duration-200 text-left"
            >
              {subItem}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}