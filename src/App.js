import React, { useState } from 'react';
import { 
  Home, User, Folder, Code, Mail, Download, 
  Terminal, XCircle, Minimize2, Square,
  Github, Linkedin, ExternalLink, ChevronRight,
  Briefcase, Calendar, MapPin, Award, Send, Phone,
  Play, X
} from 'lucide-react';
import './App.css';

// Composant principal
function App() {
  const [currentSection, setCurrentSection] = useState('home');
  const [terminalOutput, setTerminalOutput] = useState([
    'Bienvenue dans mon portfolio terminal!',
    'Tapez "help" pour voir les commandes disponibles',
    ''
  ]);
  const [terminalInput, setTerminalInput] = useState('');

  // Commandes du terminal
  const commands = {
    help: () => [
      'Commandes disponibles:',
      '  about     - Afficher mes informations',
      '  projects  - Voir mes projets',
      '  skills    - Mes compétences techniques',
      '  contact   - Me contacter',
      '  clear     - Effacer l\'écran',
      '  download  - Télécharger mon CV',
      ''
    ],
    about: () => {
      setCurrentSection('about');
      return ['Navigation vers la section À propos...', ''];
    },
    projects: () => {
      setCurrentSection('projects');
      return ['Navigation vers la section Projets...', ''];
    },
    skills: () => {
      setCurrentSection('skills');
      return ['Navigation vers la section Compétences...', ''];
    },
    contact: () => {
      setCurrentSection('contact');
      return ['Navigation vers la section Contact...', ''];
    },
    clear: () => {
      setTerminalOutput([]);
      return [];
    },
    download: () => {
      window.open('/CV_Dev.pdf', '_blank');
      return ['Ouverture du CV en PDF...', ''];
    }
  };

  // Gestion des commandes du terminal
  const handleCommand = (cmd) => {
    const newOutput = [...terminalOutput, `$ ${cmd}`];
    
    if (commands[cmd]) {
      const response = commands[cmd]();
      setTerminalOutput([...newOutput, ...response]);
    } else {
      setTerminalOutput([...newOutput, `Commande non trouvée: ${cmd}`, 'Tapez "help" pour la liste des commandes', '']);
    }
  };

  // Gestion de la soumission du terminal
  const handleTerminalSubmit = (e) => {
    e.preventDefault();
    if (terminalInput.trim()) {
      handleCommand(terminalInput.trim().toLowerCase());
      setTerminalInput('');
    }
  };

  // Contenu des sections
  const renderSection = () => {
    switch(currentSection) {
      case 'about':
        return <AboutSection />;
      case 'projects':
        return <ProjectsSection />;
      case 'skills':
        return <SkillsSection />;
      case 'contact':
        return <ContactSection />;
      default:
        return <HomeSection />;
    }
  };

  return (
    <div className="app">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-links">
          <button onClick={() => setCurrentSection('home')} className="nav-link">
            <Home size={18} /> Accueil
          </button>
          <button onClick={() => setCurrentSection('about')} className="nav-link">
            <User size={18} /> À propos
          </button>
          <button onClick={() => setCurrentSection('projects')} className="nav-link">
            <Folder size={18} /> Projets
          </button>
          <button onClick={() => setCurrentSection('skills')} className="nav-link">
            <Code size={18} /> Compétences
          </button>
          <button onClick={() => setCurrentSection('contact')} className="nav-link">
            <Mail size={18} /> Contact
          </button>
          <a href="/CV_Dev.pdf" download className="cv-button">
            <Download size={18} /> Télécharger CV
          </a>
        </div>
      </nav>

      {/* Terminal */}
      <div className="terminal-window">
        <div className="terminal-header">
          <div className="terminal-title">
            <div className="dot red"></div>
            <div className="dot yellow"></div>
            <div className="dot green"></div>
            <span>portfolio-hurices@dev:~</span>
          </div>
          <div className="terminal-controls">
            <button className="control-btn close"><XCircle size={12} /></button>
            <button className="control-btn minimize"><Minimize2 size={12} /></button>
            <button className="control-btn maximize"><Square size={12} /></button>
          </div>
        </div>
        
        <div className="terminal-body">
          {terminalOutput.map((line, index) => (
            <div key={index} className="terminal-line">
              {line.startsWith('$') ? (
                <>
                  <span className="prompt">$</span> {line.substring(2)}
                </>
              ) : (
                line
              )}
            </div>
          ))}
          <form onSubmit={handleTerminalSubmit} className="terminal-input">
            <span className="prompt">portfolio-hurices@dev:~ $</span>
            <input
              type="text"
              value={terminalInput}
              onChange={(e) => setTerminalInput(e.target.value)}
              placeholder='Tapez "help" pour les commandes'
              autoFocus
            />
            <span className="cursor-blink">▋</span>
          </form>
        </div>
      </div>

      {/* Section courante */}
      <div className="content-section">
        {renderSection()}
      </div>
    </div>
  );
}

