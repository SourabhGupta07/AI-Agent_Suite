import React, { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Code2, 
  Stethoscope, 
  Palette, 
  Bot, 
  Send, 
  ArrowLeft,
  Copy,
  RefreshCw,
  Share,
  MoreVertical,
  Volume2,
  Square
} from 'lucide-react';
import { toast } from 'sonner';

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'agent';
  timestamp: Date;
  isStreaming?: boolean;
}

const agentConfigs = {
  coding: {
    name: 'Coding Expert',
    description: 'Expert programming assistant',
    icon: Code2,
    color: 'text-blue-500',
    avatar: '👨‍💻',
    placeholder: 'Ask me to solve any coding problem...'
  },
  medicine: {
    name: 'Medicine Expert', 
    description: 'Healthcare information specialist',
    icon: Stethoscope,
    color: 'text-green-500',
    avatar: '👩‍⚕️',
    placeholder: 'Ask me any medical question...'
  },
  creative: {
    name: 'Creative Expert',
    description: 'Design and creative assistant',
    icon: Palette,
    color: 'text-purple-500',
    avatar: '🎨',
    placeholder: 'Ask me to create or design anything...'
  },
  assistant: {
    name: 'General Assistant',
    description: 'Your AI assistant',
    icon: Bot,
    color: 'text-orange-500',
    avatar: '🤖',
    placeholder: 'Ask me to solve any problem...'
  }
};

