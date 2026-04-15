import { FiLayers, FiHome, FiHardDrive, FiAlertCircle, FiZap, FiActivity, FiUsers, FiSettings } from 'react-icons/fi';
import { MenuItem } from './MenuItem';

export default function Sidebar() {
  return (
    <aside className="w-64 bg-gray-900 text-gray-100 h-auto flex flex-col p-6">
      <nav className="flex-1">
        <div className="space-y-6">
          <div className='mb-12 flex items-center gap-2'>
            <FiLayers size={48} className="text-blue-500" />
            <span className="text-2xl font-bold">RMM Ops</span>
          </div>
          <MenuItem icon={FiHome} label="Dashboard" active />
          <MenuItem 
            icon={FiHardDrive} 
            label="Devices" 
            subItems={['All Devices', 'Groups']}
          />
          <MenuItem 
            icon={FiAlertCircle} 
            label="Alerts" 
            subItems={['Active alerts', 'Alert history']}
          />
          <MenuItem 
            icon={FiZap} 
            label="Automation" 
            subItems={['Rules', 'Scheduled tasks']}
          />
          <MenuItem 
            icon={FiActivity} 
            label="Activity / Logs" 
            subItems={['System activity feed', 'Device logs']}
          />
          <MenuItem
            icon={FiUsers} 
            label="Users" 
            subItems={['User list', 'Roles']}
          />
        </div>
      </nav>

      <div className="mt-8 border-t border-gray-700 pt-4">
        <MenuItem icon={FiSettings} label="Settings" />
      </div>
    </aside>
  );
}