// ==================== SECTIONS ====================

const HomeSection = () => (
  <div className="section home">
    <h1><Terminal size={48} /> Développeur Full Stack</h1>
    <p className="subtitle">portfolio@dev:~ $ Bienvenue sur mon portfolio</p>
    <div className="hero-text">
      <p>Passionné par le développement web et les nouvelles technologies.</p>
      <p>Spécialisé en React, Node.js et architectures modernes.</p>
    </div>
    
    <div className="command-list">
      <h3><ChevronRight /> Commandes disponibles dans le terminal :</h3>
      <div className="commands">
        <div className="command-item"><code>about</code> - Découvrir mon parcours</div>
        <div className="command-item"><code>projects</code> - Voir mes réalisations</div>
        <div className="command-item"><code>skills</code> - Mes compétences techniques</div>
        <div className="command-item"><code>contact</code> - Me contacter</div>
        <div className="command-item"><code>download</code> - Télécharger mon CV</div>
        <div className="command-item"><code>clear</code> - Effacer le terminal</div>
      </div>
    </div>
  </div>
);

const AboutSection = () => (
  <div className="section about">
    <h2><User /> À propos de moi</h2>
    <div className="about-grid">
      <div className="info-card">
        <h3>Informations personnelles</h3>
        <div className="info-item">
          <Calendar /> <span><strong>Expérience:</strong>  3ans en développement</span>
        </div>
        <div className="info-item">
          <MapPin /> <span><strong>Localisation:</strong> Majunga , Madagascar</span>
        </div>
        <div className="info-item">
          <Briefcase /> <span><strong>Disponibilité:</strong> Open to work</span>
        </div>
        <div className="info-item">
          <Award /> <span><strong>Spécialité:</strong> Full Stack Development</span>
        </div>
      </div>
      
      <div className="info-card">
        <h3>Parcours professionnel</h3>
        <div className="experience-item">
          <h4>Participation à l’élaboration des plans deprojet .</h4>
          <p className="date">2024</p>
          <p>Développement d'applications web complexes avec React et Node.js</p>
        </div>
        <div className="experience-item">
          <h4>Développeur Full Stack - chargé de projet -Chocolaterie Robert</h4>
          <p className="date">2025</p>
          <p>Création de solutions SaaS innovantes-GasikaraDigital</p>
        </div>
      </div>
    </div>
  </div>
);