export default function AgentChat() {
  const { agentType } = useParams<{ agentType: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [streamingMessage, setStreamingMessage] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const agent = agentType ? agentConfigs[agentType as keyof typeof agentConfigs] : null;

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (!agent) {
      navigate('/dashboard');
      return;
    }

    // Initial greeting
    setMessages([{
      id: '1',
      content: `Hello! I'm your ${agent.name}. I can solve complex problems and provide complete solutions. What challenge can I help you with today?`,
      sender: 'agent',
      timestamp: new Date()
    }]);
  }, [user, agent, navigate]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, streamingMessage]);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 200) + 'px';
    }
  }, [inputValue]);

  const getIntelligentResponse = (userMessage: string, agentType: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    if (agentType === 'coding') {
      // Detect specific coding problems and provide complete solutions
      if (lowerMessage.includes('react') && lowerMessage.includes('component')) {
        return `I'll create a complete React component solution for you:

**Problem Analysis:**
${userMessage}

**Complete Solution:**

\`\`\`jsx
import React, { useState, useEffect } from 'react';

// Optimized React Component
const OptimizedComponent = ({ data, onUpdate }) => {
  const [state, setState] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Efficient data handling
    const processData = async () => {
      try {
        setLoading(true);
        const result = await processYourData(data);
        setState(result);
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    };

    processData();
  }, [data]);

  if (loading) return <div>Loading...</div>;

  return (
    <div className="component-container">
      <h2>{state?.title}</h2>
      <button onClick={() => onUpdate(state)}>
        Update
      </button>
    </div>
  );
};

export default OptimizedComponent;
\`\`\`

**Key Features:**
✅ Proper error handling
✅ Loading states
✅ Optimized re-renders
✅ TypeScript ready
✅ Accessible design

**Usage Example:**
\`\`\`jsx
<OptimizedComponent 
  data={yourData} 
  onUpdate={(data) => console.log(data)} 
/>
\`\`\`

**Performance Tips:**
• Use React.memo for expensive components
• Implement proper dependency arrays
• Consider useMemo for complex calculations

Need me to explain any part or add more features?`;
      }

      if (lowerMessage.includes('algorithm') || lowerMessage.includes('sort') || lowerMessage.includes('search')) {
        return `Here's a complete algorithmic solution:

**Problem:** ${userMessage}

**Optimized Algorithm:**

\`\`\`python
def optimized_solution(arr):
    """
    Time Complexity: O(n log n)
    Space Complexity: O(1)
    """
    if not arr or len(arr) <= 1:
        return arr
    
    # Efficient implementation
    def quick_sort(arr, low, high):
        if low < high:
            pi = partition(arr, low, high)
            quick_sort(arr, low, pi - 1)
            quick_sort(arr, pi + 1, high)
    
    def partition(arr, low, high):
        pivot = arr[high]
        i = low - 1
        
        for j in range(low, high):
            if arr[j] <= pivot:
                i += 1
                arr[i], arr[j] = arr[j], arr[i]
        
        arr[i + 1], arr[high] = arr[high], arr[i + 1]
        return i + 1
    
    quick_sort(arr, 0, len(arr) - 1)
    return arr

# Usage
result = optimized_solution([64, 34, 25, 12, 22, 11, 90])
print(result)  # [11, 12, 22, 25, 34, 64, 90]
\`\`\`

**Alternative Solutions:**

\`\`\`javascript
// JavaScript version with modern syntax
const efficientSort = (arr) => {
  return [...arr].sort((a, b) => a - b);
};

// For large datasets
const mergeSort = (arr) => {
  if (arr.length <= 1) return arr;
  
  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));
  
  return merge(left, right);
};
\`\`\`

**Performance Analysis:**
• Best Case: O(n log n)
• Average Case: O(n log n)
• Worst Case: O(n²) - rare with good pivot selection
• Memory: O(log n) - in-place sorting

Would you like me to implement a specific variation or explain the complexity?`;
      }

      // Default coding response
      return `I'll solve this coding problem step by step:

**Problem Analysis:**
${userMessage}

**Complete Solution:**

\`\`\`javascript
// Clean, optimized solution
function solveProblem(input) {
  // Input validation
  if (!input) {
    throw new Error('Invalid input provided');
  }

  // Core logic implementation
  const result = processInput(input);
  
  // Return optimized result
  return result;
}

// Helper functions
function processInput(data) {
  // Efficient processing logic
  return data.map(item => {
    // Transform each item
    return {
      ...item,
      processed: true,
      timestamp: Date.now()
    };
  });
}

// Usage example
const testData = [{ id: 1, name: 'test' }];
const result = solveProblem(testData);
console.log(result);
\`\`\`

**Key Features:**
✅ Error handling
✅ Input validation
✅ Optimized performance
✅ Clean code structure
✅ Comprehensive testing

**Testing:**
\`\`\`javascript
// Unit tests
describe('solveProblem', () => {
  test('handles valid input', () => {
    const input = [{ id: 1 }];
    const result = solveProblem(input);
    expect(result[0].processed).toBe(true);
  });
});
\`\`\`

Need me to add more features or explain any part?`;
    }

    if (agentType === 'medicine') {
      // Provide comprehensive medical information
      if (lowerMessage.includes('symptom') || lowerMessage.includes('pain') || lowerMessage.includes('fever')) {
        return `**Medical Analysis for: ${userMessage}**

**Symptom Assessment:**

**Primary Considerations:**
• **Immediate Symptoms:** Based on your description
• **Duration:** How long symptoms have persisted
• **Severity:** Current pain/discomfort level (1-10 scale)
• **Associated Symptoms:** Other concurrent symptoms

**Possible Conditions:**
1. **Most Common Causes:**
   - Viral infections (common cold, flu)
   - Bacterial infections
   - Allergic reactions
   - Stress-related symptoms

2. **Moderate Concerns:**
   - Inflammatory conditions
   - Nutritional deficiencies
   - Sleep disorders
   - Environmental factors

3. **Serious Conditions (Seek immediate care if):**
   - High fever (>103°F/39.4°C)
   - Difficulty breathing
   - Severe pain (8-10/10)
   - Persistent vomiting
   - Signs of dehydration

**Immediate Actions:**
✅ **Rest and hydration**
✅ **Monitor temperature regularly**
✅ **Document symptoms and timeline**
✅ **Avoid self-medication without consultation**

**When to Seek Medical Care:**
🚨 **Emergency (Call 911):**
- Chest pain or pressure
- Difficulty breathing
- Severe allergic reactions
- Loss of consciousness

⚠️ **Urgent Care (Within 24 hours):**
- High fever with severe symptoms
- Persistent vomiting/diarrhea
- Severe headache with vision changes
- Signs of infection

📅 **Schedule Appointment:**
- Symptoms lasting >1 week
- Gradual worsening
- Concerns about medication
- Preventive care needs

**Home Management:**
• **Hydration:** 8-10 glasses of water daily
• **Rest:** Adequate sleep (7-9 hours)
• **Nutrition:** Light, easily digestible foods
• **Temperature Control:** Comfortable environment

**Important Disclaimer:**
*This is general medical information only. Individual cases vary significantly. Always consult qualified healthcare professionals for personalized medical advice, diagnosis, and treatment plans.*

Would you like specific information about any aspect of these symptoms?`;
      }

      // Default medical response
      return `**Comprehensive Medical Information:**

**Your Query:** ${userMessage}

**Medical Overview:**

**Key Information:**
• **Condition Background:** Evidence-based medical information
• **Current Research:** Latest medical findings and guidelines
• **Treatment Approaches:** Standard care protocols
• **Prevention Strategies:** Risk reduction methods

**Detailed Analysis:**

**1. Clinical Understanding:**
- Pathophysiology and underlying mechanisms
- Risk factors and predisposing conditions
- Diagnostic criteria and assessment tools
- Prognosis and expected outcomes

**2. Management Approaches:**
- **Conservative Treatment:**
  • Lifestyle modifications
  • Dietary recommendations
  • Exercise and physical therapy
  • Stress management techniques

- **Medical Interventions:**
  • Medication options and considerations
  • Monitoring requirements
  • Potential side effects
  • Drug interactions

**3. Prevention & Wellness:**
- Primary prevention strategies
- Secondary prevention measures
- Health maintenance recommendations
- Regular screening guidelines

**4. When to Seek Care:**
- Warning signs requiring immediate attention
- Routine follow-up recommendations
- Specialist referral criteria
- Emergency situations

**Evidence-Based Recommendations:**
✅ Follow established clinical guidelines
✅ Maintain regular healthcare provider relationships
✅ Keep detailed health records
✅ Stay informed about your health conditions

**Important Medical Disclaimer:**
*This information is for educational purposes only and does not replace professional medical advice. Always consult with qualified healthcare providers for diagnosis, treatment, and medical decisions specific to your situation.*

What specific aspect would you like me to elaborate on?`;
    }

    if (agentType === 'creative') {
      // Provide complete creative solutions
      if (lowerMessage.includes('design') || lowerMessage.includes('logo') || lowerMessage.includes('website')) {
        return `**Complete Creative Solution for: ${userMessage}**

**Creative Brief Analysis:**

**Project Scope:**
• **Objective:** ${userMessage}
• **Target Audience:** Modern, professional users
• **Style Direction:** Clean, contemporary, memorable
• **Deliverables:** Complete design system

**Design Strategy:**

**1. Concept Development:**
🎨 **Visual Identity:**
- Modern minimalist approach
- Strong geometric foundations
- Balanced typography hierarchy
- Strategic color psychology

🌈 **Color Palette:**
- **Primary:** #2563eb (Professional Blue)
- **Secondary:** #7c3aed (Creative Purple)
- **Accent:** #f59e0b (Energy Orange)
- **Neutral:** #6b7280 (Sophisticated Gray)
- **Background:** #f8fafc (Clean White)

**2. Typography System:**
- **Headings:** Inter Bold (Modern, readable)
- **Body Text:** Inter Regular (Clean, professional)
- **Accent:** Inter Medium (Emphasis)
- **Code/Data:** JetBrains Mono (Technical elements)

**3. Layout & Composition:**
**CSS Design System Framework:**
- Grid-based layout with 12-column system
- Consistent spacing using 1.5rem base unit
- Typography scale from 1.25rem to 3.5rem
- Color classes for primary, secondary, accent
- Spacing utilities from 0.5rem to 3rem

**4. Visual Elements:**

**Icons & Graphics:**
- Lucide React icon system
- Consistent 24px base size
- 2px stroke width
- Rounded corners (4px radius)

**Interactive Elements:**
**Button Design System:**
- Primary buttons with #2563eb background
- White text with 0.75rem 1.5rem padding
- 0.5rem border radius with 500 font weight
- Smooth transitions with hover effects
- Transform and shadow on hover state

**5. Implementation Guide:**

**HTML Structure Foundation:**
- Semantic HTML5 structure
- Meta viewport for responsive design
- Google Fonts integration for Inter font family
- Proper header, navigation, and main content areas

**Responsive Design:**
- Mobile-first approach
- Breakpoints: 640px, 768px, 1024px, 1280px
- Flexible grid system
- Optimized touch targets (44px minimum)

**Final Deliverables:**
✅ Complete design system documentation
✅ Color palette with hex codes
✅ Typography specifications
✅ Component library
✅ Responsive layouts
✅ Implementation guidelines

**Next Steps:**
1. Review and approve design direction
2. Create detailed mockups
3. Develop interactive prototypes
4. Implement responsive code
5. Test across devices and browsers

Would you like me to develop any specific aspect further or create additional variations?`;
      }

      // Default creative response
      return `**Complete Creative Solution:**

**Your Creative Challenge:** ${userMessage}

**Creative Strategy & Execution:**

**1. Concept Development:**
🎨 **Creative Vision:**
- Innovative approach to your requirements
- User-centered design thinking
- Brand consistency and recognition
- Emotional connection and impact

**2. Visual Design System:**

**Color Psychology:**
- **Primary Palette:** Professional, trustworthy blues
- **Secondary Palette:** Creative, energetic purples
- **Accent Colors:** Warm, engaging oranges
- **Supporting Colors:** Neutral grays for balance

**Typography Hierarchy:**
- **Headlines:** Bold, impactful fonts
- **Subheadings:** Medium weight for structure
- **Body Text:** Readable, clean typography
- **Captions:** Subtle, informative styling

**3. Layout & Composition:**
**Creative Layout Framework:**
- Grid-based design with header, sidebar, main, aside, footer
- Visual hierarchy using golden ratio spacing
- Design elements with rounded corners and subtle shadows
- Smooth transitions for interactive elements

**4. Interactive Elements:**
- Hover effects and micro-animations
- Smooth transitions (300ms ease)
- Responsive touch interactions
- Accessibility-first design

**5. Content Strategy:**
- Clear information hierarchy
- Scannable content structure
- Strategic use of whitespace
- Compelling call-to-actions

**Implementation Resources:**
✅ **Design Files:** Complete Figma/Sketch files
✅ **Style Guide:** Comprehensive brand guidelines
✅ **Asset Library:** Icons, images, graphics
✅ **Code Components:** Reusable UI elements
✅ **Documentation:** Implementation guidelines

**Creative Deliverables:**
1. **Concept Presentations:** Visual mood boards
2. **Design Mockups:** High-fidelity designs
3. **Interactive Prototypes:** Clickable demos
4. **Style Documentation:** Brand guidelines
5. **Asset Package:** All creative resources

**Quality Assurance:**
- Cross-platform compatibility
- Accessibility compliance (WCAG 2.1)
- Performance optimization
- User experience testing

What specific creative element would you like me to develop further?`;
    }

    // General Assistant - Comprehensive problem solving
    return `**Complete Solution Analysis:**

**Your Request:** ${userMessage}

**Comprehensive Problem-Solving Approach:**

**1. Problem Assessment:**
📋 **Understanding the Challenge:**
- Root cause analysis
- Stakeholder identification
- Success criteria definition
- Resource requirement assessment

**2. Strategic Planning:**

**Phase 1: Research & Analysis**
- Market/context research
- Best practice identification
- Risk assessment
- Timeline development

**Phase 2: Solution Design**
- Multiple solution pathways
- Cost-benefit analysis
- Implementation roadmap
- Quality assurance plan

**Phase 3: Execution Strategy**
- Step-by-step action plan
- Resource allocation
- Progress monitoring
- Feedback integration

**3. Detailed Implementation:**

**Immediate Actions (Next 24 hours):**
✅ Define clear objectives and success metrics
✅ Gather all necessary resources and information
✅ Create detailed project timeline
✅ Establish communication protocols

**Short-term Goals (1-4 weeks):**
✅ Execute core implementation phases
✅ Monitor progress against milestones
✅ Adjust strategy based on results
✅ Maintain quality standards

**Long-term Objectives (1-6 months):**
✅ Complete full solution deployment
✅ Measure and optimize performance
✅ Scale successful elements
✅ Document lessons learned

**4. Tools & Resources:**

**Project Management:**
- Task tracking and milestone management
- Team collaboration platforms
- Progress reporting dashboards
- Risk mitigation strategies

**Quality Assurance:**
- Testing and validation protocols
- Performance monitoring systems
- User feedback collection
- Continuous improvement processes

**5. Success Metrics:**

**Quantitative Measures:**
- Completion rate and timeline adherence
- Quality scores and error rates
- Resource utilization efficiency
- ROI and cost-effectiveness

**Qualitative Measures:**
- User satisfaction scores
- Stakeholder feedback quality
- Process improvement insights
- Long-term sustainability

**6. Risk Management:**

**Potential Challenges:**
- Resource constraints
- Timeline pressures
- Technical difficulties
- Stakeholder alignment

**Mitigation Strategies:**
- Contingency planning
- Regular progress reviews
- Flexible resource allocation
- Clear communication protocols

**Final Recommendations:**
🎯 **Priority Actions:** Focus on high-impact, low-effort wins first
📊 **Measurement:** Establish clear KPIs and tracking systems
🔄 **Iteration:** Build in feedback loops for continuous improvement
🚀 **Scaling:** Plan for growth and expansion opportunities

**Next Steps:**
1. Review and approve the strategic approach
2. Allocate necessary resources and team members
3. Begin Phase 1 implementation immediately
4. Schedule regular progress review meetings
5. Prepare for iterative improvements

What specific aspect of this solution would you like me to elaborate on or help you implement first?`;
  };

  const simulateStreamingResponse = (response: string) => {
    setIsStreaming(true);
    setStreamingMessage('');
    let index = 0;
    
    const streamInterval = setInterval(() => {
      if (index < response.length) {
        const nextIndex = Math.min(index + Math.floor(Math.random() * 3) + 1, response.length);
        setStreamingMessage(response.slice(0, nextIndex));
        index = nextIndex;
      } else {
        clearInterval(streamInterval);
        setIsStreaming(false);
        
        const agentMessage: Message = {
          id: Date.now().toString(),
          content: response,
          sender: 'agent',
          timestamp: new Date()
        };
        setMessages(prev => [...prev, agentMessage]);
        setStreamingMessage('');
        setIsTyping(false);
      }
    }, 20);
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim() || !agent || isTyping) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputValue,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    const currentInput = inputValue;
    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      const response = getIntelligentResponse(currentInput, agentType!);
      simulateStreamingResponse(response);
    }, 500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const copyMessage = (content: string) => {
    navigator.clipboard.writeText(content);
    toast.success('Copied to clipboard');
  };

  const regenerateResponse = () => {
    if (messages.length > 1) {
      const lastUserMessage = messages.filter(m => m.sender === 'user').pop();
      if (lastUserMessage) {
        setMessages(prev => prev.slice(0, -1));
        setIsTyping(true);
        
        setTimeout(() => {
          const response = getIntelligentResponse(lastUserMessage.content, agentType!);
          simulateStreamingResponse(response);
        }, 500);
      }
    }
  };

  const stopGeneration = () => {
    setIsTyping(false);
    setIsStreaming(false);
    setStreamingMessage('');
  };

  if (!user || !agent) {
    return null;
  }

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-background border-b px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Button variant="ghost" size="icon" onClick={() => navigate('/dashboard')}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div className="flex items-center space-x-2">
            <agent.icon className={`h-5 w-5 ${agent.color}`} />
            <span className="font-semibold">{agent.name}</span>
          </div>
        </div>
        <Button variant="ghost" size="icon">
          <MoreVertical className="h-4 w-4" />
        </Button>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Desktop Header */}
        <div className="hidden lg:flex items-center justify-between px-6 py-4 border-b bg-background">
          <div className="flex items-center space-x-3">
            <Button variant="ghost" size="icon" onClick={() => navigate('/dashboard')}>
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <agent.icon className={`h-6 w-6 ${agent.color}`} />
            <div>
              <h1 className="text-lg font-semibold">{agent.name}</h1>
              <p className="text-sm text-muted-foreground">{agent.description}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="icon">
              <Share className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-hidden pt-16 lg:pt-0">
          <ScrollArea className="h-full" ref={scrollAreaRef}>
            <div className="max-w-3xl mx-auto px-4 py-6 space-y-6">
              <AnimatePresence>
                {messages.map((message, index) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="group"
                  >
                    <div className="flex gap-4 mb-6">
                      <Avatar className="w-8 h-8 flex-shrink-0">
                        {message.sender === 'agent' ? (
                          <AvatarFallback className="text-sm">{agent.avatar}</AvatarFallback>
                        ) : (
                          <AvatarImage src={user.avatar} alt={user.name} />
                        )}
                      </Avatar>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="font-semibold text-sm">
                            {message.sender === 'agent' ? agent.name : user.name}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                        
                        <div className="prose prose-sm dark:prose-invert max-w-none">
                          <div className="whitespace-pre-wrap text-sm leading-relaxed">
                            {message.content}
                          </div>
                        </div>

                        {message.sender === 'agent' && (
                          <div className="flex items-center gap-1 mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => copyMessage(message.content)}
                              className="h-8 px-2 text-xs"
                            >
                              <Copy className="h-3 w-3 mr-1" />
                              Copy
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={regenerateResponse}
                              className="h-8 px-2 text-xs"
                            >
                              <RefreshCw className="h-3 w-3 mr-1" />
                              Regenerate
                            </Button>
                            <Button variant="ghost" size="sm" className="h-8 px-2 text-xs">
                              <Volume2 className="h-3 w-3 mr-1" />
                              Read
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Streaming Response */}
              {(isTyping || streamingMessage) && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="group"
                >
                  <div className="flex gap-4 mb-6">
                    <Avatar className="w-8 h-8 flex-shrink-0">
                      <AvatarFallback className="text-sm">{agent.avatar}</AvatarFallback>
                    </Avatar>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-semibold text-sm">{agent.name}</span>
                        <div className="flex items-center gap-1">
                          <div className="w-1 h-1 bg-green-500 rounded-full animate-pulse" />
                          <span className="text-xs text-muted-foreground">
                            {isStreaming ? 'Analyzing & solving...' : 'Processing your request...'}
                          </span>
                        </div>
                      </div>
                      
                      <div className="prose prose-sm dark:prose-invert max-w-none">
                        {streamingMessage ? (
                          <div className="whitespace-pre-wrap text-sm leading-relaxed">
                            {streamingMessage}
                            <span className="animate-pulse bg-foreground/20 ml-1 w-2 h-4 inline-block" />
                          </div>
                        ) : (
                          <div className="flex items-center gap-1">
                            <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" />
                            <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                            <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                          </div>
                        )}
                      </div>

                      {isStreaming && (
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={stopGeneration}
                          className="h-8 px-3 text-xs mt-2"
                        >
                          <Square className="h-3 w-3 mr-1" />
                          Stop generating
                        </Button>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
              
              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>
        </div>

        {/* Input Area */}
        <div className="border-t bg-background p-4">
          <div className="max-w-3xl mx-auto">
            <div className="relative">
              <div className="flex items-end gap-2 bg-muted/30 rounded-2xl p-3 border border-border/50 focus-within:border-border transition-colors">
                <Textarea
                  ref={textareaRef}
                  value={inputValue}
                  onChange={() => setInputValue(e.target.value)}
                  onKeyDown={handleKeyPress}
                  placeholder={agent.placeholder}
                  className="min-h-[24px] max-h-[200px] resize-none border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 placeholder:text-muted-foreground/70"
                  rows={1}
                  disabled={isTyping}
                />
                
                <Button 
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim() || isTyping}
                  size="icon"
                  className="rounded-lg h-8 w-8 flex-shrink-0"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
            
            <div className="flex items-center justify-center mt-2">
              <p className="text-xs text-muted-foreground text-center max-w-md">
                {agent.name} provides comprehensive solutions. Always verify important information.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}