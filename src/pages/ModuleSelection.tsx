import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Navbar } from '@/components/Navbar';
import { Sprout, TrendingUp, Leaf } from 'lucide-react';

const ModuleSelection = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [region, setRegion] = useState('');

  const modules = [
    {
      id: 'crop',
      icon: Sprout,
      title: t('modules.crop'),
      description: 'Get AI-powered crop recommendations based on soil and environmental conditions',
      color: 'from-green-500 to-emerald-600'
    },
    {
      id: 'yield',
      icon: TrendingUp,
      title: t('modules.yield'),
      description: 'Predict your crop yield using machine learning models',
      color: 'from-blue-500 to-cyan-600'
    },
    {
      id: 'fertilizer',
      icon: Leaf,
      title: t('modules.fertilizer'),
      description: 'Get fertilizer suggestions for optimal crop growth',
      color: 'from-amber-500 to-orange-600'
    }
  ];

  const regions = [
    { value: 'vidarbha', label: t('modules.regions.vidarbha') },
    { value: 'western', label: t('modules.regions.western') },
    { value: 'marathwada', label: t('modules.regions.marathwada') },
    { value: 'konkan', label: t('modules.regions.konkan') }
  ];

  const handleModuleClick = (moduleId: string) => {
    if (!region) {
      return;
    }
    navigate(`/input/${moduleId}`, { state: { region } });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <h1 className="mb-8 text-4xl font-bold text-center text-foreground">
            {t('modules.title')}
          </h1>

          <div className="mb-12 max-w-md mx-auto">
            <Label htmlFor="region" className="text-lg mb-2 block">
              {t('modules.region')}
            </Label>
            <Select value={region} onValueChange={setRegion}>
              <SelectTrigger id="region" className="h-12 text-base">
                <SelectValue placeholder="Select your region" />
              </SelectTrigger>
              <SelectContent className="bg-card">
                {regions.map((r) => (
                  <SelectItem key={r.value} value={r.value}>
                    {r.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {modules.map((module) => (
              <Card
                key={module.id}
                className={`cursor-pointer transition-all shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-hover)] hover:scale-105 ${
                  !region ? 'opacity-50 cursor-not-allowed' : ''
                }`}
                onClick={() => handleModuleClick(module.id)}
              >
                <CardHeader>
                  <div className={`mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br ${module.color}`}>
                    <module.icon className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-xl">{module.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {module.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>

          {!region && (
            <p className="mt-8 text-center text-muted-foreground">
              Please select a region to continue
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ModuleSelection;
