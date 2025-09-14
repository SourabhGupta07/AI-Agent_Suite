import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import { 
  Code2, 
  Stethoscope, 
  Palette, 
  Bot, 
  MessageCircle, 
  Zap, 
  Shield, 
  Users,
  ArrowRight,
  Sparkles
} from 'lucide-react';

const agents = [
  {
    type: 'coding',
    name: 'Coding Expert',
    description: 'Advanced programming assistant for code optimization, debugging, and development',
    icon: Code2,
    color: 'bg-blue-500',
    features: ['Code Review', 'Bug Fixing', 'Optimization', 'Documentation']
  },
  {
    type: 'medicine',
    name: 'Medicine Expert',
    description: 'Medical knowledge assistant providing comprehensive healthcare information',
    icon: Stethoscope,
    color: 'bg-green-500',
    features: ['Drug Information', 'Symptom Analysis', 'Medical Research', 'Health Tips']
  },
  {
    type: 'creative',
    name: 'Creative Expert',
    description: 'Creative assistant for image editing, video production, and design',
    icon: Palette,
    color: 'bg-purple-500',
    features: ['Image Editing', 'Video Creation', 'Design Ideas', 'Art Generation']
  },
  {
    type: 'assistant',
    name: 'General Assistant',
    description: 'Versatile AI assistant for general tasks and everyday assistance',
    icon: Bot,
    color: 'bg-orange-500',
    features: ['Task Planning', 'Research', 'Writing Help', 'General Queries']
  }
];

const features = [
  {
    icon: MessageCircle,
    title: 'Real-time Chat',
    description: 'Instant responses with WebSocket-powered communication'
  },
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Optimized performance with modern React architecture'
  },
  {
    icon: Shield,
    title: 'Secure & Private',
    description: 'End-to-end encryption with bcrypt authentication'
  },
  {
    icon: Users,
    title: 'Multi-Agent',
    description: 'Specialized AI agents for different domains'
  }
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-blue-50/50 dark:to-blue-950/20">
        <div className="container mx-auto px-4 py-20 lg:py-32">
          <motion.div 
            className="text-center max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Next-Generation AI Platform
            </motion.div>
            
            <h1 className="text-4xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-blue-600 to-purple-600 bg-clip-text text-transparent">
              AI Agents Suite
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Experience the power of specialized AI agents working together. 
              From coding expertise to creative assistance, we've got you covered.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="group">
                <Link to="/login">
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="#agents">Explore Agents</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-4">Why Choose Our Platform?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Built with cutting-edge technology for the best AI experience
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="text-center h-full hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <feature.icon className="h-12 w-12 mx-auto mb-4 text-primary" />
                    <h3 className="font-semibold mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Agents Section */}
      <section id="agents" className="py-20">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-4">Meet Your AI Specialists</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Each agent is trained for specific tasks to provide you with the most accurate and helpful assistance
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {agents.map((agent, index) => (
              <motion.div
                key={agent.type}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-xl transition-all duration-300 group cursor-pointer">
                  <CardHeader className="text-center pb-4">
                    <div className={`w-16 h-16 rounded-full ${agent.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                      <agent.icon className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="text-lg">{agent.name}</CardTitle>
                    <CardDescription className="text-sm">
                      {agent.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {agent.features.map((feature) => (
                        <Badge key={feature} variant="secondary" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                    <Button asChild className="w-full" variant="outline">
                      <Link to={`/agent/${agent.type}`}>
                        Chat Now
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}