// Démo E-commerce
const EcommerceDemo = () => {
  const [products] = useState([
    { id: 1, name: 'MacBook Pro M3', price: 2499, category: 'laptop', image: '💻' },
    { id: 2, name: 'iPhone 15 Pro', price: 1199, category: 'phone', image: '📱' },
    { id: 3, name: 'AirPods Pro', price: 249, category: 'audio', image: '🎧' },
  ]);

  const [cart, setCart] = useState([]);
  const [filter, setFilter] = useState('all');
  const [orderPlaced, setOrderPlaced] = useState(false);

  const addToCart = (product) => {
    setCart([...cart, { ...product, cartId: Date.now() }]);
  };

  const removeFromCart = (cartId) => {
    setCart(cart.filter(item => item.cartId !== cartId));
  };

  const filteredProducts = filter === 'all' 
    ? products 
    : products.filter(p => p.category === filter);

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="ecommerce-demo">
      <div className="demo-header">
        <h3>🛒 Démo E-commerce React/Node.js/MongoDB</h3>
        <p>Version simplifiée avec fonctionnalités principales</p>
      </div>

      <div className="ecommerce-grid">
        <div className="filters">
          <button className={filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>
            Tous les produits
          </button>
          <button className={filter === 'laptop' ? 'active' : ''} onClick={() => setFilter('laptop')}>
            💻 Ordinateurs
          </button>
          <button className={filter === 'phone' ? 'active' : ''} onClick={() => setFilter('phone')}>
            📱 Smartphones
          </button>
        </div>

        <div className="products-section">
          <h4>Produits ({filteredProducts.length})</h4>
          <div className="products-grid">
            {filteredProducts.map(product => (
              <div key={product.id} className="product-card">
                <div className="product-image">{product.image}</div>
                <h5>{product.name}</h5>
                <p className="price">${product.price}</p>
                <button onClick={() => addToCart(product)} className="add-to-cart-btn">
                  + Ajouter au panier
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="cart-section">
          <h4>🛍️ Panier ({cart.length} articles)</h4>
          
          {cart.length === 0 ? (
            <p className="empty-cart">Votre panier est vide</p>
          ) : (
            <>
              <div className="cart-items">
                {cart.map(item => (
                  <div key={item.cartId} className="cart-item">
                    <span>{item.image} {item.name}</span>
                    <div>
                      <span className="item-price">${item.price}</span>
                      <button onClick={() => removeFromCart(item.cartId)} className="remove-btn">
                        ×
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="cart-total">
                <strong>Total: ${total}</strong>
              </div>
              
              {!orderPlaced ? (
                <button onClick={() => setOrderPlaced(true)} className="checkout-btn">
                  💳 Passer la commande
                </button>
              ) : (
                <div className="order-success">
                  <p>✅ Commande confirmée !</p>
                  <p>ID de commande: ORD-{Date.now().toString().slice(-6)}</p>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

// Démo Task Manager
const TaskManagerDemo = () => {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Refactor authentication module', completed: true, priority: 'high' },
    { id: 2, text: 'Add dark mode toggle', completed: false, priority: 'medium' },
    { id: 3, text: 'Write unit tests', completed: false, priority: 'high' },
  ]);

  const [newTask, setNewTask] = useState('');
  const [filter, setFilter] = useState('all');

  const addTask = () => {
    if (newTask.trim()) {
      const task = {
        id: Date.now(),
        text: newTask,
        completed: false,
        priority: 'medium'
      };
      setTasks([...tasks, task]);
      setNewTask('');
    }
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'all') return true;
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return task.priority === filter;
  });

  return (
    <div className="taskmanager-demo">
      <div className="demo-header">
        <h3>📋 Task Manager Pro - React + Firebase</h3>
        <p>Gestion de tâches en temps réel</p>
      </div>

      <div className="taskmanager-grid">
        <div className="task-input-section">
          <div className="input-group">
            <input
              type="text"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              placeholder="Nouvelle tâche..."
              onKeyPress={(e) => e.key === 'Enter' && addTask()}
            />
            <button onClick={addTask} className="add-task-btn">
              + Ajouter
            </button>
          </div>
        </div>

        <div className="task-filters">
          <button className={filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>
            Toutes ({tasks.length})
          </button>
          <button className={filter === 'active' ? 'active' : ''} onClick={() => setFilter('active')}>
            Actives ({tasks.filter(t => !t.completed).length})
          </button>
          <button className={filter === 'completed' ? 'active' : ''} onClick={() => setFilter('completed')}>
            Terminées ({tasks.filter(t => t.completed).length})
          </button>
        </div>

        <div className="tasks-list">
          {filteredTasks.map(task => (
            <div key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
              <div className="task-content">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                  className="task-checkbox"
                />
                <span className="task-text">{task.text}</span>
                <span className={`priority-badge ${task.priority}`}>
                  {task.priority === 'high' ? '🔥' : '⚡'}
                </span>
              </div>
              <button onClick={() => deleteTask(task.id)} className="delete-task-btn">
                ×
              </button>
            </div>
          ))}
        </div>

        <div className="task-stats">
          <div className="stat-card">
            <h5>Total</h5>
            <p className="stat-number">{tasks.length}</p>
          </div>
          <div className="stat-card">
            <h5>Terminées</h5>
            <p className="stat-number">{tasks.filter(t => t.completed).length}</p>
          </div>
          <div className="stat-card">
            <h5>En cours</h5>
            <p className="stat-number">{tasks.filter(t => !t.completed).length}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// Démo API Gateway
const ApiGatewayDemo = () => {
  const [endpoints] = useState([
    { 
      method: 'GET', 
      path: '/api/users', 
      description: 'Liste tous les utilisateurs',
      response: `{
  "users": [
    { "id": 1, "name": "Alice", "role": "admin" },
    { "id": 2, "name": "Bob", "role": "user" }
  ]
}`,
      status: 200
    },
    { 
      method: 'POST', 
      path: '/api/auth/login', 
      description: 'Authentification utilisateur',
      response: `{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": { "id": 1, "name": "Alice" }
}`,
      status: 201
    },
  ]);

  const [selectedEndpoint, setSelectedEndpoint] = useState(0);
  const [apiResponse, setApiResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const simulateApiCall = () => {
    setIsLoading(true);
    
    setTimeout(() => {
      const endpoint = endpoints[selectedEndpoint];
      setApiResponse(endpoint.response);
      setIsLoading(false);
    }, 800);
  };

  return (
    <div className="apigateway-demo">
      <div className="demo-header">
        <h3>🌐 API Gateway - Node.js + Express + JWT</h3>
        <p>Gateway microservices avec authentification</p>
      </div>

      <div className="gateway-grid">
        <div className="endpoints-sidebar">
          <h4>📡 Endpoints</h4>
          {endpoints.map((endpoint, index) => (
            <div
              key={index}
              className={`endpoint-item ${selectedEndpoint === index ? 'selected' : ''}`}
              onClick={() => setSelectedEndpoint(index)}
            >
              <span className={`method-badge ${endpoint.method.toLowerCase()}`}>
                {endpoint.method}
              </span>
              <span className="endpoint-path">{endpoint.path}</span>
            </div>
          ))}
        </div>

        <div className="api-main">
          <div className="api-header">
            <div className="api-method">
              <span className={`method-badge large ${endpoints[selectedEndpoint].method.toLowerCase()}`}>
                {endpoints[selectedEndpoint].method}
              </span>
              <code className="api-path">{endpoints[selectedEndpoint].path}</code>
            </div>
            <button onClick={simulateApiCall} disabled={isLoading} className="execute-btn">
              {isLoading ? '⏳ Exécution...' : '▶ Exécuter'}
            </button>
          </div>

          <div className="response-section">
            <h5>📥 Réponse</h5>
            <pre className="code-block response-code">
              {apiResponse || '// Cliquez sur "Exécuter" pour voir la réponse'}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};

// Section Projets
const ProjectsSection = () => {
  const [activeDemo, setActiveDemo] = useState(null);
  
  const projects = [
    {
      id: 'ecommerce',
      title: "E-commerce Platform",
      description: "Plateforme e-commerce complète avec React, Node.js et MongoDB. Gestion des produits, panier, commandes et paiement.",
      tech: ["React", "Node.js", "MongoDB", "Stripe", "Redis"],
      github: "https://github.com",
      demo: "https://hurices-ecommerce.netlify.app/",
      features: [
        "Gestion des produits avec filtres",
        "Panier dynamique avec localStorage",
        "Système de commandes",
        "Paiement sécurisé Stripe"
      ]
    },
    {
      id: 'taskmanager',
      title: "Task Manager Pro",
      description: "Application de gestion de tâches en temps réel avec React et Firebase. Collaboration en équipe et notifications.",
      tech: ["React", "Firebase", "Tailwind", "Framer Motion"],
      github: "https://github.com",
      demo: "https://smarttod0.netlify.app/",
      features: [
        "Drag & drop des tâches",
        "Filtres dynamiques",
        "Priorités et deadlines",
        "Synchronisation en temps réel"
      ]
    },
    {
      id: 'apigateway',
      title: "API Gateway",
      description: "Microservices gateway avec authentification JWT, rate limiting et monitoring. Architecture scalable.",
      tech: ["Node.js", "Express", "JWT", "Docker", "Redis"],
      github: "https://github.com",
      demo: "#",
      features: [
        "Authentification JWT",
        "Rate limiting intelligent",
        "Load balancing",
        "Monitoring temps réel"
      ]
    }
  ];

  const renderDemo = () => {
    switch(activeDemo) {
      case 'ecommerce':
        return <EcommerceDemo />;
      case 'taskmanager':
        return <TaskManagerDemo />;
      case 'apigateway':
        return <ApiGatewayDemo />;
      default:
        return null;
    }
  };

  const getColorByIndex = (index) => {
    const colors = ['#00ff00', '#00ffff', '#ff00ff'];
    return colors[index % colors.length];
  };

  return (
    <div className="section projects">
      <h2><Folder /> Mes Projets</h2>
      
      {/* Démos interactives */}
      {activeDemo && (
        <div className="demo-container">
          <div className="demo-header-bar">
            <h3>Démo Interactive</h3>
            <button 
              onClick={() => setActiveDemo(null)}
              className="close-demo-btn"
            >
              <X size={20} /> Fermer
            </button>
          </div>
          {renderDemo()}
        </div>
      )}

      {/* Liste des projets */}
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div key={project.id} className="project-card" style={{borderColor: getColorByIndex(index)}}>
            <div className="project-header" style={{background: getColorByIndex(index)}}>
              <Code size={32} color="#000" />
            </div>
            
            <div className="project-content">
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>
              
              <div className="project-features">
                <h4>Fonctionnalités :</h4>
                <ul>
                  {project.features.map((feature, i) => (
                    <li key={i}>✓ {feature}</li>
                  ))}
                </ul>
              </div>
              
              <div className="project-tech">
                {project.tech.map((tech, i) => (
                  <span key={i} className="tech-tag">{tech}</span>
                ))}
              </div>
              
              <div className="project-links">
                {project.id === 'apigateway' && (
                  <button 
                    onClick={() => setActiveDemo(project.id)}
                    className="demo-btn"
                  >
                    <Play size={16} /> Essayer la démo
                  </button>
                )}
                
                <a 
                  href={project.github} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="github-btn"
                >
                  <Github size={16} /> Code source
                </a>
                
                <a 
                  href={project.demo} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="live-btn"
                >
                  <ExternalLink size={16} /> Voir en ligne
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Stats projets */}
      <div className="projects-stats">
        <div className="stat-card">
          <h4>📊 Statistiques</h4>
          <div className="stats-grid">
            <div className="stat-item">
              <span className="stat-number">3</span>
              <span className="stat-label">Projets complets</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">15+</span>
              <span className="stat-label">Technologies maîtrisées</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">100%</span>
              <span className="stat-label">Code testé</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">∞</span>
              <span className="stat-label">Passion</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const SkillsSection = () => {
  const skills = [
    { name: "React/Next.js", level: 95, category: "Frontend" },
    { name: "Node.js/Express", level: 90, category: "Backend" },
    { name: "TypeScript", level: 88, category: "Langages" },
    { name: "MongoDB/PostgreSQL", level: 85, category: "Bases de données" },
    { name: "Docker/Kubernetes", level: 80, category: "DevOps" },
    { name: "AWS/Cloud", level: 75, category: "Infrastructure" },
    { name: "Python", level: 60, category: "Langages" },
    { name: "Java", level: 55, category: "Langages" },
    { name: "C++", level: 50, category: "Langages" },
  ];

  return (
    <div className="section skills">
      <h2><Code /> Compétences Techniques</h2>
      <div className="skills-container">
        {skills.map((skill, index) => (
          <div key={index} className="skill-item">
            <div className="skill-header">
              <span className="skill-name">{skill.name}</span>
              <span className="skill-level">{skill.level}%</span>
            </div>
            <div className="skill-bar">
              <div 
                className="skill-progress" 
                style={{ 
                  width: `${skill.level}%`,
                  background: `linear-gradient(90deg, #00ff00, ${skill.level > 80 ? '#00ff00' : '#ffff00'})`
                }}
              ></div>
            </div>
            <span className="skill-category">{skill.category}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Message envoyé avec succès!');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="section contact">
      <h2><Mail /> Contact</h2>
      <div className="contact-grid">
        <div className="contact-info">
          <h3>Informations de contact</h3>
          <div className="contact-item">
            <Mail /> <span>anthonyarzel923@gamail.com</span>
          </div>
          <div className="contact-item">
            <Phone /> <span>+261 33 35 436 81</span>
          </div>
          <div className="contact-item">
            <MapPin /> <span>Madagascar</span>
          </div>
          
          <div className="social-links">
            <a href="https://github.com" className="social-link">
              <Github size={24} />
            </a>
            <a href="https://linkedin.com" className="social-link">
              <Linkedin size={24} />
            </a>
          </div>
        </div>
        
        <form onSubmit={handleSubmit} className="contact-form">
          <h3>Envoyez-moi un message</h3>
          <div className="form-group">
            <input
              type="text"
              placeholder="Votre nom"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              required
            />
          </div>
          <div className="form-group">
            <input
              type="email"
              placeholder="Votre email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required
            />
          </div>
          <div className="form-group">
            <textarea
              placeholder="Votre message"
              value={formData.message}
              onChange={(e) => setFormData({...formData, message: e.target.value})}
              rows="5"
              required
            ></textarea>
          </div>
          <button type="submit" className="submit-btn">
            <Send size={18} /> Envoyer
          </button>
        </form>
      </div>
    </div>
  );
};

export default App;