import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Navbar } from '@/components/Navbar';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import { z } from 'zod';

const inputSchema = z.object({
  N: z.number().min(0).max(200),
  P: z.number().min(0).max(200),
  K: z.number().min(0).max(200),
  temperature: z.number().min(-10).max(60),
  ph: z.number().min(0).max(14),
  humidity: z.number().min(0).max(100),
  rainfall: z.number().min(0).max(500)
});

const InputForm = () => {
  const { t } = useTranslation();
  const { moduleType } = useParams<{ moduleType: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const region = location.state?.region || '';
  
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    N: '',
    P: '',
    K: '',
    temperature: '',
    ph: '',
    humidity: '',
    rainfall: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Validate inputs
      const numericData = {
        N: parseFloat(formData.N),
        P: parseFloat(formData.P),
        K: parseFloat(formData.K),
        temperature: parseFloat(formData.temperature),
        ph: parseFloat(formData.ph),
        humidity: parseFloat(formData.humidity),
        rainfall: parseFloat(formData.rainfall)
      };

      const validation = inputSchema.safeParse(numericData);
      if (!validation.success) {
        toast.error('Please enter valid values for all parameters');
        setLoading(false);
        return;
      }

      // Call edge function for ML prediction
      const { data, error } = await supabase.functions.invoke('predict', {
        body: {
          moduleType,
          region,
          inputs: numericData
        }
      });

      if (error) throw error;

      // Navigate to results page with prediction data
      navigate('/results', {
        state: {
          moduleType,
          region,
          inputs: numericData,
          result: data.result,
          confidence: data.confidence,
          explanation: data.explanation
        }
      });
    } catch (error: any) {
      toast.error(error.message || 'Failed to get prediction');
    } finally {
      setLoading(false);
    }
  };

  const getModuleTitle = () => {
    switch (moduleType) {
      case 'crop':
        return t('modules.crop');
      case 'yield':
        return t('modules.yield');
      case 'fertilizer':
        return t('modules.fertilizer');
      default:
        return 'Prediction';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-12">
        <Card className="mx-auto max-w-2xl shadow-[var(--shadow-soft)]">
          <CardHeader>
            <CardTitle className="text-3xl">{getModuleTitle()}</CardTitle>
            <CardDescription className="text-base">
              {t('input.title')} • Region: {region}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="N">{t('input.nitrogen')}</Label>
                  <Input
                    id="N"
                    type="number"
                    step="0.01"
                    value={formData.N}
                    onChange={(e) => setFormData({ ...formData, N: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="P">{t('input.phosphorus')}</Label>
                  <Input
                    id="P"
                    type="number"
                    step="0.01"
                    value={formData.P}
                    onChange={(e) => setFormData({ ...formData, P: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="K">{t('input.potassium')}</Label>
                  <Input
                    id="K"
                    type="number"
                    step="0.01"
                    value={formData.K}
                    onChange={(e) => setFormData({ ...formData, K: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="temperature">{t('input.temperature')}</Label>
                  <Input
                    id="temperature"
                    type="number"
                    step="0.01"
                    value={formData.temperature}
                    onChange={(e) => setFormData({ ...formData, temperature: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="ph">{t('input.ph')}</Label>
                  <Input
                    id="ph"
                    type="number"
                    step="0.01"
                    value={formData.ph}
                    onChange={(e) => setFormData({ ...formData, ph: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="humidity">{t('input.humidity')}</Label>
                  <Input
                    id="humidity"
                    type="number"
                    step="0.01"
                    value={formData.humidity}
                    onChange={(e) => setFormData({ ...formData, humidity: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="rainfall">{t('input.rainfall')}</Label>
                  <Input
                    id="rainfall"
                    type="number"
                    step="0.01"
                    value={formData.rainfall}
                    onChange={(e) => setFormData({ ...formData, rainfall: e.target.value })}
                    required
                  />
                </div>
              </div>

              <Button
                type="submit"
                className="w-full"
                disabled={loading}
              >
                {loading ? t('input.submitting') : t('input.submit')}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default InputForm;
