import React, { useState, useEffect } from 'react';
import { Upload, FileText, Users, BarChart3, Leaf, Database, Settings, Search, Plus, Eye, CheckCircle, XCircle, TrendingUp, Building2, Star, Zap } from 'lucide-react';

// API Configuration
const API_BASE_URL = 'http://localhost:8000';

// Main App Component
const CannabisCoaApp = () => {
  const [currentView, setCurrentView] = useState('dashboard');
  const [tenants, setTenants] = useState([]);
  const [strains, setStrains] = useState([
    {
      id: 1,
      name: "Blue Dream",
      type: "hybrid",
      thc_content: 17.5,
      cbd_content: 2.0,
      effects: ["happy", "euphoric", "relaxed", "creative"],
      medical_benefits: ["depression", "pain", "nausea"],
      flavors: ["berry", "sweet", "vanilla"],
      description: "A balanced hybrid that delivers swift symptom relief without heavy sedative effects.",
      rating: 4.5,
      popularity: 2847
    },
    {
      id: 2,
      name: "OG Kush",
      type: "hybrid",
      thc_content: 19.0,
      cbd_content: 0.5,
      effects: ["euphoric", "happy", "uplifted", "relaxed"],
      medical_benefits: ["stress", "anxiety", "pain"],
      flavors: ["earthy", "pine", "woody"],
      description: "A legendary strain with a unique terpene profile that delivers a euphoric and happy high.",
      rating: 4.3,
      popularity: 3421
    },
    {
      id: 3,
      name: "Granddaddy Purple",
      type: "indica",
      thc_content: 17.0,
      cbd_content: 1.0,
      effects: ["relaxed", "sleepy", "euphoric", "happy"],
      medical_benefits: ["pain", "stress", "insomnia", "appetite_loss"],
      flavors: ["grape", "berry", "sweet"],
      description: "A classic indica that delivers dreamy relaxation and physical relief.",
      rating: 4.4,
      popularity: 2156
    }
  ]);
  const [loading, setLoading] = useState(false);

  // Navigation Component
  const Navigation = () => (
    <nav className="nav-container">
      <div className="nav-content">
        <div className="nav-brand">
          <Leaf size={32} />
          <h1 className="nav-title">CannaMind Platform</h1>
        </div>
        <div className="nav-menu">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
            { id: 'coa-upload', label: 'COA Upload', icon: Upload },
            { id: 'strains', label: 'Strains', icon: Database },
            { id: 'tenants', label: 'Tenants', icon: Users },
            { id: 'analytics', label: 'Analytics', icon: TrendingUp },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setCurrentView(id)}
              className={`nav-button ${currentView === id ? 'active' : ''}`}
            >
              <Icon size={16} />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );

  // Dashboard Component
  const Dashboard = () => {
    const dashboardStats = {
      totalCoas: 156,
      totalStrains: 89,
      activeTenants: 23,
      successRate: 94.2
    };

    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-900">Platform Dashboard</h2>
        
        <div className="stats-grid">
          {[
            { title: 'Total COAs', value: dashboardStats.totalCoas, icon: FileText },
            { title: 'Strain Database', value: dashboardStats.totalStrains, icon: Leaf },
            { title: 'Active Tenants', value: dashboardStats.activeTenants, icon: Building2 },
            { title: 'Success Rate', value: `${dashboardStats.successRate}%`, icon: CheckCircle },
          ].map(({ title, value, icon: Icon }) => (
            <div key={title} className="stat-card">
              <div className="stat-content">
                <div>
                  <p className="stat-label">{title}</p>
                  <p className="stat-value">{value}</p>
                </div>
                <Icon size={32} color="#10b981" />
              </div>
            </div>
          ))}
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Recent COA Processing</h3>
          <div className="space-y-6">
            {[
              { strain: 'Blue Dream', lab: 'Green Scientific Labs', status: 'success', time: '2 hours ago' },
              { strain: 'OG Kush', lab: 'SC Laboratories', status: 'success', time: '4 hours ago' },
              { strain: 'White Widow', lab: 'Modern Canna', status: 'pending', time: '6 hours ago' },
            ].map((item, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                <div className="flex items-center" style={{ gap: '0.75rem' }}>
                  <div className={`status-dot ${
                    item.status === 'success' ? 'status-success' : 
                    item.status === 'pending' ? 'status-pending' : 'status-error'
                  }`} />
                  <div>
                    <p className="font-medium">{item.strain}</p>
                    <p className="text-sm text-gray-600">{item.lab}</p>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p className="text-sm font-medium" style={{ textTransform: 'capitalize' }}>{item.status}</p>
                  <p style={{ fontSize: '0.75rem', color: '#6b7280' }}>{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // COA Upload Component
  const CoaUpload = () => {
    const [file, setFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [result, setResult] = useState(null);
    const [dragActive, setDragActive] = useState(false);

    const handleFileSelect = (selectedFile) => {
      setFile(selectedFile);
      setResult(null);
    };

    const handleDrag = (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (e.type === "dragenter" || e.type === "dragover") {
        setDragActive(true);
      } else if (e.type === "dragleave") {
        setDragActive(false);
      }
    };

    const handleDrop = (e) => {
      e.preventDefault();
      e.stopPropagation();
      setDragActive(false);
      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        handleFileSelect(e.dataTransfer.files[0]);
      }
    };

    const handleUpload = async () => {
      if (!file) return;
      
      setUploading(true);
      
      // Simulate upload process
      setTimeout(() => {
        setResult({
          strain_name: "Blue Dream",
          status: "success",
          changes_made: ["Extracted data from PDF file", "Updated THC content: 17.2%", "Added terpene profile"]
        });
        setUploading(false);
      }, 2000);
    };

    return (
      <div style={{ maxWidth: '64rem', margin: '0 auto' }} className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-900">COA Upload & Processing</h2>
        
        <div
          className={`upload-area ${dragActive ? 'active' : ''}`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <Upload size={48} color="#9ca3af" style={{ margin: '0 auto 1rem' }} />
          <p className="text-lg font-medium text-gray-900" style={{ marginBottom: '0.5rem' }}>
            Drop your COA file here, or click to browse
          </p>
          <p className="text-sm text-gray-600" style={{ marginBottom: '1rem' }}>
            Supports PDF, Excel, CSV, Word, and Image files
          </p>
          <input
            type="file"
            accept=".pdf,.xlsx,.xls,.csv,.docx,.jpg,.jpeg,.png,.tiff"
            onChange={(e) => e.target.files[0] && handleFileSelect(e.target.files[0])}
            style={{ display: 'none' }}
            id="file-upload"
          />
          <label htmlFor="file-upload" className="upload-button">
            Select File
          </label>
        </div>

        {file && (
          <div className="bg-green-50 p-4 rounded-md" style={{ border: '1px solid #10b981' }}>
            <div className="flex items-center justify-between">
              <div className="flex items-center" style={{ gap: '0.75rem' }}>
                <FileText size={20} color="#059669" />
                <div>
                  <p className="font-medium text-green-600">{file.name}</p>
                  <p className="text-sm text-green-600">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                </div>
              </div>
              <button
                onClick={handleUpload}
                disabled={uploading}
                className="upload-button"
                style={{ backgroundColor: '#2563eb' }}
              >
                {uploading ? (
                  <div className="spinner" />
                ) : (
                  <Zap size={16} />
                )}
                <span>{uploading ? 'Processing...' : 'Process COA'}</span>
              </button>
            </div>
          </div>
        )}

        {result && (
          <div className="bg-green-50 p-4 rounded-md" style={{ border: '1px solid #10b981' }}>
            <div className="flex" style={{ gap: '0.75rem', alignItems: 'flex-start' }}>
              <CheckCircle size={20} color="#10b981" style={{ marginTop: '0.125rem' }} />
              <div style={{ flex: 1 }}>
                <h3 className="font-medium text-green-600">COA Processed Successfully</h3>
                <div style={{ marginTop: '0.5rem' }}>
                  <p className="text-green-600">Strain: {result.strain_name}</p>
                  <p className="text-green-600">Status: {result.status}</p>
                  <div style={{ marginTop: '0.5rem' }}>
                    <p className="text-sm font-medium text-green-600">Changes Made:</p>
                    <ul style={{ fontSize: '0.875rem', color: '#059669', listStyle: 'disc', paddingLeft: '1rem' }}>
                      {result.changes_made.map((change, index) => (
                        <li key={index}>{change}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  // Strains Component
  const Strains = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [typeFilter, setTypeFilter] = useState('all');
    
    const filteredStrains = strains.filter(strain => {
      const matchesSearch = strain.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = typeFilter === 'all' || strain.type === typeFilter;
      return matchesSearch && matchesType;
    });

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">Strain Database</h2>
          <button className="upload-button">
            <Plus size={16} />
            <span>Add Strain</span>
          </button>
        </div>

        <div className="flex" style={{ gap: '1rem', flexDirection: 'column' }}>
          <div className="search-container">
            <Search size={16} className="search-icon" />
            <input
              type="text"
              placeholder="Search strains..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="form-select"
            style={{ maxWidth: '200px' }}
          >
            <option value="all">All Types</option>
            <option value="indica">Indica</option>
            <option value="sativa">Sativa</option>
            <option value="hybrid">Hybrid</option>
          </select>
        </div>

        <div className="strains-grid">
          {filteredStrains.map((strain) => (
            <div key={strain.id} className="strain-card">
              <div className="strain-content">
                <div className="strain-header">
                  <div>
                    <h3 className="strain-title">{strain.name}</h3>
                    <span className={`strain-type ${strain.type}`}>
                      {strain.type}
                    </span>
                  </div>
                  <div className="flex items-center" style={{ gap: '0.25rem' }}>
                    <Star size={16} color="#fbbf24" fill="#fbbf24" />
                    <span className="text-sm text-gray-600">{strain.rating}</span>
                  </div>
                </div>

                <div style={{ marginBottom: '1rem' }}>
                  <div className="flex justify-between text-sm" style={{ marginBottom: '0.5rem' }}>
                    <span className="text-gray-600">THC:</span>
                    <span className="font-medium">{strain.thc_content}%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">CBD:</span>
                    <span className="font-medium">{strain.cbd_content}%</span>
                  </div>
                </div>

                <p className="text-sm text-gray-600 mb-4 line-clamp-3">{strain.description}</p>

                <div className="flex" style={{ gap: '0.25rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
                  {strain.effects.slice(0, 3).map((effect, index) => (
                    <span key={index} style={{ 
                      padding: '0.25rem 0.5rem',
                      backgroundColor: '#f3f4f6',
                      color: '#374151',
                      fontSize: '0.75rem',
                      borderRadius: '0.375rem'
                    }}>
                      {effect}
                    </span>
                  ))}
                </div>

                <div className="flex justify-between items-center">
                  <span style={{ fontSize: '0.75rem', color: '#6b7280' }}>{strain.popularity} reviews</span>
                  <button className="flex items-center text-green-600" style={{ gap: '0.25rem', background: 'none', border: 'none', cursor: 'pointer' }}>
                    <Eye size={16} />
                    <span className="text-sm">View Details</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // Simple placeholder components for other views
  const Tenants = () => (
    <div className="text-center" style={{ padding: '3rem 0' }}>
      <Users size={48} color="#9ca3af" style={{ margin: '0 auto 1rem' }} />
      <h3 className="text-lg font-medium text-gray-900" style={{ marginBottom: '0.5rem' }}>Tenant Management</h3>
      <p className="text-gray-600">Multi-tenant functionality will be implemented here.</p>
    </div>
  );

  const Analytics = () => (
    <div className="text-center" style={{ padding: '3rem 0' }}>
      <BarChart3 size={48} color="#9ca3af" style={{ margin: '0 auto 1rem' }} />
      <h3 className="text-lg font-medium text-gray-900" style={{ marginBottom: '0.5rem' }}>Analytics Dashboard</h3>
      <p className="text-gray-600">Detailed analytics and reporting will be available here.</p>
    </div>
  );

  // Main Render
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main className="main-container">
        {currentView === 'dashboard' && <Dashboard />}
        {currentView === 'coa-upload' && <CoaUpload />}
        {currentView === 'strains' && <Strains />}
        {currentView === 'tenants' && <Tenants />}
        {currentView === 'analytics' && <Analytics />}
      </main>

      <footer className="footer">
        <div className="footer-content">
          <div className="flex items-center" style={{ gap: '0.5rem' }}>
            <Leaf size={20} color="#059669" />
            <span className="text-sm text-gray-600">CannaMind Platform v2.0.0</span>
          </div>
          <div className="flex items-center text-sm text-gray-600" style={{ gap: '1.5rem' }}>
            <span>🌿 Cannabis Industry Standard</span>
            <span>🔒 Enterprise Security</span>
            <span>🚀 AI-Powered Processing</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default CannabisCoaApp;