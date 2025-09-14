import React, { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import { 
  Code2, 
  Stethoscope, 
  Palette, 
  Bot, 
  MessageCircle, 
  Clock,
  TrendingUp,
  Users,
  Activity
} from 'lucide-react';

const agents = [
  {
    type: 'coding',
    name: 'Coding Expert',
    description: 'Programming and development assistance',
    icon: Code2,
    color: 'bg-blue-500',
    conversations: 12,
    lastUsed: '2 hours ago'
  },
  {
    type: 'medicine',
    name: 'Medicine Expert',
    description: 'Healthcare and medical information',
    icon: Stethoscope,
    color: 'bg-green-500',
    conversations: 8,
    lastUsed: '1 day ago'
  },
  {
    type: 'creative',
    name: 'Creative Expert',
    description: 'Design and creative assistance',
    icon: Palette,
    color: 'bg-purple-500',
    conversations: 15,
    lastUsed: '30 minutes ago'
  },
  {
    type: 'assistant',
    name: 'General Assistant',
    description: 'General tasks and queries',
    icon: Bot,
    color: 'bg-orange-500',
    conversations: 25,
    lastUsed: '5 minutes ago'
  }
];

const stats = [
  {
    title: 'Total Conversations',
    value: '60',
    change: '+12%',
    icon: MessageCircle
  },
  {
    title: 'Active Agents',
    value: '4',
    change: '100%',
    icon: Users
  },
  {
    title: 'Hours Saved',
    value: '24',
    change: '+8%',
    icon: Clock
  },
  {
    title: 'Productivity Score',
    value: '92%',
    change: '+5%',
    icon: TrendingUp
  }
];

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-muted/30 p-4">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold mb-2">Welcome back, {user.name}!</h1>
          <p className="text-muted-foreground">
            Here's your AI agents overview and recent activity
          </p>
        </motion.div>

        {/* Stats Overview */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          {stats.map((stat, index) => (
            <Card key={stat.title}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      {stat.title}
                    </p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-xs text-green-600 flex items-center">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      {stat.change}
                    </p>
                  </div>
                  <stat.icon className="h-8 w-8 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>
          ))}
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Activity className="mr-2 h-5 w-5" />
                Quick Actions
              </CardTitle>
              <CardDescription>
                Jump right into conversations with your AI agents
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {agents.map((agent, index) => (
                  <motion.div
                    key={agent.type}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                  >
                    <Card className="hover:shadow-lg transition-all duration-300 cursor-pointer group">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div className={`p-2 rounded-lg ${agent.color}`}>
                            <agent.icon className="h-5 w-5 text-white" />
                          </div>
                          <Badge variant="secondary" className="text-xs">
                            {agent.conversations} chats
                          </Badge>
                        </div>
                        
                        <h3 className="font-semibold text-sm mb-1">{agent.name}</h3>
                        <p className="text-xs text-muted-foreground mb-3">
                          {agent.description}
                        </p>
                        
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-muted-foreground">
                            {agent.lastUsed}
                          </span>
                          <Button size="sm" asChild>
                            <Link to={`/agent/${agent.type}`}>
                              Chat
                            </Link>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>
                Your latest interactions with AI agents
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    agent: 'Creative Expert',
                    action: 'Generated logo design concepts',
                    time: '30 minutes ago',
                    icon: Palette,
                    color: 'bg-purple-500'
                  },
                  {
                    agent: 'Coding Expert',
                    action: 'Optimized React component performance',
                    time: '2 hours ago',
                    icon: Code2,
                    color: 'bg-blue-500'
                  },
                  {
                    agent: 'General Assistant',
                    action: 'Helped with project planning',
                    time: '5 hours ago',
                    icon: Bot,
                    color: 'bg-orange-500'
                  }
                ].map((activity, index) => (
                  <div key={index} className="flex items-center space-x-4 p-3 rounded-lg hover:bg-muted/50">
                    <div className={`p-2 rounded-full ${activity.color}`}>
                      <activity.icon className="h-4 w-4 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{activity.agent}</p>
                      <p className="text-xs text-muted-foreground">{activity.action}</p>
                    </div>
                    <span className="text-xs text-muted-foreground">{activity.time}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}