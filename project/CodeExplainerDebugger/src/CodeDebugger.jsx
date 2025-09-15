import React, { useState, useEffect, useRef } from 'react';
import { Button } from "/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "/components/ui/card";
import { Label } from "/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "/components/ui/tabs";

const CodeExplainerDebugger = () => {
  const [code, setCode] = useState(`function factorial(n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}

console.log(factorial(5));`);
  const [language, setLanguage] = useState('javascript');
  const [explanation, setExplanation] = useState('');
  const [debugOutput, setDebugOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isExplaining, setIsExplaining] = useState(false);
  const [isDebugging, setIsDebugging] = useState(false);
  const [error, setError] = useState('');
  const codeRef = useRef(null);

  const languages = [
    'javascript', 'python', 'java', 'c++', 'c#', 'typescript', 'php', 'ruby', 'go', 'rust'
  ];

  const explainCode = async () => {
    setIsLoading(true);
    setIsExplaining(true);
    setError('');
    
    try {
      // Simulate API call to explain code
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const sampleExplanation = `This JavaScript function calculates the factorial of a number using recursion.

Line 1: Defines a function named 'factorial' that takes a parameter 'n'
Line 2: Base case - if n is less than or equal to 1, return 1 (factorial of 0 and 1 is 1)
Line 3: Recursive case - return n multiplied by the factorial of (n-1)
Line 5: Calls the function with argument 5 and logs the result

The function works by breaking down the problem into smaller subproblems until it reaches the base case.`;

      setExplanation(sampleExplanation);
    } catch (err) {
      setError('Failed to generate explanation. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const debugCode = async () => {
    setIsLoading(true);
    setIsDebugging(true);
    setError('');
    
    try {
      // Simulate debugging process
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const sampleDebugOutput = `🔍 Debugging Results:

✅ Line 2: Base case check - correct implementation
✅ Line 3: Recursive call - proper implementation
⚠️  Consider adding input validation for negative numbers
⚠️  Large numbers may cause stack overflow due to recursion
💡 Alternative: Could use iterative approach for better performance with large inputs

Execution Trace:
factorial(5)
  → factorial(4)
    → factorial(3)
      → factorial(2)
        → factorial(1) → returns 1
      → returns 2 * 1 = 2
    → returns 3 * 2 = 6
  → returns 4 * 6 = 24
→ returns 5 * 24 = 120

Final Output: 120`;

      setDebugOutput(sampleDebugOutput);
    } catch (err) {
      setError('Debugging failed. Please check your code syntax.');
    } finally {
      setIsLoading(false);
    }
  };

  const clearAll = () => {
    setExplanation('');
    setDebugOutput('');
    setError('');
    setIsExplaining(false);
    setIsDebugging(false);
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-primary">
              Code Explainer & Debugger
            </CardTitle>
            <CardDescription>
              Paste your code to get explanations and debug insights
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <Label htmlFor="language" className="mb-2 block">Programming Language</Label>
                <Select value={language} onValueChange={setLanguage}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select language" />
                  </SelectTrigger>
                  <SelectContent>
                    {languages.map((lang) => (
                      <SelectItem key={lang} value={lang}>
                        {lang.toUpperCase()}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex items-end space-x-2">
                <Button 
                  onClick={explainCode} 
                  disabled={isLoading || !code.trim()}
                  className="flex-1"
                >
                  {isLoading && isExplaining ? 'Explaining...' : 'Explain Code'}
                </Button>
                <Button 
                  onClick={debugCode} 
                  disabled={isLoading || !code.trim()}
                  variant="secondary"
                  className="flex-1"
                >
                  {isLoading && isDebugging ? 'Debugging...' : 'Debug Code'}
                </Button>
                <Button 
                  onClick={clearAll} 
                  variant="outline"
                >
                  Clear
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="code" className="mb-2 block">Your Code</Label>
                <Textarea
                  ref={codeRef}
                  id="code"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="Paste your code here..."
                  className="min-h-[300px] font-mono text-sm"
                />
              </div>

              <div>
                <Tabs defaultValue="explanation" className="h-full">
                  <TabsList className="grid grid-cols-2 mb-4">
                    <TabsTrigger value="explanation">Explanation</TabsTrigger>
                    <TabsTrigger value="debug">Debug Output</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="explanation" className="h-[300px]">
                    <Card>
                      <CardContent className="p-4 h-[300px] overflow-auto">
                        {isLoading && isExplaining ? (
                          <div className="flex items-center justify-center h-full">
                            <div className="animate-pulse text-muted-foreground">
                              Generating explanation...
                            </div>
                          </div>
                        ) : explanation ? (
                          <div className="whitespace-pre-wrap text-sm">
                            {explanation}
                          </div>
                        ) : (
                          <div className="text-muted-foreground text-center h-full flex items-center justify-center">
                            Click "Explain Code" to generate an explanation
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </TabsContent>
                  
                  <TabsContent value="debug" className="h-[300px]">
                    <Card>
                      <CardContent className="p-4 h-[300px] overflow-auto">
                        {isLoading && isDebugging ? (
                          <div className="flex items-center justify-center h-full">
                            <div className="animate-pulse text-muted-foreground">
                              Debugging your code...
                            </div>
                          </div>
                        ) : debugOutput ? (
                          <div className="whitespace-pre-wrap text-sm font-mono">
                            {debugOutput}
                          </div>
                        ) : (
                          <div className="text-muted-foreground text-center h-full flex items-center justify-center">
                            Click "Debug Code" to analyze your code
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>
              </div>
            </div>

            {error && (
              <div className="bg-destructive/10 border border-destructive text-destructive p-3 rounded-md">
                {error}
              </div>
            )}
          </CardContent>

          <CardFooter className="flex flex-col items-start gap-2">
            <div className="text-sm text-muted-foreground">
              <strong>Tips:</strong> 
              <ul className="list-disc list-inside mt-1 ml-4">
                <li>Ensure your code is syntactically correct for the selected language</li>
                <li>Use comments in your code to get more specific explanations</li>
                <li>For debugging, include sample inputs and expected outputs</li>
              </ul>
            </div>
            
            <div className="flex items-center gap-2 text-xs text-muted-foreground mt-2">
              <img 
                src="https://placeholder-image-service.onrender.com/image/16x16?prompt=Small lightbulb icon representing tips and suggestions&id=tip-icon-001&customer_id=cus_T16CkSE3yz0mdn" 
                alt="Lightbulb icon for tips section" 
                className="w-4 h-4"
              />
              <span>This tool helps understand code structure and identify potential issues</span>
            </div>
          </CardFooter>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Code Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <img 
                src="https://placeholder-image-service.onrender.com/image/300x200?prompt=Diagram showing code structure analysis with syntax highlighting and flow charts&id=analysis-img-001&customer_id=cus_T16CkSE3yz0mdn" 
                alt="Visual representation of code analysis with syntax highlighting and structural diagrams" 
                className="w-full h-auto rounded-md mb-3"
              />
              <p className="text-sm text-muted-foreground">
                Get detailed breakdowns of your code's structure, flow, and functionality.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Debugging Tools</CardTitle>
            </CardHeader>
            <CardContent>
              <img 
                src="https://placeholder-image-service.onrender.com/image/300x200?prompt=Debugging interface with breakpoints, variable inspection, and execution flow&id=debug-img-002&customer_id=cus_T16CkSE3yz0mdn" 
                alt="Debugging tool interface showing breakpoints and variable inspection" 
                className="w-full h-auto rounded-md mb-3"
              />
              <p className="text-sm text-muted-foreground">
                Identify errors, performance issues, and potential improvements in your code.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Learning Resources</CardTitle>
            </CardHeader>
            <CardContent>
              <img 
                src="https://placeholder-image-service.onrender.com/image/300x200?prompt=Educational resources with books, tutorials, and code examples&id=learn-img-003&customer_id=cus_T16CkSE3yz0mdn" 
                alt="Collection of programming books and educational resources for learning" 
                className="w-full h-auto rounded-md mb-3"
              />
              <p className="text-sm text-muted-foreground">
                Access related concepts and best practices for the code you're working with.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CodeExplainerDebugger;
