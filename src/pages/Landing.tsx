import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Navbar } from '@/components/Navbar';
import { Sprout, TrendingUp, Leaf, ArrowRight } from 'lucide-react';

const Landing = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleGetStarted = () => {
    if (user) {
      navigate('/modules');
    } else {
      navigate('/auth');
    }
  };

  const features = [
    {
      icon: Sprout,
      title: t('landing.features.crop'),
      description: t('landing.features.cropDesc')
    },
    {
      icon: TrendingUp,
      title: t('landing.features.yield'),
      description: t('landing.features.yieldDesc')
    },
    {
      icon: Leaf,
      title: t('landing.features.fertilizer'),
      description: t('landing.features.fertilizerDesc')
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 lg:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-6 text-5xl lg:text-7xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
            {t('landing.title')}
          </h1>
          <p className="mb-4 text-2xl lg:text-3xl font-semibold text-accent">
            {t('landing.subtitle')}
          </p>
          <p className="mb-10 text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('landing.description')}
          </p>
          <Button
            size="lg"
            onClick={handleGetStarted}
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-hover)] transition-all"
          >
            {t('landing.getStarted')}
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20 bg-muted/30">
        <h2 className="text-3xl lg:text-4xl font-bold text-center mb-12 text-foreground">
          {t('landing.features.title')}
        </h2>
        
        <div className="grid gap-8 md:grid-cols-3 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <Card 
              key={index}
              className="bg-card border-border shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-hover)] transition-all hover:scale-105"
            >
              <CardHeader>
                <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <feature.icon className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>© 2025 AgriVista. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
