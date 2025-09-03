import React, { useState } from 'react';
import { ChevronRight, Play, Book, Terminal, Container, Settings, CheckCircle, Clock, Star } from 'lucide-react';

const DockerKubernetesLearningApp = () => {
  const [activeSection, setActiveSection] = useState('docker');
  const [activeLesson, setActiveLesson] = useState(0);
  const [completedLessons, setCompletedLessons] = useState(new Set());
  const [showCode, setShowCode] = useState({});

  const lessons = {
    docker: [
      {
        title: "Introduction à Docker",
        duration: "15 min",
        difficulty: "Débutant",
        content: {
          theory: `Docker est une plateforme de conteneurisation qui permet d'empaqueter une application avec toutes ses dépendances dans un conteneur portable.

Les avantages principaux :
• Portabilité : "Fonctionne sur ma machine" devient "Fonctionne partout"
• Isolation : Chaque conteneur est isolé des autres
• Efficacité : Partage du noyau du système hôte
• Scalabilité : Déploiement rapide de nouvelles instances`,
          example: `# Installation Docker (Ubuntu)
curl -fsSL https://get.docker.com -o get-docker.sh
sh get-docker.sh

# Vérifier l'installation
docker --version
docker run hello-world`,
          exercise: "Installez Docker sur votre machine et exécutez votre premier conteneur avec 'hello-world'."
        }
      },
      {
        title: "Images et Conteneurs",
        duration: "20 min",
        difficulty: "Débutant",
        content: {
          theory: `Une image Docker est un template en lecture seule utilisé pour créer des conteneurs. Un conteneur est une instance exécutable d'une image.

Concepts clés :
• Image : Template immutable
• Conteneur : Instance runtime d'une image
• Registry : Stockage centralisé des images (Docker Hub)
• Layer : Couches qui composent une image`,
          example: `# Télécharger une image
docker pull nginx:latest

# Lister les images locales
docker images

# Créer et démarrer un conteneur
docker run -d -p 8080:80 --name mon-nginx nginx

# Lister les conteneurs actifs
docker ps

# Arrêter un conteneur
docker stop mon-nginx`,
          exercise: "Démarrez un conteneur nginx et accédez à la page web via localhost:8080."
        }
      },
      {
        title: "Dockerfile et Build",
        duration: "25 min",
        difficulty: "Intermédiaire",
        content: {
          theory: `Le Dockerfile est un fichier texte contenant les instructions pour construire une image Docker personnalisée.

Instructions principales :
• FROM : Image de base
• RUN : Exécuter une commande
• COPY/ADD : Copier des fichiers
• WORKDIR : Définir le répertoire de travail
• EXPOSE : Exposer un port
• CMD : Commande par défaut`,
          example: `# Dockerfile pour une app Node.js
FROM node:16-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 3000

CMD ["npm", "start"]

# Build l'image
docker build -t mon-app:v1 .

# Lancer le conteneur
docker run -p 3000:3000 mon-app:v1`,
          exercise: "Créez un Dockerfile pour une application simple et buildez votre propre image."
        }
      },
      {
        title: "Docker Compose",
        duration: "30 min",
        difficulty: "Intermédiaire",
        content: {
          theory: `Docker Compose permet de définir et gérer des applications multi-conteneurs avec un fichier YAML.

Avantages :
• Configuration déclarative
• Gestion de services multiples
• Réseaux et volumes intégrés
• Environnements reproductibles`,
          example: `# docker-compose.yml
version: '3.8'

services:
  web:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
    depends_on:
      - db
  
  db:
    image: postgres:13
    environment:
      POSTGRES_DB: myapp
      POSTGRES_USER: user
      POSTGRES_PASSWORD: password
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:

# Commandes
docker-compose up -d
docker-compose ps
docker-compose logs
docker-compose down`,
          exercise: "Créez un docker-compose.yml pour une application web avec base de données."
        }
      }
    ],
    kubernetes: [
      {
        title: "Introduction à Kubernetes",
        duration: "20 min",
        difficulty: "Débutant",
        content: {
          theory: `Kubernetes (K8s) est un système d'orchestration de conteneurs qui automatise le déploiement, la mise à l'échelle et la gestion des applications conteneurisées.

Composants principaux :
• Cluster : Ensemble de machines (nodes)
• Master : Nœud de contrôle
• Worker Nodes : Nœuds d'exécution
• Pod : Plus petite unité déployable
• Service : Exposition réseau des pods`,
          example: `# Installation kubectl
curl -LO "https://dl.k8s.io/release/$(curl -L -s https://dl.k8s.io/release/stable.txt)/bin/linux/amd64/kubectl"
sudo install -o root -g root -m 0755 kubectl /usr/local/bin/kubectl

# Vérifier la connexion au cluster
kubectl version --client
kubectl cluster-info

# Lister les nodes
kubectl get nodes`,
          exercise: "Installez kubectl et configurez l'accès à un cluster Kubernetes (minikube ou cloud)."
        }
      },
      {
        title: "Pods et Deployments",
        duration: "25 min",
        difficulty: "Intermédiaire",
        content: {
          theory: `Les Pods sont les plus petites unités déployables dans Kubernetes. Les Deployments gèrent les Pods et leurs mises à jour.

Concepts :
• Pod : Groupe d'un ou plusieurs conteneurs
• ReplicaSet : Assure le nombre de replicas
• Deployment : Gestion déclarative des mises à jour
• Rolling Update : Mise à jour progressive`,
          example: `# pod.yaml
apiVersion: v1
kind: Pod
metadata:
  name: nginx-pod
spec:
  containers:
  - name: nginx
    image: nginx:1.20
    ports:
    - containerPort: 80

# deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: nginx-deployment
spec:
  replicas: 3
  selector:
    matchLabels:
      app: nginx
  template:
    metadata:
      labels:
        app: nginx
    spec:
      containers:
      - name: nginx
        image: nginx:1.20
        ports:
        - containerPort: 80

# Commandes
kubectl apply -f deployment.yaml
kubectl get deployments
kubectl get pods
kubectl describe pod <pod-name>`,
          exercise: "Créez un Deployment nginx avec 3 replicas et vérifiez que tous les pods sont en cours d'exécution."
        }
      },
      {
        title: "Services et Networking",
        duration: "30 min",
        difficulty: "Intermédiaire",
        content: {
          theory: `Les Services Kubernetes exposent les Pods au réseau et permettent la communication entre les composants.

Types de Services :
• ClusterIP : Communication interne (défaut)
• NodePort : Exposition sur port du nœud
• LoadBalancer : Load balancer externe
• ExternalName : Alias DNS`,
          example: `# service.yaml
apiVersion: v1
kind: Service
metadata:
  name: nginx-service
spec:
  selector:
    app: nginx
  ports:
  - protocol: TCP
    port: 80
    targetPort: 80
  type: ClusterIP

# Service NodePort
apiVersion: v1
kind: Service
metadata:
  name: nginx-nodeport
spec:
  selector:
    app: nginx
  ports:
  - port: 80
    targetPort: 80
    nodePort: 30080
  type: NodePort

# Commandes
kubectl apply -f service.yaml
kubectl get services
kubectl port-forward service/nginx-service 8080:80`,
          exercise: "Créez un Service pour exposer votre Deployment nginx et testez la connectivité."
        }
      },
      {
        title: "ConfigMaps et Secrets",
        duration: "25 min",
        difficulty: "Intermédiaire",
        content: {
          theory: `ConfigMaps et Secrets permettent de séparer la configuration du code application.

Différences :
• ConfigMap : Configuration non sensible
• Secret : Données sensibles (encodées base64)
• Injection via variables d'environnement ou volumes
• Mise à jour sans redéploiement`,
          example: `# configmap.yaml
apiVersion: v1
kind: ConfigMap
metadata:
  name: app-config
data:
  database_url: "postgresql://localhost:5432/mydb"
  log_level: "info"

# secret.yaml
apiVersion: v1
kind: Secret
metadata:
  name: app-secret
type: Opaque
data:
  username: dXNlcm5hbWU=  # base64 de "username"
  password: cGFzc3dvcmQ=  # base64 de "password"

# Utilisation dans un Pod
spec:
  containers:
  - name: app
    image: myapp:latest
    env:
    - name: DATABASE_URL
      valueFrom:
        configMapKeyRef:
          name: app-config
          key: database_url
    - name: DB_PASSWORD
      valueFrom:
        secretKeyRef:
          name: app-secret
          key: password

# Commandes
kubectl apply -f configmap.yaml
kubectl apply -f secret.yaml
kubectl get configmaps
kubectl get secrets`,
          exercise: "Créez une ConfigMap et un Secret, puis utilisez-les dans un Pod."
        }
      }
    ]
  };

  const toggleCodeExample = (sectionIndex, lessonIndex) => {
    const key = `${sectionIndex}-${lessonIndex}`;
    setShowCode(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const markLessonComplete = (section, lessonIndex) => {
    const lessonId = `${section}-${lessonIndex}`;
    setCompletedLessons(prev => new Set([...prev, lessonId]));
  };

  const isLessonComplete = (section, lessonIndex) => {
    return completedLessons.has(`${section}-${lessonIndex}`);
  };

  const getDifficultyBadge = (difficulty) => {
    switch(difficulty) {
      case 'Débutant': return 'badge bg-success';
      case 'Intermédiaire': return 'badge bg-warning text-dark';
      case 'Avancé': return 'badge bg-danger';
      default: return 'badge bg-secondary';
    }
  };

  const currentLessons = lessons[activeSection];
  const currentLesson = currentLessons[activeLesson];

  return (
    <div className="min-vh-100" style={{
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    }}>
      {/* Header avec Bootstrap */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-white shadow-lg border-bottom">
        <div className="container-fluid">
          <div className="d-flex align-items-center">
            <Container className="me-3 text-primary" size={32} />
            <span className="navbar-brand mb-0 h1 text-dark">
              Docker & Kubernetes Academy
            </span>
          </div>
          <div className="d-flex align-items-center">
            <Star className="me-2 text-warning" size={20} />
            <span className="text-muted small">
              {completedLessons.size} leçons terminées
            </span>
          </div>
        </div>
      </nav>

      <div className="container-fluid py-4">
        <div className="row g-4">
          {/* Sidebar avec Bootstrap */}
          <div className="col-lg-3">
            <div className="card shadow-sm h-100">
              <div className="card-body">
                <h5 className="card-title mb-4">Modules</h5>
                
                {/* Section Selector */}
                <div className="d-grid gap-2 mb-4">
                  <button
                    onClick={() => {setActiveSection('docker'); setActiveLesson(0);}}
                    className={`btn text-start d-flex align-items-center ${
                      activeSection === 'docker' 
                        ? 'btn-primary' 
                        : 'btn-outline-secondary'
                    }`}
                  >
                    <Container className="me-3" size={20} />
                    <span className="fw-medium">Docker</span>
                  </button>
                  <button
                    onClick={() => {setActiveSection('kubernetes'); setActiveLesson(0);}}
                    className={`btn text-start d-flex align-items-center ${
                      activeSection === 'kubernetes' 
                        ? 'btn-primary' 
                        : 'btn-outline-secondary'
                    }`}
                  >
                    <Settings className="me-3" size={20} />
                    <span className="fw-medium">Kubernetes</span>
                  </button>
                </div>

                {/* Lessons List */}
                <div>
                  <h6 className="text-muted text-uppercase small fw-bold mb-3">
                    Leçons {activeSection === 'docker' ? 'Docker' : 'Kubernetes'}
                  </h6>
                  <div className="list-group list-group-flush">
                    {currentLessons.map((lesson, index) => (
                      <button
                        key={index}
                        onClick={() => setActiveLesson(index)}
                        className={`list-group-item list-group-item-action border-0 px-3 py-2 ${
                          activeLesson === index ? 'active' : ''
                        }`}
                      >
                        <div className="d-flex justify-content-between align-items-center">
                          <span className="small text-truncate">{lesson.title}</span>
                          {isLessonComplete(activeSection, index) && (
                            <CheckCircle className="text-success flex-shrink-0 ms-2" size={16} />
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content avec Bootstrap */}
          <div className="col-lg-9">
            <div className="card shadow-sm">
              {/* Lesson Header */}
              <div className="card-header bg-gradient" style={{
                background: 'linear-gradient(90deg, #f8f9fa 0%, #e9ecef 100%)'
              }}>
                <div className="d-flex justify-content-between align-items-start">
                  <div>
                    <h2 className="h3 mb-2 text-dark fw-bold">
                      {currentLesson.title}
                    </h2>
                    <div className="d-flex align-items-center gap-3">
                      <div className="d-flex align-items-center text-muted">
                        <Clock className="me-2" size={16} />
                        <small>{currentLesson.duration}</small>
                      </div>
                      <span className={getDifficultyBadge(currentLesson.difficulty)}>
                        {currentLesson.difficulty}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => markLessonComplete(activeSection, activeLesson)}
                    disabled={isLessonComplete(activeSection, activeLesson)}
                    className={`btn ${
                      isLessonComplete(activeSection, activeLesson)
                        ? 'btn-success'
                        : 'btn-primary'
                    }`}
                  >
                    {isLessonComplete(activeSection, activeLesson) ? (
                      <div className="d-flex align-items-center">
                        <CheckCircle className="me-2" size={16} />
                        <span>Terminé</span>
                      </div>
                    ) : (
                      'Marquer comme terminé'
                    )}
                  </button>
                </div>
              </div>

              {/* Lesson Content */}
              <div className="card-body p-4">
                <div className="row g-4">
                  {/* Theory Section */}
                  <div className="col-12">
                    <h5 className="d-flex align-items-center mb-3">
                      <Book className="me-2 text-primary" size={20} />
                      Théorie
                    </h5>
                    <div className="alert alert-primary border-0" style={{
                      backgroundColor: '#e7f3ff',
                      borderLeft: '4px solid #0d6efd'
                    }}>
                      <pre className="mb-0 text-dark small lh-base" style={{
                        fontFamily: 'inherit',
                        whiteSpace: 'pre-wrap'
                      }}>
                        {currentLesson.content.theory}
                      </pre>
                    </div>
                  </div>

                  {/* Code Example Section */}
                  <div className="col-12">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <h5 className="d-flex align-items-center mb-0">
                        <Terminal className="me-2 text-success" size={20} />
                        Exemple pratique
                      </h5>
                      <button
                        onClick={() => toggleCodeExample(activeSection, activeLesson)}
                        className="btn btn-sm btn-outline-secondary d-flex align-items-center"
                      >
                        <Play className="me-2" size={16} />
                        {showCode[`${activeSection}-${activeLesson}`] ? 'Masquer' : 'Afficher'} le code
                      </button>
                    </div>
                    
                    {showCode[`${activeSection}-${activeLesson}`] && (
                      <div className="bg-dark rounded p-3" style={{
                        backgroundColor: '#1a1a1a !important'
                      }}>
                        <pre className="mb-0 text-light small overflow-auto">
                          <code style={{ color: '#4ade80' }}>
                            {currentLesson.content.example}
                          </code>
                        </pre>
                      </div>
                    )}
                  </div>

                  {/* Exercise Section */}
                  <div className="col-12">
                    <h5 className="d-flex align-items-center mb-3">
                      <ChevronRight className="me-2 text-warning" size={20} />
                      Exercice pratique
                    </h5>
                    <div className="alert alert-warning border-0" style={{
                      backgroundColor: '#fff3cd',
                      borderLeft: '4px solid #ffc107'
                    }}>
                      <p className="mb-0 text-dark small">
                        {currentLesson.content.exercise}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Navigation */}
                <div className="d-flex justify-content-between align-items-center mt-4 pt-3 border-top">
                  <button
                    onClick={() => setActiveLesson(Math.max(0, activeLesson - 1))}
                    disabled={activeLesson === 0}
                    className="btn btn-outline-secondary"
                  >
                    ← Précédent
                  </button>
                  <span className="text-muted small">
                    {activeLesson + 1} / {currentLessons.length}
                  </span>
                  <button
                    onClick={() => setActiveLesson(Math.min(currentLessons.length - 1, activeLesson + 1))}
                    disabled={activeLesson === currentLessons.length - 1}
                    className="btn btn-primary"
                  >
                    Suivant →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DockerKubernetesLearningApp;