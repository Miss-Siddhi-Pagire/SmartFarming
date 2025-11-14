import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Navbar } from '@/components/Navbar';
import { Printer, ArrowLeft, CheckCircle } from 'lucide-react';
import { jsPDF } from 'jspdf';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { useEffect } from 'react';

const Results = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const {
    moduleType,
    region,
    inputs,
    result,
    confidence,
    explanation
  } = location.state || {};

  useEffect(() => {
    if (!moduleType || !result) {
      navigate('/modules');
      return;
    }

    // Save prediction to database
    const savePrediction = async () => {
      if (!user) return;

      await supabase.from('predictions').insert({
        user_id: user.id,
        prediction_type: moduleType,
        region,
        inputs,
        result,
        confidence,
        explanation
      });
    };

    savePrediction();
  }, [moduleType, result, user]);

  const handlePrintReport = () => {
    const doc = new jsPDF();
    
    // Header
    doc.setFontSize(20);
    doc.setTextColor(34, 139, 34);
    doc.text('AgriVista - Prediction Report', 105, 20, { align: 'center' });
    
    // Date
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(`Generated: ${new Date().toLocaleString()}`, 105, 30, { align: 'center' });
    
    // User Info
    doc.setFontSize(12);
    doc.setTextColor(0);
    doc.text(`User: ${user?.email || 'N/A'}`, 20, 45);
    doc.text(`Region: ${region}`, 20, 52);
    doc.text(`Prediction Type: ${moduleType.toUpperCase()}`, 20, 59);
    
    // Result
    doc.setFontSize(14);
    doc.setTextColor(34, 139, 34);
    doc.text('Result:', 20, 75);
    doc.setFontSize(16);
    doc.setTextColor(0);
    doc.text(result, 20, 85);
    
    // Confidence
    doc.setFontSize(12);
    doc.setTextColor(100);
    doc.text(`Confidence: ${confidence}%`, 20, 95);
    
    // Input Parameters
    doc.setFontSize(14);
    doc.setTextColor(34, 139, 34);
    doc.text('Input Parameters:', 20, 110);
    
    doc.setFontSize(11);
    doc.setTextColor(0);
    let yPos = 120;
    Object.entries(inputs).forEach(([key, value]) => {
      doc.text(`${key.toUpperCase()}: ${value}`, 30, yPos);
      yPos += 7;
    });
    
    // Explanation
    if (explanation) {
      doc.setFontSize(14);
      doc.setTextColor(34, 139, 34);
      doc.text('Explanation:', 20, yPos + 10);
      
      doc.setFontSize(10);
      doc.setTextColor(0);
      const splitExplanation = doc.splitTextToSize(explanation, 170);
      doc.text(splitExplanation, 20, yPos + 20);
    }
    
    // Footer
    doc.setFontSize(8);
    doc.setTextColor(150);
    doc.text('AgriVista - AI Powered Smart Farming System', 105, 285, { align: 'center' });
    
    doc.save(`agrivista-report-${Date.now()}.pdf`);
  };

  if (!moduleType || !result) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-3xl">
          <Card className="shadow-[var(--shadow-soft)] border-2 border-primary/20">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                <CheckCircle className="h-12 w-12 text-primary" />
              </div>
              <CardTitle className="text-3xl text-primary">
                {t('results.title')}
              </CardTitle>
              <CardDescription className="text-base">
                {moduleType.charAt(0).toUpperCase() + moduleType.slice(1)} • {region}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
              {/* Result */}
              <div className="rounded-lg bg-muted/50 p-6 text-center">
                <p className="mb-2 text-sm font-medium text-muted-foreground">
                  Predicted Result
                </p>
                <p className="text-3xl font-bold text-primary">{result}</p>
              </div>

              {/* Confidence */}
              {confidence && (
                <div className="rounded-lg bg-accent/10 p-6">
                  <p className="mb-3 text-sm font-medium text-foreground">
                    {t('results.confidence')}
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="flex-1">
                      <div className="h-3 overflow-hidden rounded-full bg-accent/20">
                        <div
                          className="h-full rounded-full bg-accent transition-all"
                          style={{ width: `${confidence}%` }}
                        />
                      </div>
                    </div>
                    <span className="text-2xl font-bold text-accent">{confidence}%</span>
                  </div>
                </div>
              )}

              {/* Explanation */}
              {explanation && (
                <div className="rounded-lg bg-card border border-border p-6">
                  <p className="mb-3 text-sm font-medium text-foreground">
                    {t('results.explanation')}
                  </p>
                  <p className="text-muted-foreground leading-relaxed">{explanation}</p>
                </div>
              )}

              {/* Input Parameters */}
              <div className="rounded-lg bg-muted/30 p-6">
                <p className="mb-4 text-sm font-medium text-foreground">
                  Input Parameters
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {Object.entries(inputs).map(([key, value]) => (
                    <div key={key} className="flex justify-between rounded-md bg-background p-3">
                      <span className="font-medium">{key.toUpperCase()}:</span>
                      <span className="text-muted-foreground">{value as string}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-4 sm:flex-row">
                <Button
                  onClick={handlePrintReport}
                  className="flex-1 bg-accent hover:bg-accent/90"
                >
                  <Printer className="mr-2 h-4 w-4" />
                  {t('results.printReport')}
                </Button>
                <Button
                  onClick={() => navigate('/modules')}
                  variant="outline"
                  className="flex-1"
                >
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  {t('results.backToModules')}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Results;
